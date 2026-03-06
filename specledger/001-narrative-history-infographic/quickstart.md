# Quickstart: Narrative History Infographic Page

**Feature**: 001-narrative-history-infographic

## Prerequisites

- Node.js 18+ installed
- Project dependencies installed: `npm install`

## Development

```bash
# Start the dev server
npm run dev

# View the infographic at
# http://localhost:3000/infographic
```

## Project Structure

```
app/infographic/           # Feature root
  page.tsx                 # Main page component
  data.ts                  # All historical content as typed data
  components/              # Infographic UI components
    HeroSection.tsx        # Title + hero visual
    TimelineConnector.tsx  # Visual spine between phases
    WarPhaseSection.tsx    # Reusable phase section
    KeyEventCard.tsx       # Milestone/turning point card
    NorthSouthTrack.tsx    # Dual-track North/South layout
    StrategyBadge.tsx      # US strategy label
    ConclusionSection.tsx  # Victory + significance
    illustrations/         # SVG illustration components
```

## Key Decisions

- **Inline SVG illustrations**: All graphics are React SVG components -- no external image files needed
- **Static data**: Content from docs.md is structured in `data.ts` as TypeScript constants
- **Tailwind CSS**: All styling uses Tailwind utility classes, consistent with the existing project
- **Server component**: The page is a Next.js server component (no client-side JavaScript needed for rendering)

## Content Verification

To verify all docs.md content is represented:
1. Open `app/infographic/data.ts`
2. Cross-reference each war phase, event, and conclusion against `docs.md`
3. All 5 phases, key events, US strategies, causes of victory, and historical significance must be present

## Building

```bash
npm run build   # Production build
npm run start   # Serve production build
```
