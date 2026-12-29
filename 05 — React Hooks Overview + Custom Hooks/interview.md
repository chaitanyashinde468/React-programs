# React Hooks — Interview Questions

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
