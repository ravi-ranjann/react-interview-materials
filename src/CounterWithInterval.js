import React, { useEffect, useState, useRef } from 'react';

const useCounterHook = () => {
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    useEffect(() => {
        if(isRunning) {
            intervalRef.current = setInterval(() => setCount(prev => prev + 1), 1000);
        }

        return () => {
            if(intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }
    }, [isRunning]);

    const start = () => setIsRunning(true);
    const stop = () => setIsRunning(false);
    const reset = () => {
        setCount(0);
        setIsRunning(false);
    }

    return {count, start, stop, reset};

}

const CounterWithInterval = () => {
    const { count, start, stop, reset } = useCounterHook();

    return (
        <>
        <h1>Counter: {count}</h1>
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>
        </>
        
    )
};

export default CounterWithInterval;