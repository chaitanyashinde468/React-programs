# Topic 10 – React Performance Optimization

## 1. Definition

React performance optimization means improving application responsiveness and reducing unnecessary rendering and expensive calculations.

## 2. What causes re-renders?

- Component state changes.
- Parent component re-renders.
- Props change.
- Context value changes.
- External store updates.

A re-render is normal. Optimize only when it causes measurable performance issues.

## 3. React.memo

- React.memo is a higher-order component.
- It can skip a child render when its props have not changed according to its comparison.
- It uses shallow comparison by default.
- New object or function references can cause the child to render again.
- It does not prevent a component from rendering when its own state or consumed Context changes.

Syntax:

\`\`\`jsx
const MyComponent = React.memo(function MyComponent({ name }) {
  return <h2>{name}</h2>;
});
\`\`\`

## 4. useMemo

- Memoizes a calculation result.
- Recalculates when a dependency changes.
- Useful for expensive filtering, sorting, or calculations.
- Avoid using it for every simple calculation.

Syntax:

\`\`\`jsx
const result = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);
\`\`\`

## 5. useCallback

- Memoizes a function reference.
- Useful when passing callbacks to memoized child components.
- Dependencies must include reactive values used inside the callback.

Syntax:

\`\`\`jsx
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
\`\`\`

## 6. Difference between React.memo, useMemo and useCallback

| Feature | Purpose |
|---|---|
| React.memo | Can skip component rendering when props are unchanged |
| useMemo | Memoizes a calculation result |
| useCallback | Memoizes a function reference |

Conceptually:

\`\`\`jsx
useCallback(fn, dependencies);

// Similar to:
useMemo(() => fn, dependencies);
\`\`\`

## 7. Other performance techniques

### Stable keys
Use unique and stable IDs when rendering lists. Avoid array indexes for lists that can change order or have items inserted or removed.

### State colocation
Keep state in the nearest component that needs it. Avoid unnecessarily placing all state in a common parent.

### Avoid unnecessary props
New object, array, and function references can defeat shallow memoization.

### List virtualization
For very large lists, render only visible rows instead of mounting every row. Libraries such as react-window can help.

### Lazy loading
Load components or routes only when needed. This is also called code splitting and will be covered in more detail in the lazy loading topic.

### React DevTools Profiler
Use the Profiler to inspect render frequency and duration and identify expensive components.

## 8. Important interview points

- A re-render does not always mean the DOM changes.
- React.memo is useful for components that receive stable props and are expensive to render.
- useMemo caches a value; useCallback caches a function reference.
- useCallback alone does not prevent child rendering.
- Stable keys help React reconcile lists correctly.
- Virtualization is useful for large data tables and lists.
- Optimization should be based on profiling, not assumptions.
- Memoization has its own cost and should not be applied everywhere.
- Memoization is a performance optimization, not a guarantee of permanent caching.

## 9. Practical Revamp LN examples

- Use memoized campaign rows when row rendering is expensive and props remain stable.
- Memoize expensive campaign filtering or sorting when profiling shows it matters.
- Keep search input state inside the search component when other page sections do not need it.
- Use stable campaign IDs as list keys.
- Virtualize large lead tables instead of rendering every record at once.
- Use React DevTools Profiler to identify slow campaign page components.

---
# React Performance Optimization – Interview Questions

## Basic Level

**1. What is a re-render in React?**

A re-render occurs when React executes a component again to calculate its updated UI. It does not necessarily mean the actual DOM changes.

**2. What is React.memo?**

It is a higher-order component that can skip rendering when props are unchanged according to its comparison.

**3. What is useMemo?**

It memoizes a calculation result between renders.

**4. What is useCallback?**

It memoizes a function reference between renders.

**5. What are stable keys?**

Unique identifiers that help React match list items correctly when the list changes.

## Intermediate Level

**6. What is the difference between useMemo and useCallback?**

useMemo caches a returned value. useCallback caches a function reference.

**7. Why can an inline object cause unnecessary rendering?**

Because a new object reference is created on every render. A memoized child sees the prop as changed.

**8. Does React.memo prevent all re-renders?**

No. It can skip renders caused by unchanged props, but the component can still render when its own state or consumed Context changes.

**9. What is list virtualization?**

It limits rendering to visible items in a large list, improving performance and reducing DOM nodes.

**10. What is state colocation?**

Keeping state close to the components that use it instead of unnecessarily lifting it to a common parent.

## Scenario-Based Questions

**11. Your campaign table is slow with thousands of rows. What would you do?**

I would:

- Profile the component using React DevTools.
- Use list virtualization.
- Avoid unnecessary state updates.
- Use stable keys.
- Memoize expensive row components where appropriate.
- Optimize filtering and sorting operations.

**12. Your child component renders every time the parent updates. How would you optimize it?**

I would first check whether the child actually needs to render. If its props remain unchanged, I would consider React.memo. I would also check whether object and function props are recreated on every parent render.

**13. How would you optimize campaign search?**

I would keep search state close to the search component, avoid unnecessary calculations, and use useMemo if filtering is expensive and profiling demonstrates a benefit.

**14. How do you decide whether memoization is necessary?**

I would use React DevTools Profiler to identify expensive or frequent renders and then apply memoization only where it improves performance.

**15. Can excessive memoization reduce performance?**

Yes. Memoization adds comparison and memory costs and makes code more complex. It should be used selectively.

## Strong Interview Answer

**Question: How have you approached React performance optimization in a real-world application?**

"In a data-heavy application like Lead Nexus, I would focus on identifying expensive rendering first. For large tables, I would use virtualization so that only visible records are rendered. I would also use stable keys, avoid unnecessary state updates, and apply React.memo, useMemo, or useCallback where profiling shows a benefit. I would validate improvements using React DevTools Profiler rather than applying memoization everywhere."

# Interview Questions and Answers

### Q1. What is React performance optimization?

It is the process of improving application responsiveness by reducing unnecessary rendering and expensive operations.

### Q2. What is React.memo?

React.memo is a higher-order component that can skip rendering a component when its props have not changed according to its comparison.

### Q3. What is useMemo?

useMemo caches the result of a calculation and recomputes it when its dependencies change.

### Q4. What is useCallback?

useCallback caches a function reference until its dependencies change.

### Q5. Difference between useMemo and useCallback?

useMemo returns a memoized value, whereas useCallback returns a memoized function reference.

### Q6. Does useCallback prevent component re-rendering?

No. It stabilizes a function reference. When used with React.memo, it can help prevent unnecessary child renders caused by a new callback reference.

### Q7. What is list virtualization?

It renders only visible items from a large list instead of rendering every item simultaneously.

### Q8. Why are keys important in React?

Keys help React identify list items across updates and efficiently reconcile inserted, removed, or reordered items.

### Q9. What is state colocation?

Keeping state close to the components that use it, reducing unnecessary dependencies and rendering across the component tree.

### Q10. How do you identify performance problems?

Use React DevTools Profiler to inspect which components render, how frequently they render, and how much time rendering takes.

### Q11. Should we use useMemo and useCallback everywhere?

No. They add complexity and have their own costs. Use them when there is a meaningful performance benefit.

### Q12. How would you optimize a large Lead Nexus table?

I would profile the page, use stable keys, virtualize the rows, avoid unnecessary state updates, and memoize expensive calculations or row components when measurements justify it.
