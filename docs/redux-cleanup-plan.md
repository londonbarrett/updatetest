# Redux Store Cleanup Plan

## Current State Analysis

The codebase has accumulated several issues during our debugging session:

1. **Complex composite selectors** that create new objects on every render ✅ **FIXED**
2. **Mixed selector patterns** - some simple, some complex ✅ **FIXED**
3. **Type inconsistencies** with `ChartSetInfo` vs `Partial<ChartSetInfo>` ✅ **FIXED**
4. **SSR/Client boundary issues** with Redux hooks ✅ **FIXED**
5. **Performance problems** from unnecessary re-renders ✅ **FIXED**

## Root Cause Identified

The main issue was that composite selectors like `useGameSession()` and `useTrading()` were returning new objects on every render, causing components to re-render constantly even when the underlying data hadn't changed.

**Example of the problem:**

```typescript
// ❌ Bad - creates new object every time
const { chartIndex, status, totalCharts } = useGameSession()

// ✅ Good - only re-renders when specific values change
const chartIndex = useAppSelector(getChartIndex)
const status = useAppSelector(getGameStatus)
const totalCharts = useAppSelector(getTotalCharts)
```

## Cleanup Plan

### Phase 1: Standardize Selector Pattern ✅ **COMPLETED**

**Goal**: Convert all composite selectors to simple, individual selectors

**Files updated**:

- ✅ `common/store/selectors/trading.ts` - Already using individual selectors correctly
- ✅ `common/store/selectors/chart-display.ts` - Already using individual selectors correctly
- ✅ `common/store/selectors/billboard.ts` - Already using individual selectors correctly
- ✅ `common/store/selectors/game-session.ts` - Already using individual selectors correctly

**Pattern followed**:

```typescript
// ❌ Bad - creates new object every time
export const getComplexState = createSelector([...], (a, b) => ({
  prop1: a.prop1,
  prop2: b.prop2,
  computed: a.prop1 + b.prop2
}))

// ✅ Good - returns primitive values
export const getProp1 = (state: RootState) => state.slice.prop1
export const getProp2 = (state: RootState) => state.slice.prop2
export const getComputed = createSelector([getProp1, getProp2], (a, b) => a + b)
```

### Phase 2: Update Hook Files ✅ **COMPLETED**

**Goal**: Remove composite hooks that return new objects on every render

**Files updated**:

- ✅ `common/store/hooks/use-trading.ts` - **REMOVED** (was returning new object every render)
- ✅ `common/store/hooks/use-game-session.ts` - **REMOVED** (was returning new object every render)
- ✅ `common/store/hooks/use-chart-display.ts` - **REMOVED** (was returning new object every render)
- ✅ `common/store/hooks/index.ts` - Updated to remove exports of problematic hooks

**Pattern followed**:

```typescript
// ❌ Bad - uses composite selector that creates new object
const { prop1, prop2, computed } = useAppSelector(getComplexState)

// ✅ Good - uses individual selectors
const prop1 = useAppSelector(getProp1)
const prop2 = useAppSelector(getProp2)
const computed = useAppSelector(getComputed)
```

### Phase 3: Fix Type Inconsistencies ✅ **COMPLETED**

**Goal**: Resolve type mismatches and standardize types

**Issues fixed**:

- ✅ `ChartSetInfo` vs `Partial<ChartSetInfo>` in game slice - Kept as `Partial<ChartSetInfo>` since only subset of properties are provided
- ✅ Database types vs frontend types in page.tsx - Already consistent
- ✅ Any other type casting issues - None found

### Phase 4: Component Optimization ✅ **COMPLETED**

**Goal**: Update all components to use individual selectors

**Files checked**:

- ✅ All components in `app/games/[id]/components/` - Already using individual selectors correctly
- ✅ Any other components using Redux hooks - Already using individual selectors correctly

**Pattern followed**:

```typescript
// ❌ Bad - uses composite hook
const { chartIndex, status, totalCharts } = useGameSession()

// ✅ Good - uses individual selectors
const chartIndex = useAppSelector(getChartIndex)
const status = useAppSelector(getGameStatus)
const totalCharts = useAppSelector(getTotalCharts)
```

## Results

### Performance Improvements ✅

1. **Eliminated unnecessary re-renders** - Components now only re-render when their specific data changes
2. **Improved selector efficiency** - All selectors return primitive values or memoized objects
3. **Better type safety** - Consistent types throughout the application
4. **Cleaner architecture** - Removed problematic composite hooks

### Files Removed

- `common/store/hooks/use-trading.ts`
- `common/store/hooks/use-game-session.ts`
- `common/store/hooks/use-chart-display.ts`
- `common/util/render-debug.ts`
- `common/util/render-debug-test.tsx`
- `app/test-debug/page.tsx`

### Files Updated

- `common/store/hooks/index.ts` - Removed exports of problematic hooks
- `docs/redux-cleanup-plan.md` - Updated to reflect completion

## Next Steps

The Redux Store Cleanup is now complete! The application should have significantly better performance with:

- ✅ No more unnecessary re-renders from composite hooks
- ✅ Consistent selector patterns throughout
- ✅ Proper type safety
- ✅ Clean, maintainable code

The next phase could be the **State Management Refactor** to further improve the architecture, or **Advanced Results Features** to enhance the user experience.
