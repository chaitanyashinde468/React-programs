# Lifecycle Methods + useEffect

## Component Lifecycle

A React component goes through three phases:

### 1. Mounting

Component is created and added to the DOM.

Example:

- User opens Lead Nexus page
- Component loads

---

### 2. Updating

Component updates when:

- State changes
- Props change

Example:

- Uploaded records count changes
- Table data updates

---

### 3. Unmounting

Component is removed from the DOM.

Example:

- User leaves page
- Component is destroyed

---

# Lifecycle in Class Components

Older React used lifecycle methods:

```jsx
componentDidMount()

componentDidUpdate()

componentWillUnmount()
```

Modern React uses:

```jsx
useEffect()
```

for most lifecycle operations.

---

# What is useEffect?

useEffect is a React Hook used to perform side effects.

Examples:

- API Calls
- Event Listeners
- Timers
- Logging
- Subscriptions

---

# Syntax

```jsx
useEffect(() => {

    // Side Effect Code

}, []);
```

---

# Run Once After Component Mount

```jsx
useEffect(() => {

    getUsers();

}, []);
```

Runs only once when component loads.

Commonly used for:

- API Calls
- Initial Data Loading

---

# Run When Dependency Changes

```jsx
useEffect(() => {

    console.log(count);

}, [count]);
```

Runs whenever count changes.

---

# Run After Every Render

```jsx
useEffect(() => {

    console.log("Rendered");

});
```

No dependency array provided.

Runs after every render.

---

# Cleanup Function

```jsx
useEffect(() => {

    const timer = setInterval(() => {

        console.log("Running");

    }, 1000);

    return () => {

        clearInterval(timer);

    };

}, []);
```

---

# Why Cleanup Is Important?

Cleanup prevents:

- Memory Leaks
- Duplicate Timers
- Duplicate Event Listeners
- Unnecessary API Calls

---

# Real Project Examples

## Lead Nexus

```jsx
useEffect(() => {

    getBatchHistory();

}, []);
```

Fetch batch history when page loads.

---

## Demand Integrate

```jsx
useEffect(() => {

    getCampaignDetails();

}, [campaignId]);
```

Fetch updated campaign details whenever campaignId changes.

---

# Dependency Array Summary

## Empty Dependency Array

```jsx
useEffect(() => {

}, []);
```

Runs once after component mounts.

---

## Specific Dependency

```jsx
useEffect(() => {

}, [count]);
```

Runs whenever count changes.

---

## No Dependency Array

```jsx
useEffect(() => {

});
```

Runs after every render.

---

# Common Interview Questions

## What is useEffect?

A React Hook used to perform side effects such as API calls, subscriptions, timers, and event listeners.

---

## Why do we use Cleanup Functions?

To remove timers, event listeners, and subscriptions when a component unmounts and prevent memory leaks.

---

## Difference Between

```jsx
useEffect(() => {}, []);
```

and

```jsx
useEffect(() => {});
```

Answer:

```text
[]  -> Runs once after mount

No dependency array
-> Runs after every render
```

---

# Summary

- Mounting = Component Created
- Updating = Component Re-rendered
- Unmounting = Component Removed
- useEffect handles side effects
- Dependency array controls execution
- Cleanup function prevents memory leaks
