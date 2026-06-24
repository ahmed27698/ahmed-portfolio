// ─── Message shapes ───────────────────────────────────────────────────────────

export type Role = 'user' | 'assistant';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
}

// ─── API contract (what React sends → Edge Function) ─────────────────────────

export interface ChatRequest {
  /** Entire conversation so far (last N turns, trimmed client-side) */
  messages: Array<{ role: Role; content: string }>;
}

// ─── API contract (what Edge Function returns → React) ───────────────────────

export interface ChatResponse {
  reply: string;
}

export interface ChatErrorResponse {
  error: string;
  code: ErrorCode;
}

export type ErrorCode =
  | 'RATE_LIMITED'       // too many requests from this client
  | 'UPSTREAM_ERROR'     // Anthropic returned non-200
  | 'VALIDATION_ERROR'   // bad request body
  | 'SERVER_ERROR';      // unexpected server failure

// ─── UI state ─────────────────────────────────────────────────────────────────

export type ChatStatus =
  | 'idle'
  | 'loading'
  | 'error'
  | 'rate_limited';

export interface ChatState {
  messages: Message[];
  status: ChatStatus;
  errorMessage: string | null;
  /** seconds remaining before next message is allowed (rate limit) */
  cooldownSeconds: number;
}

// ─── Hook return type ─────────────────────────────────────────────────────────

export interface UseChatReturn {
  state: ChatState;
  sendMessage: (text: string) => Promise<void>;
  clearMessages: () => void;
}
