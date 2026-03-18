import { analyzePrompt } from '../utils/analyzer';

const GRADE_COLORS = {
  'A+': '#10B981',
  'A':  '#34D399',
  'B':  '#F59E0B',
  'C':  '#F97316',
  'D':  '#EF4444',
  'F':  '#DC2626',
  'N/A': '#6B7280',
};

export default function QualityAnalyzer({ text }) {
  const analysis = analyzePrompt(text);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-200">
          Quality Analysis
        </h2>
      </div>

      {/* Grade Badge */}
      <div className="flex items-center gap-4 mb-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
        <div
          className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold shrink-0"
          style={{
            backgroundColor: `${GRADE_COLORS[analysis.grade]}20`,
            color: GRADE_COLORS[analysis.grade],
            border: `2px solid ${GRADE_COLORS[analysis.grade]}40`,
          }}
        >
          {analysis.grade}
        </div>
        <div className="flex-1">
          <div className="text-sm text-gray-400 mb-1">Overall Score</div>
          <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${analysis.overallScore}%`,
                backgroundColor: GRADE_COLORS[analysis.grade],
              }}
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {analysis.overallScore}%
          </div>
        </div>
      </div>

      {/* Individual Checks */}
      {analysis.checks.length > 0 && (
        <div className="space-y-2 mb-4">
          {analysis.checks.map((check) => {
            const pct = (check.score / check.maxScore) * 100;
            const color = pct >= 70 ? '#10B981' : pct >= 40 ? '#F59E0B' : '#EF4444';

            return (
              <div key={check.id} className="flex items-center gap-3 text-sm">
                <span className="text-gray-400 w-36 shrink-0 text-right truncate">
                  {check.name}
                </span>
                <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
                <span className="text-xs font-mono w-8 text-gray-500 text-right">
                  {check.score}/{check.maxScore}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Suggestions */}
      {analysis.suggestions.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-300">Suggestions</h3>
          {analysis.suggestions.map((s, i) => (
            <div
              key={i}
              className="flex items-start gap-2 p-2.5 bg-amber-950/20 border border-amber-900/30 rounded-lg text-sm text-amber-200/80"
            >
              <span className="shrink-0 mt-0.5">&#9889;</span>
              <span>{s}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
