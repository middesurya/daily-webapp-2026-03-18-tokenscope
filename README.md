# TokenScope

![Daily Webapp](https://img.shields.io/badge/Daily_Webapp-Build_%231-blue)
![Built with Claude](https://img.shields.io/badge/Built_with-Claude_Code-orange)
![Deploy](https://img.shields.io/badge/Deployed_on-Vercel-black)
![License](https://img.shields.io/badge/License-MIT-green)

> Real-time prompt token visualizer, multi-model cost estimator, and prompt quality analyzer. Scraped from HN Show HN trends and built autonomously.

**Idea Source**: [HN Show HN "Reprompt"](https://news.ycombinator.com/show) + the vibe coding trend

## What It Does

TokenScope helps developers and prompt engineers understand their LLM prompts better:

- **Token Visualizer** — See each token as a color-coded block with hover details (type, position, character count)
- **Cost Estimator** — Instant cost estimates across 7 models: Claude Opus/Sonnet/Haiku, GPT-4o/Turbo, Gemini Pro/Flash
- **Quality Analyzer** — Heuristic scoring across 7 dimensions (specificity, structure, examples, clarity, etc.) with actionable suggestions
- **Stats Bar** — Real-time character, word, line, token counts and chars-per-token ratio

Everything runs 100% client-side. No data leaves your browser.

## Quick Start

```bash
# Clone
git clone https://github.com/middesurya/daily-webapp-2026-03-18-tokenscope.git
cd daily-webapp-2026-03-18-tokenscope

# Install & Run
npm install
npm run dev
```

Open http://localhost:5173 and start pasting prompts.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 4 |
| Tokenizer | Custom BPE-inspired client-side tokenizer |
| Testing | Vitest + Testing Library |
| Deploy | Vercel (static) |

## How It Works

1. **Tokenization**: A BPE-inspired tokenizer splits text into subword units, mimicking real LLM tokenizers. It detects common prefixes/suffixes and chunks remaining text into ~3-4 char pieces.

2. **Cost Estimation**: Uses published per-1M-token pricing for each model. Shows context window usage percentage with visual progress bars.

3. **Quality Analysis**: 7 heuristic checks score prompts on length, specificity, structure, examples, role-setting, output format, and clarity. Each check provides targeted improvement suggestions.

## Project Structure

```
src/
  components/
    TokenVisualizer.jsx   # Color-coded token blocks with hover tooltips
    CostEstimator.jsx     # Multi-model pricing cards with context bars
    QualityAnalyzer.jsx   # Grade badge + individual check bars + suggestions
    StatsBar.jsx          # Quick stats ribbon
  utils/
    tokenizer.js          # BPE-inspired tokenization engine
    pricing.js            # Model definitions and cost calculations
    analyzer.js           # Heuristic prompt quality scoring
  test/
    tokenizer.test.js     # 12 tests
    pricing.test.js       # 10 tests
    analyzer.test.js      # 5 tests + 2 sub-assertions
```

## Tests

```bash
npx vitest run
# 29 tests passing across 3 test suites
```

## License

MIT - See [LICENSE](./LICENSE)

---

*Built as Daily Webapp #1 on March 18, 2026. Idea discovered from Hacker News trending and the vibe coding movement.*
