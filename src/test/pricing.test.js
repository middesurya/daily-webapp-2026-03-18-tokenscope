import { describe, it, expect } from 'vitest';
import { MODELS, calculateCost, formatCost, contextUsage } from '../utils/pricing';

describe('MODELS', () => {
  it('has at least 5 models defined', () => {
    expect(MODELS.length).toBeGreaterThanOrEqual(5);
  });

  it('every model has required fields', () => {
    MODELS.forEach((m) => {
      expect(m.id).toBeTruthy();
      expect(m.name).toBeTruthy();
      expect(m.provider).toBeTruthy();
      expect(m.inputPer1M).toBeGreaterThan(0);
      expect(m.outputPer1M).toBeGreaterThan(0);
      expect(m.maxContext).toBeGreaterThan(0);
      expect(m.color).toBeTruthy();
    });
  });
});

describe('calculateCost', () => {
  const testModel = MODELS[0]; // Claude Opus 4

  it('returns 0 for 0 tokens', () => {
    expect(calculateCost(0, testModel)).toBe(0);
  });

  it('calculates input cost correctly', () => {
    const cost = calculateCost(1_000_000, testModel, false);
    expect(cost).toBe(testModel.inputPer1M);
  });

  it('calculates output cost correctly', () => {
    const cost = calculateCost(1_000_000, testModel, true);
    expect(cost).toBe(testModel.outputPer1M);
  });

  it('scales linearly', () => {
    const cost1 = calculateCost(500, testModel);
    const cost2 = calculateCost(1000, testModel);
    expect(cost2).toBeCloseTo(cost1 * 2, 10);
  });
});

describe('formatCost', () => {
  it('formats very small costs', () => {
    expect(formatCost(0.00001)).toBe('< $0.0001');
  });

  it('formats small costs with 4 decimals', () => {
    expect(formatCost(0.0012)).toBe('$0.0012');
  });

  it('formats medium costs with 3 decimals', () => {
    expect(formatCost(0.125)).toBe('$0.125');
  });

  it('formats larger costs with 2 decimals', () => {
    expect(formatCost(5.50)).toBe('$5.50');
  });
});

describe('contextUsage', () => {
  it('calculates percentage correctly', () => {
    const model = { maxContext: 200000 };
    expect(contextUsage(100000, model)).toBe(50);
    expect(contextUsage(200000, model)).toBe(100);
  });
});
