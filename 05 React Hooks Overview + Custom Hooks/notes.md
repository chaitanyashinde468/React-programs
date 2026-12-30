# React Hooks Overview + Custom Hooks

## What are Hooks?

Hooks are special functions introduced in React 16.8 that allow functional components to use React features such as state, context, refs and effects.

## Common React Hooks

| Hook | Purpose |
|---|---|
| useState | Manage component state |
| useEffect | Perform side effects |
| useContext | Access context values |
| useRef | Store mutable values or DOM references |
| useMemo | Cache calculated values |
| useCallback | Cache function definitions |
| useReducer | Manage complex state logic |

## Rules of Hooks

### Rule 1: Only call Hooks at the top level.

Do not call Hooks inside:
- Conditions
- Loops
- Nested functions
- Event handlers

### Rule 2: Only call Hooks from React functions.

Hooks should be called from:
- Functional components
- Custom Hooks

## What is a Custom Hook?

A Custom Hook is a reusable JavaScript function that allows multiple components to share stateful logic.

Custom Hook names must start with `use`.

Examples:
- useAuth()
- useFetch()
- useCounter()
- useDebounce()

## Custom Hook Example

```jsx
import { useState } from "react";

function useCounter(initialValue = 0) {

    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount(prev => prev + 1);
    };

    return { count, increment };
}
```

## Using a Custom Hook

```jsx
function Counter() {

    const { count, increment } = useCounter(0);

    return (
        <button onClick={increment}>
            Count: {count}
        </button>
    );
}
```

## Benefits of Custom Hooks

- Reuse stateful logic
- Avoid duplicate code
- Improve maintainability
- Separate business logic from UI
- Make components cleaner

## Important Interview Concept

Custom Hooks share logic, not automatically state.

Each component calling a custom Hook gets its own independent Hook state, unless shared state is managed separately using something such as Context or an external store.

## Summary

- Hooks allow functional components to use React features.
- Hooks must follow the Rules of Hooks.
- Custom Hooks start with `use`.
- Custom Hooks help reuse stateful logic.
- Each custom Hook call has independent state by default.

# React Hooks — Questions

## Q1. What are React Hooks?

Hooks are special functions that allow functional components to use React features such as state and effects.

## Q2. Why were Hooks introduced?

Hooks allow developers to reuse stateful logic and use React features without writing class components.

## Q3. What are the Rules of Hooks?

1. Call Hooks only at the top level.
2. Call Hooks only from React functional components or custom Hooks.

## Q4. What is a Custom Hook?

A Custom Hook is a reusable JavaScript function that shares stateful logic between React components.

## Q5. Why must a Custom Hook start with use?

React tooling and the Rules of Hooks rely on the naming convention to identify custom Hooks and check Hook usage.

## Q6. Can we call one Custom Hook inside another Custom Hook?

Yes. Custom Hooks can call other Hooks, provided the Rules of Hooks are followed.

## Q7. Do two components using the same Custom Hook share state?

No. Each component gets independent state by default. A custom Hook shares logic, not automatically the state itself.

## Q8. Difference between Built-in Hooks and Custom Hooks?

Built-in Hooks are provided by React, such as useState and useEffect.

Custom Hooks are developer-created functions that combine and reuse Hook logic.

## Q9. Can Hooks be called inside an if condition?

No. Hooks must be called at the top level, not conditionally.

## Q10. Give examples of Custom Hooks.

- useAuth()
- useFetch()
- useCounter()
- useDebounce()
- useLocalStorage()
