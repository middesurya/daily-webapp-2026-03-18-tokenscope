/**
 * Client-side BPE-inspired tokenizer approximation.
 * Splits text into tokens similar to how GPT/Claude tokenizers work.
 * This is an approximation — real tokenizers use trained BPE merge tables.
 */

// Common BPE-like patterns for splitting
const TOKEN_PATTERNS = [
  /\s+/,                           // whitespace
  /[a-zA-Z]+(?:'[a-z]+)?/,       // words with optional contractions
  /\d+\.?\d*/,                     // numbers
  /[^\s\w]/,                       // punctuation/symbols
];

const COMBINED_PATTERN = /(\s+|[a-zA-Z]+(?:'[a-z]+)?|\d+\.?\d*|[^\s\w])/g;

/**
 * Approximate tokenization that mimics BPE behavior.
 * Splits words into subword units based on common patterns.
 */
export function tokenize(text) {
  if (!text) return [];

  const rawTokens = text.match(COMBINED_PATTERN) || [];
  const tokens = [];

  for (const raw of rawTokens) {
    // Split longer words into subword tokens (BPE-like behavior)
    if (/^[a-zA-Z]+$/.test(raw) && raw.length > 4) {
      const subTokens = splitIntoSubwords(raw);
      tokens.push(...subTokens);
    } else {
      tokens.push(raw);
    }
  }

  return tokens;
}

/**
 * Split a word into BPE-like subword tokens.
 * Common prefixes/suffixes are split off; remaining parts are chunked.
 */
function splitIntoSubwords(word) {
  const prefixes = ['un', 're', 'pre', 'dis', 'mis', 'over', 'under', 'out', 'sub', 'super', 'inter', 'trans', 'anti', 'auto', 'multi'];
  const suffixes = ['ing', 'tion', 'sion', 'ment', 'ness', 'able', 'ible', 'ous', 'ive', 'ful', 'less', 'ly', 'er', 'est', 'ed', 'es', 'al', 'ity'];

  let remaining = word;
  const parts = [];

  // Check for common prefixes
  for (const prefix of prefixes) {
    if (remaining.toLowerCase().startsWith(prefix) && remaining.length > prefix.length + 2) {
      parts.push(remaining.slice(0, prefix.length));
      remaining = remaining.slice(prefix.length);
      break;
    }
  }

  // Check for common suffixes
  let suffix = '';
  for (const suf of suffixes) {
    if (remaining.toLowerCase().endsWith(suf) && remaining.length > suf.length + 1) {
      suffix = remaining.slice(-suf.length);
      remaining = remaining.slice(0, -suf.length);
      break;
    }
  }

  // Chunk remaining into ~3-4 char pieces (typical BPE token size)
  if (remaining.length > 5) {
    const chunkSize = Math.ceil(remaining.length / Math.ceil(remaining.length / 4));
    for (let i = 0; i < remaining.length; i += chunkSize) {
      parts.push(remaining.slice(i, i + chunkSize));
    }
  } else if (remaining.length > 0) {
    parts.push(remaining);
  }

  if (suffix) parts.push(suffix);

  return parts.length > 0 ? parts : [word];
}

/**
 * Estimate token count (closer to real tokenizer counts).
 * Rule of thumb: ~1 token per 4 characters for English text.
 */
export function estimateTokenCount(text) {
  if (!text) return 0;
  return tokenize(text).length;
}

/**
 * Assign a color category to each token based on its type.
 */
export function categorizeToken(token) {
  if (/^\s+$/.test(token)) return 'whitespace';
  if (/^\d+\.?\d*$/.test(token)) return 'number';
  if (/^[^\s\w]+$/.test(token)) return 'punctuation';
  if (/^(the|a|an|is|are|was|were|be|been|being|have|has|had|do|does|did|will|would|could|should|may|might|shall|can|to|of|in|for|on|with|at|by|from|as|or|and|but|if|not|no|so|than|too|very|just|that|this|it|its|my|your|our|their|his|her|we|they|them|he|she|who|what|which|when|where|how|all|each|every|both|few|more|most|some|any|many|much|such)$/i.test(token)) return 'common';
  if (token.length <= 3) return 'subword';
  return 'word';
}

// Token category colors (tailwind-compatible hex)
export const TOKEN_COLORS = {
  whitespace: { bg: '#374151', text: '#9CA3AF', label: 'Whitespace' },
  number:     { bg: '#164E63', text: '#67E8F9', label: 'Number' },
  punctuation:{ bg: '#4C1D95', text: '#C4B5FD', label: 'Punctuation' },
  common:     { bg: '#1E3A5F', text: '#93C5FD', label: 'Common Word' },
  subword:    { bg: '#7C2D12', text: '#FDBA74', label: 'Subword' },
  word:       { bg: '#14532D', text: '#86EFAC', label: 'Word' },
};
