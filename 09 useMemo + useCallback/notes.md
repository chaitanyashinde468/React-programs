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

# Interview Questions

## Q1. What is useMemo in React?

useMemo is a React Hook used to memoize the result of a calculation. It reuses the cached result when dependencies have not changed.

## Q2. What is useCallback in React?

useCallback is a React Hook used to memoize a function reference. It returns the same function reference while its dependencies remain unchanged.

## Q3. What is the difference between useMemo and useCallback?

useMemo memoizes a calculated value, whereas useCallback memoizes a function reference.

## Q4. What is React.memo?

React.memo is a higher-order component that can skip rendering a component when its props remain unchanged according to its comparison.

## Q5. Does useCallback prevent component re-rendering?

No. useCallback only helps maintain a stable function reference. When combined with React.memo, it can help prevent unnecessary child component re-renders caused by a changing callback prop.

## Q6. What is memoization?

Memoization is a performance optimization technique in which the result of a calculation or a reference is cached and reused when the relevant dependencies have not changed.

## Q7. When should we use useMemo?

We should use useMemo when a component performs expensive calculations, such as filtering or sorting large datasets, and recalculating them on unrelated renders would be costly.

## Q8. When should we use useCallback?

We should use useCallback when a stable function reference is useful, such as when passing callbacks to memoized child components or using a function as a Hook dependency.

## Q9. Can we use useMemo and useCallback together?

Yes. They can be used together when an application needs both cached calculated values and stable function references.

## Q10. Is memoization always necessary?

No. Memoization has its own overhead and complexity. It should be used when it provides a meaningful performance benefit or when stable identity is needed.

## Q11. What happens when a dependency changes?

React recalculates the memoized value or returns a new callback function when the corresponding dependencies change during a render.

## Q12. What is the relationship between useMemo and useCallback?

Conceptually, useCallback(fn, dependencies) is equivalent to useMemo(() => fn, dependencies).
