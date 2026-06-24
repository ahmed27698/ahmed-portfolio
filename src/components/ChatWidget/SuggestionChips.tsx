/**
 * SuggestionChips.tsx
 *
 * Quick-reply chips shown above the input bar.
 * Clicking a chip calls onSelect which triggers sendMessage.
 */

interface Props {
  onSelect: (text: string) => void;
  disabled: boolean;
}

const SUGGESTIONS = [
  "What technologies does Ahmed use?",
  "Tell me about his projects",
  "Is Ahmed available for freelance?",
  "What's his React experience?",
  "Does he support Arabic (RTL)?",
  "What are his Lighthouse scores?",
];

export function SuggestionChips({ onSelect, disabled }: Props) {
  return (
    <div
      className="flex gap-2 flex-wrap px-4 py-3"
      style={{ borderTop: '1px solid var(--border)' }}
      aria-label="Suggested questions"
    >
      {SUGGESTIONS.map(text => (
        <button
          key={text}
          onClick={() => onSelect(text)}
          disabled={disabled}
          className="text-xs px-3 py-1.5 rounded-full transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background:   'transparent',
            border:       '1px solid var(--border)',
            color:        'var(--text2)',
            cursor:       disabled ? 'not-allowed' : 'pointer',
          }}
          onMouseEnter={e => {
            if (!disabled) {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--accent)';
              (e.currentTarget as HTMLButtonElement).style.color       = 'var(--accent)';
            }
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
            (e.currentTarget as HTMLButtonElement).style.color       = 'var(--text2)';
          }}
          aria-label={`Ask: ${text}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
