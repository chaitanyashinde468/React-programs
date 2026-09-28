import React, {
    useState,
    useEffect
} from "react";

function App() {

    const [count, setCount] = useState(0);

    useEffect(() => {

        console.log(
            "Component Mounted"
        );

    }, []);

    useEffect(() => {

        console.log(
            "Count Changed:",
            count
        );

    }, [count]);

    return (

        <>
            <h1>{count}</h1>

            <button
                onClick={() =>
                    setCount(count + 1)
                }
            >
                Increment
            </button>
        </>

    );

}

export default App;
