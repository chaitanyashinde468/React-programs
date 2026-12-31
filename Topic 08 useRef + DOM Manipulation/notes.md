# Topic 08 – useRef + DOM Manipulation

## 1. What is useRef?

useRef is a React Hook that creates a mutable reference object which persists between renders.

Syntax:

```jsx
const myRef = useRef(initialValue);
```

It returns an object with a `.current` property.

## 2. useRef for DOM Manipulation

We can attach a ref to a DOM element using the `ref` attribute.

Example:

```jsx
const inputRef = useRef(null);

<input ref={inputRef} />

inputRef.current.focus();
```

Common DOM operations:
- focus()
- blur()
- click()
- scrollIntoView()

## 3. useRef vs useState

| useState | useRef |
|---|---|
| Stores component state | Stores mutable values |
| Changing state triggers re-render | Changing ref does not trigger re-render |
| Used for UI updates | Used for references and values that don't need to render |
| State update may be scheduled | `.current` changes immediately |

## 4. Storing Previous Values

useRef can preserve a value between renders.

Example:

```jsx
const previousValue = useRef(null);

useEffect(() => {
  previousValue.current = count;
}, [count]);
```

The ref is updated after the render commits, allowing the previous value to be read during the next render.

## 5. Storing Timer IDs

useRef can store interval or timeout IDs without triggering re-renders.

Example:

```jsx
const timerRef = useRef(null);

timerRef.current = setInterval(() => {
  console.log("Running");
}, 1000);

clearInterval(timerRef.current);
```

Remember to clean up timers when the component unmounts.

## 6. Real-world use cases

- Input auto-focus.
- Programmatically triggering file uploads.
- Scrolling to a section.
- Storing timer IDs.
- Keeping previous values.
- Accessing DOM elements.

## 7. Important interview points

- useRef returns an object containing `.current`.
- The reference object persists between renders.
- Updating `.current` does not trigger a re-render.
- useRef can be used to access DOM elements.
- useRef is not a replacement for useState when the UI must update.
- React manages the DOM; use refs for specific imperative operations.
