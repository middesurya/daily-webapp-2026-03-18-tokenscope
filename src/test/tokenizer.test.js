import { describe, it, expect } from 'vitest';
import { tokenize, estimateTokenCount, categorizeToken, TOKEN_COLORS } from '../utils/tokenizer';

describe('tokenize', () => {
  it('returns empty array for empty input', () => {
    expect(tokenize('')).toEqual([]);
    expect(tokenize(null)).toEqual([]);
    expect(tokenize(undefined)).toEqual([]);
  });

  it('tokenizes simple text into words and spaces', () => {
    const tokens = tokenize('Hello world');
    expect(tokens.length).toBeGreaterThan(0);
    // Should contain word-like tokens
    const joined = tokens.join('');
    expect(joined).toContain('Hello');
    expect(joined).toContain('world');
  });

  it('handles numbers and punctuation', () => {
    const tokens = tokenize('Price: $42.50!');
    expect(tokens.length).toBeGreaterThan(0);
    // Should have number tokens
    const hasNumber = tokens.some((t) => /\d/.test(t));
    expect(hasNumber).toBe(true);
    // Should have punctuation
    const hasPunct = tokens.some((t) => /[!$:]/.test(t));
    expect(hasPunct).toBe(true);
  });

  it('splits long words into subword tokens', () => {
    const tokens = tokenize('understanding');
    // "understanding" should be split into subwords (prefix "under" + rest)
    expect(tokens.length).toBeGreaterThan(1);
  });

  it('handles multi-line text', () => {
    const tokens = tokenize('line one\nline two\nline three');
    expect(tokens.length).toBeGreaterThan(0);
    const joined = tokens.join('');
    expect(joined).toContain('line');
  });
});

describe('estimateTokenCount', () => {
  it('returns 0 for empty input', () => {
    expect(estimateTokenCount('')).toBe(0);
  });

  it('returns reasonable count for English text', () => {
    const count = estimateTokenCount('The quick brown fox jumps over the lazy dog');
    expect(count).toBeGreaterThan(5);
    expect(count).toBeLessThan(20);
  });
});

describe('categorizeToken', () => {
  it('categorizes whitespace', () => {
    expect(categorizeToken(' ')).toBe('whitespace');
    expect(categorizeToken('  ')).toBe('whitespace');
    expect(categorizeToken('\n')).toBe('whitespace');
  });

  it('categorizes numbers', () => {
    expect(categorizeToken('42')).toBe('number');
    expect(categorizeToken('3.14')).toBe('number');
  });

  it('categorizes punctuation', () => {
    expect(categorizeToken('!')).toBe('punctuation');
    expect(categorizeToken('.')).toBe('punctuation');
  });

  it('categorizes common words', () => {
    expect(categorizeToken('the')).toBe('common');
    expect(categorizeToken('and')).toBe('common');
    expect(categorizeToken('is')).toBe('common');
  });

  it('categorizes regular words', () => {
    expect(categorizeToken('function')).toBe('word');
    expect(categorizeToken('hello')).toBe('word');
  });

  it('has colors defined for all categories', () => {
    const categories = ['whitespace', 'number', 'punctuation', 'common', 'subword', 'word'];
    categories.forEach((cat) => {
      expect(TOKEN_COLORS[cat]).toBeDefined();
      expect(TOKEN_COLORS[cat].bg).toBeDefined();
      expect(TOKEN_COLORS[cat].text).toBeDefined();
      expect(TOKEN_COLORS[cat].label).toBeDefined();
    });
  });
});
