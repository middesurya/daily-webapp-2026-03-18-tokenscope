import { describe, it, expect } from 'vitest';
import { analyzePrompt } from '../utils/analyzer';

describe('analyzePrompt', () => {
  it('returns N/A for empty input', () => {
    const result = analyzePrompt('');
    expect(result.grade).toBe('N/A');
    expect(result.overallScore).toBe(0);
  });

  it('gives low score for vague, short prompt', () => {
    const result = analyzePrompt('Do stuff with things maybe');
    expect(result.overallScore).toBeLessThan(40);
    expect(result.suggestions.length).toBeGreaterThan(0);
  });

  it('gives high score for well-structured prompt', () => {
    const goodPrompt = `You are an expert Python developer. Analyze the following code and provide:

## Requirements
1. You must identify all bugs
2. You should suggest performance improvements
3. Format your response as JSON

Example output:
{
  "bugs": ["description"],
  "improvements": ["description"]
}

Ensure the response is concise and specifically addresses each issue found.`;

    const result = analyzePrompt(goodPrompt);
    expect(result.overallScore).toBeGreaterThan(50);
    expect(result.grade).not.toBe('F');
  });

  it('returns check results for each criterion', () => {
    const result = analyzePrompt('Analyze this code');
    expect(result.checks.length).toBeGreaterThan(0);
    result.checks.forEach((check) => {
      expect(check).toHaveProperty('id');
      expect(check).toHaveProperty('name');
      expect(check).toHaveProperty('score');
      expect(check).toHaveProperty('maxScore');
      expect(check.score).toBeGreaterThanOrEqual(0);
      expect(check.score).toBeLessThanOrEqual(10);
    });
  });

  it('detects role setting in prompt', () => {
    const withRole = analyzePrompt('You are an expert. Analyze the data and provide insights in a detailed format with examples.');
    const withoutRole = analyzePrompt('Analyze the data and provide insights in a detailed format with examples for review.');

    const roleCheckWith = withRole.checks.find((c) => c.id === 'role');
    const roleCheckWithout = withoutRole.checks.find((c) => c.id === 'role');

    expect(roleCheckWith.score).toBeGreaterThan(roleCheckWithout.score);
  });
});
