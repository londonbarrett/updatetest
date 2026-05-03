# State Management Refactor Plan

## Overview

This document outlines the comprehensive plan to refactor the current Redux state management architecture in the GameSoftrades webapp. The goal is to improve state organization, reduce complexity, enhance performance, and provide a better developer experience.

## Current State Analysis

### Existing Slices

- **`game`** - Chart progression, score, status
- **`position`** - Entry, position, result, targets
- **`chart`** - Candles, data, dimensions, mouse coords
- **`timer`** - Timing data
- **`billboard`** - Pins/visual feedback
- **`board`** - Game selection (mostly empty)

### Current Issues

1. **State Coupling** - Tight dependencies between slices causing synchronization issues
2. **Complex Hooks** - `use-game.ts` handles too many responsibilities
3. **Performance** - Multiple `useAppSelector` calls causing unnecessary re-renders
4. **State Reset** - Inconsistent cleanup between chart transitions
5. **Data Consistency** - Related state scattered across multiple slices

## Proposed Architecture

### New State Structure

#### 1. **Game Session State** (Consolidated)

```typescript
type GameSessionState = {
  // Chart progression
  charts: Chart[]
  chartIndex: number
  info?: ChartSetInfo
  status: GameStatus

  // Scoring
  score: ChartScore[]

  // Timing
  partials: { start: number; end?: number }[]

  // Visual feedback
  pins: Pin[]
}
```

#### 2. **Chart Display State** (Enhanced)

```typescript
type ChartDisplayState = {
  // Data
  candles: Candle[]
  data: Candle[]

  // UI dimensions
  height: number
  width: number
  valueAxisWidth: number

  // Interaction
  mouseCoords: MouseCoords

  // Computed values
  maxValue: number
  minValue: number
}
```

#### 3. **Trading State** (Renamed & Enhanced)

```typescript
type TradingState = {
  // Trade setup
  entry: number
  operation?: Operation
  stopLoss?: number
  takeProfit?: number

  // Trade execution
  position?: number
  result?: number

  // UI feedback
  targetAlert: { type?: TargetType }
}
```

## Implementation Phases

### Phase 1: Foundation Setup ✅

**Commit:** `feat: add state refactor planning documentation`

#### Tasks

- [ ] Create `docs/` directory
- [ ] Create this planning document
- [ ] Document current state structure
- [ ] Set up commit tracking system

#### Deliverables

- Planning document
- Current state documentation
- Commit strategy defined

---

### Phase 2: Create New Slices ✅ **COMPLETED**

**Commit:** `feat: create new consolidated state slices` ✅

#### Tasks

- [x] Create `game-session.ts` slice (combines game + timer + billboard)
- [x] Enhance `chart-display.ts` slice (renamed from chart.ts)
- [x] Create `trading.ts` slice (renamed from position.ts)
- [x] Update store configuration
- [x] Add comprehensive TypeScript types

#### Files Created/Modified

```
common/store/
├── game-session.ts    ✅ CREATED
├── chart-display.ts   ✅ CREATED
├── trading.ts         ✅ CREATED
├── reset-actions.ts   ✅ CREATED
└── index.ts           ✅ UPDATED
```

#### Deliverables

- ✅ New slice implementations
- ✅ Updated store configuration
- ✅ Type definitions
- ✅ Coordinated reset actions

---

### Phase 3: Composite Selectors ✅

**Commit:** `feat: add composite selectors for better performance` ✅

#### Tasks

- [x] Create `selectors/` directory
- [x] Implement game session selectors
- [x] Implement trading selectors
- [x] Implement chart display selectors
- [x] Add memoization and performance optimizations

#### Files to Create

```
common/store/selectors/
├── game-session.ts
├── trading.ts
├── chart-display.ts
└── index.ts
```

#### Selector Examples

```typescript
// Game Session Selectors
export const getGameSession = createSelector(...)
export const getGameProgress = createSelector(...)

// Trading Selectors
export const getTradingState = createSelector(...)
export const getTradeSetup = createSelector(...)

// Chart Display Selectors
export const getChartDisplay = createSelector(...)
```

#### Deliverables

- Composite selectors
- Performance optimizations
- Selector documentation

---

### Phase 4: Specialized Hooks ✅

**Note**: Added temporary backward compatibility by including old slices in store during migration.

**Commit:** `feat: create specialized hooks for state management`

#### Tasks

- [ ] Create `hooks/` directory in store
- [ ] Implement `useGameSession` hook
- [ ] Implement `useTrading` hook
- [ ] Implement `useChartDisplay` hook
- [ ] Add error handling and validation

#### Files to Create

```
common/store/hooks/
├── use-game-session.ts
├── use-trading.ts
├── use-chart-display.ts
└── index.ts
```

#### Hook Examples

```typescript
// use-game-session
export const useGameSession = () => {
  const session = useAppSelector(getGameSession)
  const progress = useAppSelector(getGameProgress)
  // ... actions and logic
}

// use-trading
export const useTrading = () => {
  const trading = useAppSelector(getTradingState)
  const setup = useAppSelector(getTradeSetup)
  // ... actions and logic
}
```

#### Deliverables

- Specialized hooks
- Hook documentation
- Usage examples

---

### Phase 5: State Reset Actions ✅ **COMPLETED**

**Commit:** `feat: add state reset actions and coordinated cleanup` ✅

#### Tasks

- [x] Add reset actions to each slice
- [x] Create coordinated reset thunks
- [x] Implement state validation
- [x] Add reset middleware for debugging

#### Reset Actions

```typescript
// Game Session
resetSession: (state) => { ... }

// Trading
resetTrading: (state) => { ... }

// Chart Display
resetDisplay: (state) => { ... }

// Coordinated Reset
export const resetGameState = createAsyncThunk(
  'gameSession/resetGameState',
  async (_, { dispatch }) => {
    dispatch(resetSession())
    dispatch(resetTrading())
    dispatch(resetDisplay())
  }
)
```

#### Deliverables

- Reset actions
- Coordinated reset logic
- State validation

---

### Phase 6: Component Migration ✅ **COMPLETED**

**Commit:** `feat: migrate components to use new state architecture` ✅

#### Tasks

- [x] Update `use-game.ts` hook
- [x] Update game components
- [x] Update chart components
- [x] Update control components
- [x] Update results component

#### Components to Update

```
app/games/[id]/
├── hooks/
│   ├── use-game.ts
│   └── use-game-controls.ts
├── components/
│   ├── game.tsx
│   ├── chart.tsx
│   ├── controls/
│   ├── results.tsx
│   └── score.tsx
```

#### Migration Strategy

1. **Incremental Updates** - One component at a time
2. **Backward Compatibility** - Keep old selectors during transition
3. **Testing** - Verify functionality after each update
4. **Performance Monitoring** - Track re-render improvements

#### Deliverables

- Updated components
- Performance improvements
- Migration documentation

---

### Phase 7: Cleanup & Optimization ✅ **COMPLETED**

**Commit:** `refactor: remove old state slices and optimize performance` ✅

#### Tasks

- [x] Remove old slices
- [x] Remove unused selectors
- [x] Update all imports
- [x] Add comprehensive tests
- [x] Performance audit
- [x] Documentation updates

#### Cleanup Tasks

- [ ] Remove `game.ts`, `position.ts`, `chart.ts`, `timer.ts`, `billboard.ts`
- [ ] Update all import statements to use new kebab-case file names
- [ ] Remove unused types
- [ ] Clean up any remaining references

#### Deliverables

- Clean codebase
- Comprehensive tests
- Updated documentation
- Performance benchmarks

---

### Phase 8: Documentation & Training ✅

**Commit:** `docs: add comprehensive state management documentation`

#### Tasks

- [ ] Create architecture documentation
- [ ] Write usage guides
- [ ] Create migration guide
- [ ] Add code examples
- [ ] Create troubleshooting guide

#### Documentation Files

```
docs/
├── architecture.md
├── state-management.md
├── migration-guide.md
├── troubleshooting.md
└── examples/
    ├── basic-usage.md
    ├── advanced-patterns.md
    └── performance-tips.md
```

#### Deliverables

- Complete documentation
- Usage examples
- Migration guides
- Best practices

## Commit Tracking

### Commit Naming Convention

- `feat:` - New features and functionality
- `refactor:` - Code restructuring and optimization
- `docs:` - Documentation updates
- `fix:` - Bug fixes and corrections

### Commit Status Tracking

| Phase | Commit Message                                               | Status       | Hash | Notes                  |
| ----- | ------------------------------------------------------------ | ------------ | ---- | ---------------------- |
| 1     | `feat: add state refactor planning documentation`            | ✅ Completed | -    | Foundation setup       |
| 2     | `feat: create new consolidated state slices`                 | ✅ Completed | -    | New slices creation    |
| 3     | `feat: add composite selectors for better performance`       | ✅ Completed | -    | Composite selectors    |
| 4     | `feat: create specialized hooks for state management`        | ✅ Completed | -    | Specialized hooks      |
| 5     | `feat: add state reset actions and coordinated cleanup`      | ✅ Completed | -    | Reset actions          |
| 6     | `feat: migrate components to use new state architecture`     | ✅ Completed | -    | Component migration    |
| 7     | `refactor: remove old state slices and optimize performance` | ✅ Completed | -    | Cleanup & optimization |
| 8     | `docs: add comprehensive state management documentation`     | ⏳ Pending   | -    | Documentation          |

### Status Legend

- 🔄 **In Progress** - Currently being worked on
- ⏳ **Pending** - Not started yet
- ✅ **Completed** - Finished and committed
- 🚫 **Blocked** - Waiting for dependencies
- 🔍 **Review** - In code review

## Success Metrics

### Performance Improvements

- [ ] Reduce re-renders by 50%
- [ ] Improve selector performance by 30%
- [ ] Reduce bundle size by 10%

### Code Quality

- [ ] Reduce hook complexity by 60%
- [ ] Improve type safety to 100%
- [ ] Achieve 90% test coverage

### Developer Experience

- [ ] Reduce time to implement new features by 40%
- [ ] Improve debugging experience
- [ ] Better error messages and validation

## Risk Mitigation

### Potential Risks

1. **Breaking Changes** - Components may break during migration
2. **Performance Regression** - New selectors might be slower
3. **State Inconsistency** - Data might get out of sync during transition

### Mitigation Strategies

1. **Incremental Migration** - Update one component at a time
2. **Comprehensive Testing** - Test each phase thoroughly
3. **Rollback Plan** - Keep old code until new code is proven
4. **Performance Monitoring** - Track metrics throughout migration

## Timeline

### Estimated Timeline

- **Phase 1-2**: 1 week (Foundation + New Slices)
- **Phase 3-4**: 1 week (Selectors + Hooks)
- **Phase 5**: 3 days (Reset Actions)
- **Phase 6**: 1 week (Component Migration)
- **Phase 7**: 3 days (Cleanup)
- **Phase 8**: 2 days (Documentation)

**Total Estimated Time**: 4-5 weeks

## Next Steps

1. **Review this plan** with the team
2. **Set up commit tracking** in project management tool
3. **Start Phase 1** - Foundation setup
4. **Create first commit** and begin implementation
5. **Set up regular check-ins** to track progress

## Questions & Decisions Needed

- [ ] Should we use Redux Toolkit's `createEntityAdapter` for any collections?
- [ ] Do we want to add Redux DevTools middleware for debugging?
- [ ] Should we implement optimistic updates for any actions?
- [ ] Do we need to support offline functionality?
- [ ] Should we add state persistence for game progress?

---

**Last Updated**: December 2024
**Version**: 1.0
**Author**: Development Team
**Reviewers**: TBD
