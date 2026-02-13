import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import configureMockStore from "redux-mock-store";
import thunk from "redux-thunk";
import TodoNew from "./TodoNew";
import todosReducer, {
  addTodo,
  toggleTodo,
  deleteTodo,
  fetchTodos,
} from "../todosSlice";

// Create a test store with thunk
const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

function renderWithStore(store) {
  return render(
    <Provider store={store}>
      <TodoNew />
    </Provider>
  );
}

describe("Todo App (Redux + Thunk)", () => {
  test("renders app with heading", () => {
    const store = mockStore({ todos: { items: [], status: "idle" } });
    renderWithStore(store);

    expect(screen.getByText(/Todo App/i)).toBeInTheDocument();
  });

  test("adds a new todo", () => {
    const store = mockStore({ todos: { items: [], status: "idle" } });
    renderWithStore(store);

    fireEvent.change(screen.getByPlaceholderText(/Enter todo/i), {
      target: { value: "Learn Redux" },
    });
    fireEvent.click(screen.getByText(/Add Todo/i));

    const actions = store.getActions();
    expect(actions[0].type).toBe(addTodo.type);
    expect(actions[0].payload).toBe("Learn Redux");
  });

  test("toggles a todo", () => {
    const store = mockStore({
      todos: {
        items: [{ id: 1, text: "Test Todo", completed: false }],
        status: "idle",
      },
    });
    renderWithStore(store);

    fireEvent.click(screen.getByText(/Test Todo/i));

    const actions = store.getActions();
    expect(actions[0].type).toBe(toggleTodo.type);
    expect(actions[0].payload).toBe(1);
  });

  test("deletes a todo", () => {
    const store = mockStore({
      todos: {
        items: [{ id: 1, text: "Delete Me", completed: false }],
        status: "idle",
      },
    });
    renderWithStore(store);

    fireEvent.click(screen.getByText(/❌/i));

    const actions = store.getActions();
    expect(actions[0].type).toBe(deleteTodo.type);
    expect(actions[0].payload).toBe(1);
  });

  test("fetchTodos async thunk", async () => {
    const store = mockStore({ todos: { items: [], status: "idle" } });
    renderWithStore(store);

    // Dispatch thunk manually
    await store.dispatch(fetchTodos());

    const actions = store.getActions();
    expect(actions[0].type).toBe(fetchTodos.pending.type);
    expect(actions[1].type).toBe(fetchTodos.fulfilled.type);
  });
});
