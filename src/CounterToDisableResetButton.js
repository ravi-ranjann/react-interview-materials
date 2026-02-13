import React, { useState, useEffect, useRef } from "react";

// Counter from 10 to 0 and disable the button when it reaches 0
export default function Counter() {
  const [count, setCount] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && count > 0) {
      intervalRef.current = setInterval(() => {
        setCount((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  useEffect(() => {
    if (count === 0) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
    }
  }, [count]);

  const handleStart = () => {
    if (!isRunning && count > 0) {
      setIsRunning(true);
    }
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setCount(10);
    setIsRunning(false);
  };

  return (
    <div>
      <h1>Countdown Timer</h1>
      <p>{count}</p>

      <div>
        <button onClick={handleStart} disabled={isRunning || count === 0}>
          Start
        </button>

        <button onClick={handleReset} disabled={count === 0}>
          Reset
        </button>
      </div>
    </div>
  );
}
