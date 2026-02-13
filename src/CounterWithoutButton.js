import React, { useState, useEffect } from "react";

const CounterWithoutButton = () => {
  const [count, setCount] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for up, -1 for down

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev === 5) {
          setDirection(-1); // Start counting down
          return prev - 1;
        } else if (prev === 0 && direction === -1) {
          clearInterval(interval); // Stop at 0 when going down
          return prev;
        } else {
          return prev + direction;
        }
      });
    }, 1000);

    return () => clearInterval(interval); // Clean up on unmount
  }, [direction]);

  return <h1>{count}</h1>;
};

export default CounterWithoutButton;

// Output  0 1 2 3 4 5 4 3 2 1 0
