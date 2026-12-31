import React, { useRef, useState, useEffect } from "react";

// Example 1: DOM Manipulation - Auto Focus
function FocusInput() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <h2>Example 1: Auto Focus Input</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your name"
      />

      <button onClick={handleFocus}>
        Focus Input
      </button>
    </div>
  );
}

// Example 2: useState vs useRef
function CounterExample() {
  const [count, setCount] = useState(0);
  const refCount = useRef(0);

  const updateState = () => {
    setCount(prev => prev + 1);
  };

  const updateRef = () => {
    refCount.current += 1;
    console.log("Ref Count:", refCount.current);
  };

  return (
    <div>
      <h2>Example 2: useState vs useRef</h2>

      <p>State Count: {count}</p>

      <button onClick={updateState}>
        Update State
      </button>

      <button onClick={updateRef}>
        Update Ref
      </button>
    </div>
  );
}

// Example 3: Store Previous Value
function PreviousValue() {
  const [count, setCount] = useState(0);
  const previousCount = useRef(null);

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  return (
    <div>
      <h2>Example 3: Previous Value</h2>

      <p>Current Count: {count}</p>
      <p>Previous Count: {previousCount.current}</p>

      <button onClick={() => setCount(prev => prev + 1)}>
        Increment
      </button>
    </div>
  );
}

// Example 4: Timer using useRef
function TimerExample() {
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div>
      <h2>Example 4: Timer</h2>

      <p>Timer: {seconds} seconds</p>

      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}

// Example 5: Trigger Hidden File Input
function FileUpload() {
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      console.log("Selected File:", file.name);
    }
  };

  return (
    <div>
      <h2>Example 5: Hidden File Input</h2>

      <input
        type="file"
        ref={fileInputRef}
        hidden
        onChange={handleFileChange}
      />

      <button onClick={handleUploadClick}>
        Upload File
      </button>
    </div>
  );
}

// Main Component
function App() {
  return (
    <div>
      <h1>React useRef Examples</h1>

      <FocusInput />
      <hr />

      <CounterExample />
      <hr />

      <PreviousValue />
      <hr />

      <TimerExample />
      <hr />

      <FileUpload />
    </div>
  );
}

export default App;
