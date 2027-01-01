# 09 useMemo + useCallback

## 1. What is useMemo?

useMemo is a React Hook used to memoize the result of a calculation.

It reuses the cached value when its dependencies have not changed.

Syntax:

```jsx
const memoizedValue = useMemo(() => {
  return expensiveCalculation();
}, [dependencies]);
```

Example use cases:
- Filtering large datasets.
- Sorting campaign records.
- Expensive calculations.

## 2. What is useCallback?

useCallback is a React Hook used to memoize a function reference.

It returns the same function reference while its dependencies remain unchanged.

Syntax:

```jsx
const memoizedFunction = useCallback(() => {
  // Function logic
}, [dependencies]);
```

Example use cases:
- Passing callbacks to memoized child components.
- Maintaining stable function references.
- Using callbacks as Hook dependencies.

## 3. useMemo vs useCallback

| useMemo | useCallback |
|---|---|
| Memoizes a value | Memoizes a function |
| Returns calculation result | Returns function reference |
| Useful for expensive calculations | Useful for stable callbacks |

## 4. React.memo

React.memo is a higher-order component that can skip re-rendering a component when its props are unchanged according to its comparison.

It is useful with useCallback when passing function props to child components.

Example:

```jsx
const Child = React.memo(function Child({ onClick }) {
  return <button onClick={onClick}>Click</button>;
});
```

## 5. Relationship between useMemo and useCallback

Conceptually:

```jsx
useCallback(fn, dependencies);
```

is equivalent to:

```jsx
useMemo(() => fn, dependencies);
```

## 6. Important differences

- useMemo memoizes a calculated value.
- useCallback memoizes a function reference.
- React.memo can help skip child component re-renders.
- useCallback alone does not prevent component re-renders.
- Both depend on dependency arrays.
- Both are performance optimization tools, not mandatory Hooks for every component.

## 7. Real-world usage in Revamp LN

useMemo:
- Campaign filtering.
- Campaign sorting.
- Expensive data transformations.

useCallback:
- Stable event handlers.
- Passing functions to memoized child components.
- Preventing unnecessary function identity changes.

## 8. Important interview points

- Memoization means caching a result or reference for reuse.
- useMemo returns a cached value.
- useCallback returns a cached function reference.
- React.memo optimizes component rendering based on props.
- Unnecessary memoization can add complexity and overhead.
- React may discard memoized values in certain situations; they are performance optimizations, not semantic guarantees.
