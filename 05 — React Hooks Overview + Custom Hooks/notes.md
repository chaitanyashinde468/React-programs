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
