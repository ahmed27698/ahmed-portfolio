/**
 * ChatWidget.tsx
 *
 * Root chat component. Composes all sub-components and wires them
 * to the useChat hook. Drop this anywhere in your portfolio.
 *
 * Usage:
 *   import { ChatWidget } from './components/ChatWidget/ChatWidget';
 *   <ChatWidget />
 */

import { useChat } from '../../hooks/useChat';
import { MessageList }     from './MessageList';
import { SuggestionChips } from './SuggestionChips';
import { ChatInput }       from './ChatInput';
import { Sparkles, Bot, AlertTriangle } from 'lucide-react';

// ─── Inline keyframe styles (no extra CSS file needed) ───────────────────────

const GLOBAL_STYLES = `
  @keyframes typingBounce {
    0%, 60%, 100% { transform: translateY(0); }
    30%           { transform: translateY(-6px); }
  }
`;

// ─── Component ────────────────────────────────────────────────────────────────

export function ChatWidget() {
  const { state, sendMessage, clearMessages } = useChat();
  const { messages, status, errorMessage, cooldownSeconds } = state;

  const isDisabled = status === 'loading' || status === 'rate_limited';

  return (
    <>
      {/* Inject keyframes once */}
      <style>{GLOBAL_STYLES}</style>

      <section
        aria-labelledby="chat-heading"
        style={{ padding: '80px 24px' }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>

          {/* ── Section header ─────────────────────────────────────────────── */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{
              display:      'inline-flex',
              alignItems:   'center',
              gap:          '8px',
              background:   'var(--surface)',
              border:       '1px solid var(--border)',
              borderRadius: '100px',
              padding:      '4px 16px',
              marginBottom: '18px',
            }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Sparkles size={12} /> AI POWERED
              </span>
            </div>

            <h2
              id="chat-heading"
              style={{
                fontSize:      'clamp(1.8rem, 4vw, 2.8rem)',
                fontWeight:    800,
                letterSpacing: '-0.03em',
                color:         'var(--text)',
                marginBottom:  '12px',
              }}
            >
              Ask Ahmed AI
            </h2>

            <p style={{ color: 'var(--text2)', fontSize: '1rem', lineHeight: 1.7, maxWidth: '500px', margin: '0 auto' }}>
              Have questions? Get instant answers about my work, skills, and availability.
            </p>
          </div>

          {/* ── Chat box ───────────────────────────────────────────────────── */}
          <div style={{
            background:   'var(--card)',
            border:       '1px solid var(--border)',
            borderRadius: '22px',
            overflow:     'hidden',
            boxShadow:    '0 20px 60px rgba(0,0,0,0.2)',
          }}>

            {/* Chat header bar */}
            <div style={{
              padding:      '18px 22px',
              borderBottom: '1px solid var(--border)',
              display:      'flex',
              alignItems:   'center',
              justifyContent: 'space-between',
              background:   'var(--surface)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                <div style={{
                  width:        '40px',
                  height:       '40px',
                  borderRadius: '50%',
                  background:   'linear-gradient(135deg, var(--accent), var(--accentH))',
                  display:      'flex',
                  alignItems:   'center',
                  justifyContent: 'center',
                }}
                  aria-hidden="true"
                >
                  <Bot size={20} color="#fff" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.93rem', color: 'var(--text)' }}>Ahmed AI</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{
                      width:      '6px',
                      height:     '6px',
                      borderRadius: '50%',
                      background: '#22c55e',
                      animation:  'typingBounce 2s infinite',
                    }}
                      aria-hidden="true"
                    />
                    <span style={{ fontSize: '0.72rem', color: 'var(--textM)' }}>
                      Online · Powered by Claude
                    </span>
                  </div>
                </div>
              </div>

              {/* Clear button */}
              {messages.length > 1 && (
                <button
                  onClick={clearMessages}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  style={{
                    background:   'transparent',
                    border:       '1px solid var(--border)',
                    borderRadius: '8px',
                    padding:      '5px 10px',
                    color:        'var(--textM)',
                    fontSize:     '0.75rem',
                    cursor:       'pointer',
                    transition:   'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--accent)';
                    (e.currentTarget as HTMLButtonElement).style.color       = 'var(--accent)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
                    (e.currentTarget as HTMLButtonElement).style.color       = 'var(--textM)';
                  }}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Error banner */}
            {errorMessage && status === 'error' && (
              <div
                role="alert"
                style={{
                  margin:       '12px 18px 0',
                  padding:      '10px 14px',
                  background:   'rgba(239,68,68,0.1)',
                  border:       '1px solid rgba(239,68,68,0.3)',
                  borderRadius: '10px',
                  fontSize:     '0.82rem',
                  color:        '#fca5a5',
                }}
              >
                <AlertTriangle size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '5px' }} />{errorMessage}
              </div>
            )}

            {/* Messages */}
            <MessageList messages={messages} status={status} />

            {/* Suggestion chips */}
            <SuggestionChips onSelect={sendMessage} disabled={isDisabled} />

            {/* Input */}
            <ChatInput
              status={status}
              cooldownSeconds={cooldownSeconds}
              onSend={sendMessage}
            />
          </div>

          {/* Privacy note */}
          <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--textM)', marginTop: '14px' }}>
            Conversations are not stored. Responses are generated by Claude AI.
          </p>
        </div>
      </section>
    </>
  );
}
