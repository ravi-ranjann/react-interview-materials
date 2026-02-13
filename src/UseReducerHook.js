import React, { useReducer } from "react";

// Reducer function
const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
};

// Initial state
const initialState = { count: 0 };

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>useReducer Example</h2>
      <h3>Count: {state.count}</h3>
      <button onClick={() => dispatch({ type: "increment" })}>
        ➕ Increment
      </button>
      <button onClick={() => dispatch({ type: "decrement" })}>
        ➖ Decrement
      </button>
      <button onClick={() => dispatch({ type: "reset" })}>🔄 Reset</button>
    </div>
  );
}

export default Counter;

// For Ex - Managing forms with multiple fields

// The useReducer hook is used in React when you have complex state logic 
//                 (like multiple related state updates) or when the next state depends on 
//                 the previous one.
//                 It’s similar to Redux but built into React.