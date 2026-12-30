# React Context API

## 1. What is Context API?

Context API is a React feature used to share data between multiple components without passing props manually through every component level.

It helps solve Prop Drilling.

## 2. What is Prop Drilling?

Prop Drilling means passing data from a parent component to deeply nested child components through intermediate components that do not need that data themselves.

## 3. Three steps to use Context API

1. Create Context using `createContext()`.
2. Provide data using `Context.Provider`.
3. Consume data using `useContext()`.

## 4. Important functions

- `createContext()` – Creates a context object.
- `Context.Provider` – Makes context values available to descendant components.
- `useContext()` – Reads the nearest matching context value.

## 5. Context API with State

We can combine Context API with `useState` to share both data and state-update functions.

Example: ThemeContext can share the current theme and a function to toggle between light and dark themes.

## 6. Real-world examples

- AuthContext – User authentication information.
- ThemeContext – Application theme.
- PermissionContext – User permissions.
- CampaignContext – Shared campaign information.

## 7. Important interview points

- Context API helps avoid prop drilling.
- Context can share data across nested components.
- Consumers can re-render when the context value changes.
- Context is not automatically a replacement for Redux.
- Separate contexts can help organise unrelated application state.
- Context is not a database or persistent storage solution.
