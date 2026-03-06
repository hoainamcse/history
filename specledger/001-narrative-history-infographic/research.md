# Research: Narrative History Infographic Page

**Feature**: 001-narrative-history-infographic
**Date**: 2026-03-06

## Prior Work

No related features or tasks found in issue tracker.

## Research Findings

### 1. Storytelling Infographic Layout Pattern

**Decision**: Vertical scrolling narrative with full-width sections per war phase, connected by a visual timeline spine.

**Rationale**: Vertical scroll is the most natural interaction for long-form storytelling on both desktop and mobile. It mirrors how readers consume articles and allows progressive revelation of the narrative. A timeline spine provides visual continuity and chronological anchoring.

**Alternatives considered**:
- Horizontal scroll: Rejected -- poor mobile UX, non-standard interaction pattern
- Multi-page/paginated: Rejected -- breaks narrative flow, adds navigation complexity
- Interactive map-based: Rejected -- over-engineered for the content scope, accessibility concerns

### 2. Illustration Approach

**Decision**: Inline SVG React components with a consistent flat/minimalist illustration style using the Tailwind color palette.

**Rationale**: SVGs are resolution-independent, lightweight, and can be styled with Tailwind classes. Inline SVGs avoid external image loading issues and provide perfect control over the art style. React components make them reusable and maintainable.

**Alternatives considered**:
- Raster images (PNG/JPG): Rejected -- heavier file sizes, resolution issues on retina displays, require external assets
- CSS-only illustrations: Rejected -- too limited for depicting historical scenes
- External illustration library: Rejected -- no library covers Vietnamese historical events specifically
- AI-generated images: Rejected -- inconsistent style, large file sizes, harder to maintain

### 3. Vietnamese Typography

**Decision**: Use system fonts with Vietnamese Unicode support. The existing Geist font supports Latin Extended which includes Vietnamese diacriticals. Add `lang="vi"` to the infographic page for proper rendering hints.

**Rationale**: Geist font already in the project supports Vietnamese characters. No additional font loading needed, keeping page weight minimal.

**Alternatives considered**:
- Google Fonts with Vietnamese subset (e.g., Noto Sans): Would add extra network request; unnecessary since Geist already supports the characters
- Custom Vietnamese font: Over-engineered for this use case

### 4. Responsive Strategy

**Decision**: Mobile-first design with Tailwind responsive breakpoints. North-South dual track stacks vertically on mobile (<768px) and displays side-by-side on desktop.

**Rationale**: Tailwind's mobile-first approach aligns with the existing project setup. The dual-track layout is the only component that needs significant responsive adaptation.

**Alternatives considered**:
- Separate mobile/desktop layouts: Rejected -- duplicates code, harder to maintain
- CSS Grid with auto-fit: Viable but Tailwind flexbox is simpler for this layout

### 5. Content Data Structure

**Decision**: Define war phase data as a TypeScript constant array in a separate data file (`app/infographic/data.ts`), keeping content separate from presentation components.

**Rationale**: Separating data from components makes it easy to verify 100% content coverage from docs.md, enables potential future localization, and keeps components clean and reusable.

**Alternatives considered**:
- Hardcoded content in JSX: Rejected -- makes content verification difficult, mixes concerns
- MDX files: Over-engineered for a single page with custom visual layout
- CMS/database: Rejected -- unnecessary for static historical content

### 6. Color Palette for Infographic Theme

**Decision**: Warm earth tones (amber, red, olive) for the war narrative, with red (#DC2626) for South Vietnam/battles and blue (#2563EB) for North Vietnam/rear base activities. Gold (#D97706) for turning point highlights.

**Rationale**: Earth tones evoke the historical period. Red/blue differentiation for North/South is intuitive and maintains sufficient contrast. Gold accent for milestones draws attention to key turning points.

**Alternatives considered**:
- Monochrome: Too flat for a storytelling infographic, harder to distinguish sections
- Vietnamese flag colors only (red/yellow): Too limited, insufficient differentiation for dual-track layout
