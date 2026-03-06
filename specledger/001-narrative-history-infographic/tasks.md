# Tasks Index: Narrative History Infographic Page

Issue Graph Index into the tasks and phases for this feature implementation.
This index does **not contain tasks directly**--those are fully managed through `sl issue` CLI.

## Feature Tracking

* **Epic ID**: `SL-7dceea`
* **User Stories Source**: `specledger/001-narrative-history-infographic/spec.md`
* **Research Inputs**: `specledger/001-narrative-history-infographic/research.md`
* **Planning Details**: `specledger/001-narrative-history-infographic/plan.md`
* **Data Model**: `specledger/001-narrative-history-infographic/data-model.md`
* **Contract Definitions**: N/A (no API -- static content page)

## Issue Query Hints

```bash
# Find all open tasks for this feature
sl issue list --label spec:001-narrative-history-infographic --status open

# See all issues across specs
sl issue list --all --status open

# View issue details
sl issue show SL-7dceea

# View full issue tree
sl issue show SL-7dceea --tree

# Link dependencies
sl issue link [from-id] blocks [to-id]
```

## Tasks and Phases Structure

```
Epic: SL-7dceea (Narrative History Infographic Page)
├── Phase 1 - Setup: SL-9a5845
│   ├── T001 SL-1e2b65: Create infographic route and directory structure
│   ├── T002 SL-b6aff8: Define TypeScript types for data model
│   └── T003 SL-ef08c5: Create content data file from docs.md
├── Phase 2 - Foundational: SL-7f12df (blocked by Setup)
│   ├── T004 SL-310d89: Add infographic color theme to globals.css
│   └── T005 SL-e4f097: Create TimelineConnector component
├── Phase 3 - US1 (P1 MVP): SL-bcb4e9 (blocked by Foundational)
│   ├── T006 SL-a32e7f: Create HeroSection component [parallel]
│   ├── T007 SL-5ce327: Create WarPhaseSection component [parallel]
│   ├── T008 SL-0c162d: Create 8 SVG illustration components [parallel]
│   ├── T009 SL-a5fe37: Create ConclusionSection component [parallel]
│   └── T010 SL-685edc: Assemble main infographic page.tsx [blocked by T006-T009]
├── Phase 4 - US2 (P2): SL-613a3e (blocked by Foundational)
│   ├── T011 SL-4ad406: Create KeyEventCard with turning point markers [parallel]
│   ├── T012 SL-4fc9e2: Create StrategyBadge for US war strategies [parallel]
│   └── T013 SL-125156: Integrate into WarPhaseSection [blocked by T011, T012]
├── Phase 5 - US3 (P3): SL-100983 (blocked by Foundational)
│   ├── T014 SL-495e46: Create NorthSouthTrack dual-column component
│   └── T015 SL-9bd4af: Integrate into WarPhaseSection [blocked by T014]
└── Phase 6 - Polish: SL-57adb1 (blocked by US1)
    ├── T016 SL-1c0f9b: Responsive design optimization for 375px+
    └── T017 SL-302a2a: Update root layout metadata and home page link
```

## Convention Summary

| Type    | Description                  | Labels                                           |
| ------- | ---------------------------- | ------------------------------------------------ |
| epic    | Full feature epic            | `spec:001-narrative-history-infographic`          |
| feature | Implementation phase / story | `phase:<name>`, `story:<US#>`                    |
| task    | Implementation task          | `component:<area>`, `requirement:<fr-id>`         |

## Dependency Graph

```
Phase 1 (Setup)
  T001 ──┐
  T002 ──┼── T003
         │
Phase 2 (Foundational) [blocked by Phase 1]
  T004 ──── T005
         │
    ┌────┴────────────────┐
    │                     │
Phase 3 (US1-MVP)    Phase 4 (US2)      Phase 5 (US3)
  T006 ─┐             T011 ─┐             T014
  T007 ─┤             T012 ─┤               │
  T008 ─┼─ T010          └─ T013          T015
  T009 ─┘
    │
Phase 6 (Polish)
  T016
  T017
```

## Implementation Strategy

### MVP (User Story 1 only)
The MVP delivers the complete scrollable narrative with all 5 war phases, illustrations, hero section, and conclusion. This is independently valuable as a functional infographic page.

**MVP Tasks**: T001-T010 (Setup + Foundational + US1)

### Incremental Delivery
1. **MVP**: US1 -- Complete narrative flow (Phases 1-3)
2. **Enhancement 1**: US2 -- Key event highlights and strategy badges (Phase 4)
3. **Enhancement 2**: US3 -- North-South dual track visualization (Phase 5)
4. **Polish**: Responsive optimization and metadata (Phase 6)

### Parallel Opportunities
- **Within US1**: T006, T007, T008, T009 can all be built in parallel (different files, no shared dependencies)
- **US2 and US3**: Can run in parallel after Foundational phase (both blocked only by Phase 2)
- **Within US2**: T011 and T012 can be built in parallel
- **Within Polish**: T016 and T017 are independent

## Definition of Done Summary

| Issue ID   | DoD Items |
|------------|-----------|
| SL-1e2b65  | - page.tsx created as server component<br>- Components directories created<br>- Page renders at /infographic |
| SL-b6aff8  | - All 6 entity interfaces defined<br>- InfographicData root type exports all entities |
| SL-ef08c5  | - 5 WarPhase objects with all docs.md content<br>- All key events with turning point flags<br>- 4 US strategies defined<br>- Vietnamese diacriticals correct |
| SL-310d89  | - CSS custom properties for infographic colors<br>- Colors registered in Tailwind 4 theme |
| SL-e4f097  | - Vertical timeline with year markers<br>- Turning point highlight styling<br>- Responsive on mobile |
| SL-a32e7f  | - Title, date range, intro visual<br>- NorthSouthMap illustration<br>- Warm gradient background |
| SL-5ce327  | - Phase title/dates displayed<br>- Activities and events rendered<br>- TimelineConnector integrated |
| SL-0c162d  | - 8 SVG illustrations created<br>- Consistent flat art style<br>- Aria labels for accessibility |
| SL-a5fe37  | - Causes of victory rendered<br>- Domestic + international significance<br>- VietnamFlag illustration |
| SL-685edc  | - All components assembled<br>- 5 phases in order<br>- Vietnamese lang attribute<br>- SEO metadata |
| SL-4ad406  | - KeyEventCard with turning point gold styling<br>- turningPointLabel badge<br>- SVG illustration in card |
| SL-4fc9e2  | - Vietnamese + English strategy names<br>- Defeat status visually marked |
| SL-125156  | - WarPhaseSection uses KeyEventCard<br>- StrategyBadge integrated<br>- No regression |
| SL-495e46  | - Blue North / Red South color coding<br>- Side-by-side on desktop<br>- Stacked on mobile |
| SL-9bd4af  | - WarPhaseSection uses NorthSouthTrack<br>- Parallel narrative visible<br>- No regression |
| SL-1c0f9b  | - All components at 375px width<br>- No horizontal scroll<br>- Illustrations scale |
| SL-302a2a  | - layout.tsx metadata updated<br>- page.tsx links to /infographic |

---

> This file is intentionally light and index-only. Implementation data lives in the issue store. Update this file only to point humans and agents to canonical query paths and feature references.
