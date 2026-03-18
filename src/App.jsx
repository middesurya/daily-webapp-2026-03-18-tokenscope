import { useState, useMemo } from 'react';
import { tokenize } from './utils/tokenizer';
import TokenVisualizer from './components/TokenVisualizer';
import CostEstimator from './components/CostEstimator';
import QualityAnalyzer from './components/QualityAnalyzer';
import StatsBar from './components/StatsBar';
import './index.css';

const SAMPLE_PROMPT = `You are an expert code reviewer. Analyze the following Python function and provide:

1. A brief summary of what it does
2. Any bugs or potential issues
3. Performance improvements
4. Code style suggestions

Format your response as JSON with keys: "summary", "bugs", "performance", "style".

Example output:
{
  "summary": "Sorts a list using bubble sort",
  "bugs": ["Off-by-one error on line 5"],
  "performance": ["Use built-in sorted() for O(n log n)"],
  "style": ["Use snake_case for function names"]
}

Here is the code:
\`\`\`python
def processData(items):
    result = []
    for i in range(len(items)):
        if items[i] != None:
            result.append(items[i] * 2)
    return result
\`\`\``;

function App() {
  const [text, setText] = useState('');
  const [activeTab, setActiveTab] = useState('visualizer');

  const tokens = useMemo(() => tokenize(text), [text]);
  const tokenCount = tokens.length;

  const handleLoadSample = () => setText(SAMPLE_PROMPT);
  const handleClear = () => setText('');

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
              T
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                TokenScope
              </h1>
              <p className="text-xs text-gray-500">
                Prompt Token Visualizer &amp; Cost Estimator
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/middesurya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
            >
              Daily Webapp Build #1
            </a>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Input */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide">
                Your Prompt
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={handleLoadSample}
                  className="px-3 py-1 text-xs bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-lg hover:bg-purple-500/20 transition-colors"
                >
                  Load Sample
                </button>
                <button
                  onClick={handleClear}
                  className="px-3 py-1 text-xs bg-gray-800 text-gray-400 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your LLM prompt here to analyze tokens, estimate costs, and get quality suggestions..."
              className="w-full h-80 p-4 bg-gray-900 border border-gray-800 rounded-xl text-gray-200 font-mono text-sm resize-none focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 placeholder:text-gray-600 transition-all"
              spellCheck={false}
            />

            <StatsBar text={text} tokenCount={tokenCount} />
          </div>

          {/* Right: Analysis Panels */}
          <div className="space-y-4">
            {/* Tab navigation */}
            <div className="flex gap-1 p-1 bg-gray-900 rounded-lg border border-gray-800">
              {[
                { id: 'visualizer', label: 'Tokens' },
                { id: 'costs', label: 'Costs' },
                { id: 'quality', label: 'Quality' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-all ${
                    activeTab === tab.id
                      ? 'bg-gray-800 text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="min-h-[400px]">
              {activeTab === 'visualizer' && <TokenVisualizer tokens={tokens} />}
              {activeTab === 'costs' && <CostEstimator tokenCount={tokenCount} />}
              {activeTab === 'quality' && <QualityAnalyzer text={text} />}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between text-xs text-gray-600">
          <span>
            TokenScope &mdash; Built autonomously with Claude Code
          </span>
          <span>
            All processing happens in your browser. No data leaves your device.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
