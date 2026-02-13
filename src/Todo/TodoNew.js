import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo, fetchTodos } from "../todosSlice";

function TodoNew() {
  const [input, setInput] = useState("");
  const { items, status } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTodos()); // fetch initial todos
  }, [dispatch]);

  const handleAdd = () => {
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App (Redux + Thunk)</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo..."
      />
      <button onClick={handleAdd}>Add Todo</button>

      {status === "loading" && <p>Loading todos...</p>}
      {status === "failed" && <p>Error fetching todos</p>}

      <ul>
        {items.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
            onClick={() => dispatch(toggleTodo(todo.id))}
          >
            {todo.title || todo.text}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => dispatch(deleteTodo(todo.id))}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoNew;
