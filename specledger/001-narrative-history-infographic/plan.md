# Implementation Plan: Narrative History Infographic Page

**Branch**: `001-narrative-history-infographic` | **Date**: 2026-03-06 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specledger/001-narrative-history-infographic/spec.md`

## Summary

Build a single-page storytelling/narrative infographic within the existing Next.js app that presents the Vietnamese resistance war against the US (1954-1975) as a visually engaging, chronological scrolling experience. The page will use illustrated SVG graphics and Tailwind CSS to render five war phases with key events, battle highlights, historical figures, and the North-South dual-track narrative. All content is derived from docs.md with no backend or API required.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19, Next.js 16.1.6
**Primary Dependencies**: React 19, Next.js 16 (App Router), Tailwind CSS 4
**Storage**: N/A (static content page, no database)
**Testing**: Visual review, responsive testing via browser dev tools, ESLint for code quality
**Target Platform**: Web (desktop and mobile browsers, minimum 375px width)
**Project Type**: Web application (frontend only, single page feature)
**Performance Goals**: Page loads within 3 seconds on standard connection; smooth scrolling at 60fps
**Constraints**: All content from docs.md must be represented; Vietnamese Unicode diacriticals must render correctly; illustrations as inline SVG or optimized images
**Scale/Scope**: Single infographic page with ~8-12 illustrated sections

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution is not yet configured for this project (template placeholders only). Proceeding with standard best practices:

- [x] **Specification-First**: Spec.md complete with 3 prioritized user stories
- [x] **Test-First**: Visual/manual testing strategy defined (responsive checks, content accuracy)
- [x] **Code Quality**: ESLint configured in package.json, Tailwind CSS for styling
- [x] **UX Consistency**: User flows documented in spec.md acceptance scenarios
- [x] **Performance**: Page load <3s, smooth scroll 60fps defined above
- [x] **Observability**: N/A for static content page (no logging needed)
- [x] **Issue Tracking**: No epic needed (no issue tracker configured)

**Complexity Violations**: None identified

## Project Structure

### Documentation (this feature)

```text
specledger/001-narrative-history-infographic/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (created by /specledger.tasks)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                    # Root layout (existing, update metadata + Vietnamese font)
├── globals.css                   # Global styles (existing, extend with infographic theme)
├── page.tsx                      # Landing/home (existing, add link to infographic)
└── infographic/
    ├── page.tsx                  # Main infographic page (server component)
    └── components/
        ├── HeroSection.tsx       # Title/hero with war name, dates, intro visual
        ├── TimelineConnector.tsx  # Visual connector between war phases
        ├── WarPhaseSection.tsx    # Reusable section for each of the 5 phases
        ├── KeyEventCard.tsx      # Highlighted milestone/turning point card
        ├── NorthSouthTrack.tsx   # Dual-track layout for North/South activities
        ├── StrategyBadge.tsx     # Visual label for US war strategies
        ├── ConclusionSection.tsx # Victory causes + historical significance
        └── illustrations/
            ├── DongKhoi.tsx      # SVG illustration: Dong Khoi uprising
            ├── ApBac.tsx         # SVG illustration: Battle of Ap Bac
            ├── TetOffensive.tsx  # SVG illustration: Mau Than 1968
            ├── DienBienPhuSky.tsx # SVG illustration: 1972 air victory
            ├── SpringOffensive.tsx # SVG illustration: Spring 1975
            ├── HoChiMinh.tsx     # SVG illustration: Ho Chi Minh portrait
            ├── NorthSouthMap.tsx  # SVG illustration: Vietnam map with N/S division
            └── VietnamFlag.tsx   # SVG illustration: Victory flag
```

**Structure Decision**: Single Next.js app with a new `/infographic` route. Components are colocated under `app/infographic/components/` for feature isolation. Inline SVG illustrations are used for consistent art style and optimal performance (no external image dependencies).

## Complexity Tracking

No violations to track.
