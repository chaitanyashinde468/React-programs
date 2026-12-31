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

# Topic 08 – useRef + DOM Manipulation

## Q1. What is useRef in React?

useRef is a React Hook that creates a mutable reference object which persists between component renders.

It is commonly used to access DOM elements and store values that do not need to trigger a re-render.

## Q2. What is the purpose of the .current property?

The `.current` property stores the actual value of a ref.

For a DOM reference, it holds the corresponding DOM element after it has been mounted.

For a normal value reference, it stores the assigned value.

## Q3. What is the difference between useRef and useState?

useState stores component state, and updating it triggers a re-render.

useRef stores a mutable value that persists between renders, but updating `.current` does not trigger a re-render.

## Q4. Does updating ref.current trigger a re-render?

No. Updating `.current` does not trigger a component re-render because React does not track changes to the mutable ref value as state updates.

## Q5. How can you automatically focus an input field using useRef?

First, create a ref using useRef(null), attach it to the input element using the ref attribute, and then call `.focus()` on its current property.

Example:

```jsx
const inputRef = useRef(null);

<input ref={inputRef} />

inputRef.current.focus();
```

## Q6. How can useRef store a timer ID?

We can store the interval ID in a ref and use it later to stop the timer using clearInterval().

Example:

```jsx
const timerRef = useRef(null);

timerRef.current = setInterval(() => {
  console.log("Running");
}, 1000);

clearInterval(timerRef.current);
```

## Q7. Give two practical examples of useRef in Revamp LN.

1. Campaign file upload: Trigger a hidden file input programmatically when the user clicks a custom Upload button.
2. Campaign form: Automatically focus an input or scroll to a section when validation fails.

## Q8. What is the difference between useRef and document.getElementById()?

useRef is React's recommended approach for accessing DOM elements directly associated with a component.

document.getElementById() searches the global document for an element by its ID.

useRef provides a direct reference without requiring a global DOM lookup and fits naturally into React component lifecycle management.

## Q9. Can useRef preserve values between renders?

Yes. The same ref object persists across renders of a mounted component, and its `.current` value remains available unless changed.

## Q10. What happens to a DOM reference when a component unmounts?

React resets the DOM ref's `.current` property to null when the referenced element is removed from the DOM.

## Q11. Can we use multiple useRef Hooks in one component?

Yes. We can create multiple refs to reference different DOM elements or store different mutable values.

Example:

```jsx
const nameRef = useRef(null);
const emailRef = useRef(null);
const timerRef = useRef(null);
```

## Q12. Is useRef suitable for values that must update the UI?

No. If changing a value should update the UI, useState or another appropriate state-management approach should be used. Updating useRef alone does not trigger a re-render.
