# Data Model: Narrative History Infographic Page

**Feature**: 001-narrative-history-infographic
**Date**: 2026-03-06

## Overview

This feature has no database or API. The data model describes the TypeScript types used to structure the infographic content in `app/infographic/data.ts`.

## Entities

### WarPhase

Represents one of the five chronological periods of the resistance war.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier (e.g., "phase-1954-1960") |
| title | string | Phase title (e.g., "Giai doan 1954-1960") |
| dateRange | string | Date range display (e.g., "1954-1960") |
| startYear | number | Start year for timeline positioning |
| endYear | number | End year for timeline positioning |
| northActivities | Activity[] | Activities in North Vietnam during this phase |
| southActivities | Activity[] | Activities in South Vietnam during this phase |
| keyEvents | KeyEvent[] | Major events/battles in this phase |
| usStrategy | USStrategy or null | US military strategy active during this phase |

### Activity

Represents a North or South Vietnam activity within a war phase.

| Field | Type | Description |
|-------|------|-------------|
| description | string | Summary of the activity |
| region | "north" or "south" | Which region this activity belongs to |

### KeyEvent

Represents a significant battle, campaign, or political event.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| name | string | Event name (e.g., "Phong trao Dong Khoi") |
| year | number | Year of occurrence |
| description | string | Brief narrative description |
| significance | string | Why this event matters |
| isTurningPoint | boolean | Whether this is a major turning point |
| turningPointLabel | string or null | Label if turning point (e.g., "Buoc ngoat thu nhat") |
| illustrationKey | string | Reference to the SVG illustration component |

### USStrategy

Represents one of the four US war strategies.

| Field | Type | Description |
|-------|------|-------------|
| name | string | Strategy name (e.g., "Chien tranh dac biet") |
| englishName | string | English name (e.g., "Special War") |
| description | string | Key characteristics |
| method | string | Primary military approach |
| defeatDescription | string | How the strategy was defeated |

### HistoricalContext

Represents the introductory context section (Section I of docs.md).

| Field | Type | Description |
|-------|------|-------------|
| worldContext | string[] | International context points |
| northRole | string | North Vietnam's role description |
| southRole | string | South Vietnam's role description |
| sharedMission | string | Common mission of both regions |

### VictoryConclusion

Represents the concluding section (Section III of docs.md).

| Field | Type | Description |
|-------|------|-------------|
| subjectiveCauses | string[] | Internal/subjective causes of victory |
| objectiveCauses | string[] | External/objective causes of victory |
| domesticSignificance | string[] | Significance for Vietnam |
| internationalSignificance | string[] | Significance for the world |

## Relationships

```
HistoricalContext (1) ─── intro to ──→ WarPhase[] (5)
WarPhase (1) ──── contains ──→ Activity[] (many, split by north/south)
WarPhase (1) ──── contains ──→ KeyEvent[] (many)
WarPhase (1) ──── has ──→ USStrategy (0..1)
WarPhase[] (5) ─── concludes with ──→ VictoryConclusion (1)
```

## State Transitions

No state transitions -- all data is static and read-only.
