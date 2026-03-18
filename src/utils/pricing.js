/**
 * LLM Model pricing data (per 1M tokens, as of March 2026).
 * Prices are approximate and may change.
 */
export const MODELS = [
  {
    id: 'claude-opus-4',
    name: 'Claude Opus 4',
    provider: 'Anthropic',
    inputPer1M: 15.00,
    outputPer1M: 75.00,
    maxContext: 200000,
    color: '#D97706',
  },
  {
    id: 'claude-sonnet-4',
    name: 'Claude Sonnet 4',
    provider: 'Anthropic',
    inputPer1M: 3.00,
    outputPer1M: 15.00,
    maxContext: 200000,
    color: '#9333EA',
  },
  {
    id: 'claude-haiku-4',
    name: 'Claude Haiku 4',
    provider: 'Anthropic',
    inputPer1M: 0.80,
    outputPer1M: 4.00,
    maxContext: 200000,
    color: '#0891B2',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    inputPer1M: 2.50,
    outputPer1M: 10.00,
    maxContext: 128000,
    color: '#10B981',
  },
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    inputPer1M: 10.00,
    outputPer1M: 30.00,
    maxContext: 128000,
    color: '#059669',
  },
  {
    id: 'gemini-2-pro',
    name: 'Gemini 2.0 Pro',
    provider: 'Google',
    inputPer1M: 1.25,
    outputPer1M: 10.00,
    maxContext: 2000000,
    color: '#3B82F6',
  },
  {
    id: 'gemini-2-flash',
    name: 'Gemini 2.0 Flash',
    provider: 'Google',
    inputPer1M: 0.10,
    outputPer1M: 0.40,
    maxContext: 1000000,
    color: '#6366F1',
  },
];

/**
 * Calculate cost for a given token count and model.
 */
export function calculateCost(tokenCount, model, isOutput = false) {
  const rate = isOutput ? model.outputPer1M : model.inputPer1M;
  return (tokenCount / 1_000_000) * rate;
}

/**
 * Format cost as a readable string.
 */
export function formatCost(cost) {
  if (cost < 0.0001) return '< $0.0001';
  if (cost < 0.01) return `$${cost.toFixed(4)}`;
  if (cost < 1) return `$${cost.toFixed(3)}`;
  return `$${cost.toFixed(2)}`;
}

/**
 * Calculate context usage percentage.
 */
export function contextUsage(tokenCount, model) {
  return (tokenCount / model.maxContext) * 100;
}
