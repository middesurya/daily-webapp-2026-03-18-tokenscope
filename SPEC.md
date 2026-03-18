# TokenScope — Daily Build #1

## Idea Source
- **Origin**: Hacker News Show HN "Reprompt" (prompt scoring utility) + viral "vibe coding" trend
- **URL**: https://news.ycombinator.com/show
- **Why this idea**: With the explosion of vibe coding and AI-assisted development in 2026, millions of developers are writing prompts daily but have no way to visualize token usage, estimate costs across models, or analyze prompt quality. TokenScope fills this gap with a beautiful, instant, browser-based tool.

## What It Does
TokenScope is a real-time prompt token visualizer, multi-model cost estimator, and prompt quality analyzer. Paste any LLM prompt and instantly see tokens visualized as colored blocks, cost estimates across Claude/GPT-4/Gemini models, and a quality score with actionable suggestions. Everything runs client-side — no data leaves your browser.

## Target User
Developers, prompt engineers, and AI-assisted coders who write prompts daily and want to optimize for cost, clarity, and effectiveness.

## Core Features (MVP Scope)
1. **Token Visualizer** — See each token as a colored block with hover details (must have)
2. **Multi-Model Cost Estimator** — Instant cost estimates for Claude, GPT-4, Gemini (must have)
3. **Prompt Quality Analyzer** — Heuristic-based scoring with suggestions (must have)
4. **Side-by-Side Comparison** — Compare two prompts visually (nice to have)
5. **Export & Share** — Copy results as image or markdown (nice to have)

## Tech Stack
- **Frontend**: React + Tailwind CSS (Vite build)
- **Tokenization**: Custom BPE-inspired tokenizer (client-side approximation)
- **Deploy**: Static site, Vercel-ready
- **No backend needed** — everything runs in the browser

## Success Criteria
- [x] App runs locally with one command (`npm run dev`)
- [x] Core feature works end-to-end (paste → visualize → cost → score)
- [x] Has at least 3 basic tests
- [x] README with screenshots/demo
- [x] Vercel deployment config
