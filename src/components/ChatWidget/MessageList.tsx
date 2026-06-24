/**
 * MessageList.tsx
 *
 * Renders the scrollable list of chat messages plus the typing indicator.
 * Auto-scrolls to bottom when new messages arrive.
 */

import { useEffect, useRef } from 'react';
import { Message, ChatStatus } from '../../types/chat';
import { Bot, User } from 'lucide-react';

interface Props {
  messages: Message[];
  status:   ChatStatus;
}

// ─── Typing indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2" role="status" aria-label="Ahmed AI is typing">
      {/* Bot avatar */}
      <div
        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, var(--accent), var(--accentH))' }}
        aria-hidden="true"
      >
        <Bot size={14} color="#fff" />
      </div>

      {/* Dots */}
      <div
        className="px-4 py-3 rounded-[4px_18px_18px_18px] flex gap-1 items-center"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className="w-2 h-2 rounded-full block"
            style={{
              background:      'var(--text2)',
              animation:       `typingBounce 0.9s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Single message bubble ────────────────────────────────────────────────────

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : ''}`}
      role="article"
      aria-label={isUser ? 'Your message' : 'Ahmed AI response'}
    >
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center select-none"
        style={
          isUser
            ? { background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)' }
            : { background: 'linear-gradient(135deg, var(--accent), var(--accentH))' }
        }
        aria-hidden="true"
      >
        {isUser ? <User size={14} /> : <Bot size={14} color="#fff" />}
      </div>

      {/* Bubble */}
      <div
        className="max-w-[75%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap"
        style={
          isUser
            ? {
                background:   'var(--accent)',
                color:        '#ffffff',
                borderRadius: '18px 18px 4px 18px',
              }
            : {
                background:   'var(--surface)',
                color:        'var(--text)',
                border:       '1px solid var(--border)',
                borderRadius: '4px 18px 18px 18px',
              }
        }
      >
        {message.content}
      </div>
    </div>
  );
}

// ─── MessageList ──────────────────────────────────────────────────────────────

export function MessageList({ messages, status }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, status]);

  return (
    <div
      className="flex flex-col gap-4 overflow-y-auto p-5"
      style={{ height: '380px' }}
      role="log"
      aria-live="polite"
      aria-label="Chat conversation"
    >
      {messages.map(msg => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {status === 'loading' && <TypingIndicator />}

      {/* Invisible scroll anchor */}
      <div ref={bottomRef} aria-hidden="true" />
    </div>
  );
}
