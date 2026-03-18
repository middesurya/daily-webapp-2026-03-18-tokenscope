# Build Report — TokenScope — 2026-03-18

## Metrics
- **Build time**: ~25 minutes
- **Lines of code**: ~650 (excluding tests)
- **Tests passing**: 29/29
- **Technologies used**: React 19, Vite 8, Tailwind CSS 4, Vitest
- **Complexity**: moderate

## What Went Well
- Client-side BPE-inspired tokenizer worked on first attempt — splitting on prefixes/suffixes/chunks produces reasonable token approximations
- Tailwind CSS 4 with the new @tailwindcss/vite plugin is incredibly fast to set up (single import, no config file needed)
- The three-tab UI (Tokens/Costs/Quality) keeps the interface clean despite showing a lot of data
- Heuristic prompt quality analysis provides genuinely useful suggestions without needing an LLM backend

## What Was Hard / Bottlenecks
- Vite 8 scaffolding changed the default template structure — had to adapt the file copy approach
- Getting token color categories balanced so the visualization is readable but still informative took iteration
- Ensuring the quality analyzer heuristics are fair (not too harsh, not too lenient) required tuning the word patterns

## Learnings for Future Builds
- **Pattern**: For client-side tools, skip the backend entirely — Vite + React + Tailwind deploys instantly to Vercel
- **Library**: Vitest is now the clear winner for React testing — zero config with Vite, fast execution
- **Anti-pattern**: Don't try to build a "real" BPE tokenizer client-side — the merge tables are huge. An approximation with heuristic splitting is good enough for a POC
- **Technique**: Using `useMemo` for the tokenization keeps the UI responsive even with large prompts

## Idea Quality Assessment
- **Was the idea good?** Yes — prompt engineering tools are in high demand with the vibe coding trend
- **Would someone use this?** Likely yes for quick token counting and cost estimation; the quality analyzer adds unique value
- **What would make it production-ready?** Integration with a real tokenizer (tiktoken WASM), persistent prompt library, side-by-side comparison mode, shareable URLs
