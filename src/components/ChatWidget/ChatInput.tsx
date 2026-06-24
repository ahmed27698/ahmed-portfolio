/**
 * ChatInput.tsx
 *
 * Text input + send button row.
 * Shows a cooldown timer when rate-limited.
 */

import { useState, useRef, KeyboardEvent } from 'react';

type ChatStatus = 'loading' | 'rate_limited' | string;

interface Props {
  status:          ChatStatus;
  cooldownSeconds: number;
  onSend:          (text: string) => void;
  placeholder?:    string;
}

export function ChatInput({ status, cooldownSeconds, onSend, placeholder }: Props) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const isDisabled = status === 'loading' || status === 'rate_limited';
  const canSend    = value.trim().length > 0 && !isDisabled;

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ── Rate limit state ───────────────────────────────────────────────────────
  if (status === 'rate_limited') {
    return (
      <div
        className="flex items-center justify-center gap-2 px-4 py-3 text-sm"
        style={{ borderTop: '1px solid var(--border)', color: 'var(--text2)' }}
        role="status"
        aria-live="polite"
      >
        <span>⏳</span>
        <span>
          Please wait <strong style={{ color: 'var(--accent)' }}>{cooldownSeconds}s</strong> before sending another message.
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex gap-2 px-4 py-3"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder ?? 'Ask anything about Ahmed...'}
        disabled={isDisabled}
        maxLength={1000}
        className="flex-1 rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-150 disabled:opacity-50"
        style={{
          background:   'var(--surface)',
          border:       '1px solid var(--border)',
          color:        'var(--text)',
        }}
        onFocus={e =>  (e.target.style.borderColor = 'var(--accent)')}
        onBlur={e =>   (e.target.style.borderColor = 'var(--border)')}
        aria-label="Type your message"
        autoComplete="off"
        spellCheck
      />

      <button
        onClick={handleSend}
        disabled={!canSend}
        aria-label="Send message"
        className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed"
        style={{
          background: canSend ? 'var(--accent)' : 'var(--surface)',
          border:     canSend ? 'none'          : '1px solid var(--border)',
          color:      canSend ? '#ffffff'        : 'var(--textM)',
        }}
      >
        {/* Send icon */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </div>
  );
}
