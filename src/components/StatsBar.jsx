export default function StatsBar({ text, tokenCount }) {
  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lineCount = text.trim() ? text.split('\n').length : 0;
  const ratio = charCount > 0 ? (charCount / tokenCount).toFixed(1) : '0.0';

  const stats = [
    { label: 'Characters', value: charCount.toLocaleString() },
    { label: 'Words', value: wordCount.toLocaleString() },
    { label: 'Lines', value: lineCount.toLocaleString() },
    { label: 'Tokens', value: tokenCount.toLocaleString(), highlight: true },
    { label: 'Chars/Token', value: ratio },
  ];

  return (
    <div className="flex flex-wrap gap-4 p-3 bg-gray-900/50 rounded-xl border border-gray-800">
      {stats.map((stat) => (
        <div key={stat.label} className="flex items-center gap-2">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {stat.label}
          </span>
          <span
            className={`text-sm font-mono font-semibold ${
              stat.highlight ? 'text-purple-400' : 'text-gray-300'
            }`}
          >
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
