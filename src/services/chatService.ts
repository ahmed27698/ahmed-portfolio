import { ChatRequest, ChatResponse, ChatErrorResponse, ErrorCode } from '../types/chat';

const API_URL = '/api/chat';

/** Abort after 30 s — prevents UI hanging indefinitely */
const REQUEST_TIMEOUT_MS = 30_000;

// ─── Result type ──────────────────────────────────────────────────────────────

export type SendResult =
  | { ok: true;  reply: string }
  | { ok: false; error: string; code: ErrorCode };

// ─── Main function ────────────────────────────────────────────────────────────

/**
 * Send the conversation history to the Edge Function and return the assistant reply.
 *
 * @param payload - The message history to send
 * @param signal  - Optional AbortSignal for cancellation
 */
export async function sendChatMessage(
  payload: ChatRequest,
  signal?: AbortSignal,
): Promise<SendResult> {
  const controller = new AbortController();

  // Compose the caller's signal with our timeout signal
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const combinedSignal = signal
    ? AbortSignal.any([signal, controller.signal])
    : controller.signal;

  try {
    const response = await fetch(API_URL, {
      method:  'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body:   JSON.stringify(payload),
      signal: combinedSignal,
    });

    clearTimeout(timeoutId);

    // ── Parse body (always JSON) ────────────────────────────────────────────
    let json: ChatResponse | ChatErrorResponse;
    try {
      json = await response.json();
    } catch {
      return {
        ok:    false,
        error: 'Received an unreadable response from the server.',
        code:  'SERVER_ERROR',
      };
    }

    // ── Success path ────────────────────────────────────────────────────────
    if (response.ok) {
      const data = json as ChatResponse;
      if (!data.reply) {
        return { ok: false, error: 'Empty reply from server.', code: 'SERVER_ERROR' };
      }
      return { ok: true, reply: data.reply };
    }

    // ── Error path ──────────────────────────────────────────────────────────
    const errData = json as ChatErrorResponse;
    return {
      ok:    false,
      error: errData.error ?? 'An unexpected error occurred.',
      code:  errData.code  ?? 'SERVER_ERROR',
    };

  } catch (err) {
    clearTimeout(timeoutId);

    if (err instanceof DOMException && err.name === 'AbortError') {
      // Distinguish user-cancelled from timeout
      if (controller.signal.aborted) {
        return {
          ok:    false,
          error: 'Request timed out. Please check your connection and try again.',
          code:  'SERVER_ERROR',
        };
      }
      // Caller cancelled
      return { ok: false, error: 'Request cancelled.', code: 'SERVER_ERROR' };
    }

    // Network-level failure (offline, DNS, etc.)
    return {
      ok:    false,
      error: 'Could not connect. Please check your internet connection.',
      code:  'SERVER_ERROR',
    };
  }
}
