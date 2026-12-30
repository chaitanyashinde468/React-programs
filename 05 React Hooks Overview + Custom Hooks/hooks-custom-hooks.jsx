import { useState } from "react";

/*-----------------------------------------
Example 1: Built-in Hook - useState
-----------------------------------------*/

function CounterExample() {

    const [count, setCount] = useState(0);

    return (
        <>
            <h2>Counter: {count}</h2>

            <button onClick={() => setCount(prev => prev + 1)}>
                Increment
            </button>
        </>
    );
}


/*-----------------------------------------
Example 2: Custom Hook - useCounter
-----------------------------------------*/

function useCounter(initialValue = 0) {

    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount(prev => prev + 1);
    };

    const decrement = () => {
        setCount(prev => prev - 1);
    };

    const reset = () => {
        setCount(initialValue);
    };

    return {
        count,
        increment,
        decrement,
        reset
    };
}


/*-----------------------------------------
Example 3: Reusing Custom Hook
-----------------------------------------*/

function FirstCounter() {

    const { count, increment, reset } = useCounter(0);

    return (
        <>
            <h3>First Counter: {count}</h3>

            <button onClick={increment}>
                Increment First
            </button>

            <button onClick={reset}>
                Reset First
            </button>
        </>
    );
}


function SecondCounter() {

    const { count, increment } = useCounter(10);

    return (
        <>
            <h3>Second Counter: {count}</h3>

            <button onClick={increment}>
                Increment Second
            </button>
        </>
    );
}


/*-----------------------------------------
Main Component
-----------------------------------------*/

function App() {

    return (
        <>
            <h1>React Hooks Practice</h1>

            <FirstCounter />

            <hr />

            <SecondCounter />
        </>
    );
}

export default App;


# Expected Output — React Hooks + Custom Hooks

Initial page:

React Hooks Practice

First Counter: 0

Second Counter: 10

---

After clicking Increment First:

First Counter: 1

Second Counter: 10

---

After clicking Increment First again:

First Counter: 2

Second Counter: 10

---

After clicking Increment Second:

First Counter: 2

Second Counter: 11

---

After clicking Reset First:

First Counter: 0

Second Counter: 11

**Observation:** Both components use the same custom Hook implementation, but their counter states remain independent.
