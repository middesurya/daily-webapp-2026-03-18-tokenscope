/**
 * Prompt quality analyzer — heuristic-based scoring with suggestions.
 */

const CHECKS = [
  {
    id: 'length',
    name: 'Adequate Length',
    weight: 15,
    check: (text) => {
      const len = text.trim().length;
      if (len < 20) return { score: 0, suggestion: 'Your prompt is very short. Add more context for better results.' };
      if (len < 50) return { score: 5, suggestion: 'Consider adding more detail to your prompt.' };
      if (len > 10000) return { score: 8, suggestion: 'Very long prompt — consider if all content is necessary.' };
      return { score: 10, suggestion: null };
    },
  },
  {
    id: 'specificity',
    name: 'Specificity',
    weight: 20,
    check: (text) => {
      const specificWords = /\b(exactly|specifically|must|should|ensure|format|example|step|include|exclude|avoid|never|always)\b/gi;
      const matches = text.match(specificWords) || [];
      const ratio = matches.length / (text.split(/\s+/).length || 1);
      if (ratio > 0.05) return { score: 10, suggestion: null };
      if (ratio > 0.02) return { score: 7, suggestion: 'Good specificity. Consider adding more constraints.' };
      return { score: 3, suggestion: 'Add specific instructions like "must", "exactly", "format as", or provide examples.' };
    },
  },
  {
    id: 'structure',
    name: 'Structure & Organization',
    weight: 15,
    check: (text) => {
      const hasHeaders = /^#{1,3}\s/m.test(text);
      const hasBullets = /^[\-\*\d\.]\s/m.test(text);
      const hasNewlines = (text.match(/\n/g) || []).length > 2;
      const hasXml = /<\w+>/.test(text);
      let score = 2;
      if (hasNewlines) score += 2;
      if (hasBullets) score += 3;
      if (hasHeaders) score += 2;
      if (hasXml) score += 3;
      score = Math.min(score, 10);
      if (score < 5) return { score, suggestion: 'Use headers, bullet points, or XML tags to organize your prompt.' };
      return { score, suggestion: score < 8 ? 'Good structure. Consider XML tags for complex instructions.' : null };
    },
  },
  {
    id: 'examples',
    name: 'Examples Provided',
    weight: 15,
    check: (text) => {
      const hasExamples = /\b(example|e\.g\.|for instance|such as|like this|here's|sample|input:|output:)\b/gi.test(text);
      const hasCodeBlock = /```/.test(text);
      const hasQuotes = /"[^"]{5,}"/.test(text);
      let score = 0;
      if (hasExamples) score += 5;
      if (hasCodeBlock) score += 3;
      if (hasQuotes) score += 2;
      score = Math.min(score, 10);
      if (score === 0) return { score: 0, suggestion: 'Add at least one example of expected input/output for better results.' };
      return { score, suggestion: score < 7 ? 'Consider adding more examples.' : null };
    },
  },
  {
    id: 'role',
    name: 'Role / Context Setting',
    weight: 10,
    check: (text) => {
      const hasRole = /\b(you are|act as|your role|you're a|as a|expert in|specialist)\b/gi.test(text);
      const hasContext = /\b(context|background|given that|assuming|scenario)\b/gi.test(text);
      let score = 0;
      if (hasRole) score += 5;
      if (hasContext) score += 5;
      if (score === 0) return { score: 0, suggestion: 'Consider setting a role or providing context for the AI.' };
      return { score, suggestion: null };
    },
  },
  {
    id: 'output_format',
    name: 'Output Format Specified',
    weight: 15,
    check: (text) => {
      const hasFormat = /\b(format|JSON|markdown|HTML|CSV|table|list|bullet|paragraph|code|XML|YAML)\b/gi.test(text);
      const hasLength = /\b(short|brief|concise|detailed|comprehensive|one sentence|one paragraph|word limit|\d+ words)\b/gi.test(text);
      let score = 0;
      if (hasFormat) score += 5;
      if (hasLength) score += 5;
      if (score === 0) return { score: 0, suggestion: 'Specify desired output format (JSON, markdown, etc.) and length constraints.' };
      return { score, suggestion: score < 7 ? 'Consider specifying output length constraints.' : null };
    },
  },
  {
    id: 'clarity',
    name: 'Clarity',
    weight: 10,
    check: (text) => {
      const vague = /\b(stuff|things|whatever|something|somehow|maybe|perhaps|sort of|kind of|probably|might)\b/gi;
      const vagueMatches = text.match(vague) || [];
      const words = text.split(/\s+/).length;
      const ratio = vagueMatches.length / (words || 1);
      if (ratio > 0.05) return { score: 3, suggestion: `Remove vague language: "${vagueMatches.slice(0, 3).join('", "')}". Be precise.` };
      if (ratio > 0.02) return { score: 6, suggestion: 'Mostly clear. Reduce vague words for sharper results.' };
      return { score: 10, suggestion: null };
    },
  },
];

/**
 * Analyze a prompt and return quality scores + suggestions.
 */
export function analyzePrompt(text) {
  if (!text || text.trim().length === 0) {
    return {
      overallScore: 0,
      grade: 'N/A',
      checks: [],
      suggestions: ['Start typing a prompt to see quality analysis.'],
    };
  }

  const results = CHECKS.map((check) => {
    const result = check.check(text);
    return {
      id: check.id,
      name: check.name,
      weight: check.weight,
      score: result.score,
      maxScore: 10,
      suggestion: result.suggestion,
    };
  });

  const totalWeight = results.reduce((sum, r) => sum + r.weight, 0);
  const weightedScore = results.reduce((sum, r) => sum + (r.score / 10) * r.weight, 0);
  const overallScore = Math.round((weightedScore / totalWeight) * 100);

  const grade = overallScore >= 90 ? 'A+' :
                overallScore >= 80 ? 'A' :
                overallScore >= 70 ? 'B' :
                overallScore >= 60 ? 'C' :
                overallScore >= 50 ? 'D' : 'F';

  const suggestions = results
    .filter((r) => r.suggestion)
    .sort((a, b) => a.score - b.score)
    .map((r) => r.suggestion);

  return { overallScore, grade, checks: results, suggestions };
}
