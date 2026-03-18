import { MODELS, calculateCost, formatCost, contextUsage } from '../utils/pricing';

export default function CostEstimator({ tokenCount }) {
  if (tokenCount === 0) {
    return (
      <div className="text-gray-500 text-center py-8 text-lg">
        Cost estimates will appear here...
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-gray-200">
          Cost Estimates
        </h2>
        <span className="text-sm text-gray-400">
          per {tokenCount.toLocaleString()} input tokens
        </span>
      </div>

      <div className="grid gap-2">
        {MODELS.map((model) => {
          const cost = calculateCost(tokenCount, model, false);
          const usage = contextUsage(tokenCount, model);

          return (
            <div
              key={model.id}
              className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors"
            >
              {/* Color dot */}
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: model.color }}
              />

              {/* Model info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-200 truncate">
                    {model.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    {model.provider}
                  </span>
                </div>

                {/* Context bar */}
                <div className="mt-1 w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(usage, 100)}%`,
                      backgroundColor: usage > 80 ? '#EF4444' : usage > 50 ? '#F59E0B' : model.color,
                    }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {usage < 0.01 ? '< 0.01' : usage.toFixed(2)}% of {(model.maxContext / 1000).toFixed(0)}K context
                </div>
              </div>

              {/* Cost */}
              <div className="text-right shrink-0">
                <div className="text-sm font-mono font-semibold" style={{ color: model.color }}>
                  {formatCost(cost)}
                </div>
                <div className="text-xs text-gray-500">
                  ${model.inputPer1M}/1M
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
