/**
 * useChat.ts
 *
 * Custom hook that owns:
 *  - message list state
 *  - loading / error / rate-limit status
 *  - retry logic (up to 2 retries with exponential back-off)
 *  - rate-limit cooldown countdown (UI feedback)
 *  - in-flight request cancellation on unmount
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { Message, ChatState, UseChatReturn } from '../types/chat';
import { sendChatMessage } from '../services/chatService';

// ─── Constants ────────────────────────────────────────────────────────────────

const MAX_RETRIES          = 2;
const RETRY_BASE_DELAY_MS  = 1_000; // doubles each attempt
const RATE_LIMIT_COOLDOWN  = 60;    // seconds shown to the user

const WELCOME_MESSAGE: Message = {
  id:        'welcome',
  role:      'assistant',
  content:   "Hi! I'm Ahmed's AI assistant. Ask me anything about his skills, projects, experience, or availability. I'm here to help!",
  timestamp: Date.now(),
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useChat(): UseChatReturn {
  const [state, setState] = useState<ChatState>({
    messages:        [WELCOME_MESSAGE],
    status:          'idle',
    errorMessage:    null,
    cooldownSeconds: 0,
  });

  /** Ref so sendMessage can cancel the in-flight request when component unmounts */
  const abortControllerRef = useRef<AbortController | null>(null);
  /** Ref for the cooldown interval */
  const cooldownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Cancel in-flight requests on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      if (cooldownIntervalRef.current) clearInterval(cooldownIntervalRef.current);
    };
  }, []);

  // ── Rate-limit countdown ────────────────────────────────────────────────────

  const startCooldown = useCallback((seconds: number) => {
    if (cooldownIntervalRef.current) clearInterval(cooldownIntervalRef.current);

    setState(s => ({ ...s, cooldownSeconds: seconds }));

    cooldownIntervalRef.current = setInterval(() => {
      setState(s => {
        const next = s.cooldownSeconds - 1;
        if (next <= 0) {
          clearInterval(cooldownIntervalRef.current!);
          return { ...s, status: 'idle', cooldownSeconds: 0, errorMessage: null };
        }
        return { ...s, cooldownSeconds: next };
      });
    }, 1_000);
  }, []);

  // ── sendMessage ─────────────────────────────────────────────────────────────

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    // Prevent double-send while loading or rate-limited
    if (state.status === 'loading' || state.status === 'rate_limited') return;

    // Optimistically add user message
    const userMessage: Message = {
      id:        generateId(),
      role:      'user',
      content:   trimmed,
      timestamp: Date.now(),
    };

    setState(s => ({
      ...s,
      messages:     [...s.messages, userMessage],
      status:       'loading',
      errorMessage: null,
    }));

    // Build conversation history (exclude welcome placeholder)
    const historyMessages = [
      ...state.messages
        .filter(m => m.id !== 'welcome')
        .map(m => ({ role: m.role, content: m.content })),
      { role: 'user' as const, content: trimmed },
    ];

    // Set up abort controller for this request
    abortControllerRef.current = new AbortController();

    // ── Retry loop ────────────────────────────────────────────────────────────
    let attempt  = 0;
    let lastError = 'Something went wrong. Please try again.';

    while (attempt <= MAX_RETRIES) {
      if (attempt > 0) {
        // Exponential back-off: 1 s, 2 s
        await delay(RETRY_BASE_DELAY_MS * Math.pow(2, attempt - 1));
      }

      const result = await sendChatMessage(
        { messages: historyMessages },
        abortControllerRef.current.signal,
      );

      // If the component unmounted (signal aborted by cleanup), bail silently
      if (abortControllerRef.current.signal.aborted) return;

      if (result.ok) {
        const assistantMessage: Message = {
          id:        generateId(),
          role:      'assistant',
          content:   result.reply,
          timestamp: Date.now(),
        };

        setState(s => ({
          ...s,
          messages:     [...s.messages, assistantMessage],
          status:       'idle',
          errorMessage: null,
        }));
        return; // success — exit retry loop
      }

      // ── Handle specific error codes ────────────────────────────────────────
      if (result.code === 'RATE_LIMITED') {
        setState(s => ({
          ...s,
          status:          'rate_limited',
          errorMessage:    result.error,
          cooldownSeconds: RATE_LIMIT_COOLDOWN,
        }));
        startCooldown(RATE_LIMIT_COOLDOWN);
        return; // don't retry rate limit errors
      }

      if (result.code === 'VALIDATION_ERROR') {
        // Validation errors won't be fixed by retrying
        setState(s => ({
          ...s,
          status:       'error',
          errorMessage: result.error,
        }));
        return;
      }

      // Server/upstream errors — retry
      lastError = result.error;
      attempt++;
    }

    // All retries exhausted
    setState(s => ({
      ...s,
      status:       'error',
      errorMessage: lastError,
    }));
  }, [state, startCooldown]);

  // ── clearMessages ───────────────────────────────────────────────────────────

  const clearMessages = useCallback(() => {
    abortControllerRef.current?.abort();
    if (cooldownIntervalRef.current) clearInterval(cooldownIntervalRef.current);
    setState({
      messages:        [WELCOME_MESSAGE],
      status:          'idle',
      errorMessage:    null,
      cooldownSeconds: 0,
    });
  }, []);

  return { state, sendMessage, clearMessages };
}
