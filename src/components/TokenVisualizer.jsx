import { useState } from 'react';
import { categorizeToken, TOKEN_COLORS } from '../utils/tokenizer';

export default function TokenVisualizer({ tokens }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (tokens.length === 0) {
    return (
      <div className="text-gray-500 text-center py-12 text-lg">
        Tokens will appear here as you type...
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-200">
          Token Visualization
        </h2>
        <span className="text-sm text-gray-400 font-mono">
          {tokens.length} tokens
        </span>
      </div>

      <div className="flex flex-wrap gap-1 p-4 bg-gray-900/50 rounded-xl border border-gray-800 min-h-[80px]">
        {tokens.map((token, i) => {
          const category = categorizeToken(token);
          const colors = TOKEN_COLORS[category];
          const isWhitespace = category === 'whitespace';
          const isHovered = hoveredIndex === i;

          return (
            <span
              key={i}
              className="relative inline-flex items-center rounded px-1.5 py-0.5 font-mono text-sm cursor-default transition-all duration-150"
              style={{
                backgroundColor: colors.bg,
                color: colors.text,
                opacity: isWhitespace ? 0.5 : 1,
                transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                zIndex: isHovered ? 10 : 1,
                boxShadow: isHovered ? `0 0 12px ${colors.bg}` : 'none',
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {isWhitespace ? '⎵' : token}
              {isHovered && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg shadow-xl text-xs whitespace-nowrap z-50">
                  <div className="font-semibold text-gray-200">{colors.label}</div>
                  <div className="text-gray-400">
                    Token #{i + 1} &middot; {token.length} chars
                  </div>
                  <div className="text-gray-400 font-mono">
                    &ldquo;{token.replace(/\n/g, '\\n').replace(/ /g, '·')}&rdquo;
                  </div>
                </div>
              )}
            </span>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-3 justify-center">
        {Object.entries(TOKEN_COLORS).map(([key, val]) => (
          <div key={key} className="flex items-center gap-1.5 text-xs text-gray-400">
            <span
              className="w-3 h-3 rounded"
              style={{ backgroundColor: val.bg, border: `1px solid ${val.text}` }}
            />
            {val.label}
          </div>
        ))}
      </div>
    </div>
  );
}
