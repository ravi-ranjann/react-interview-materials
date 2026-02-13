import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Example async action using thunk
export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
  return response.json();
});

// Reducer starts from here for synchronous actions
const todosSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    status: "idle",
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push({ id: Date.now(), text: action.payload, completed: false });
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
  // reducers for async thunk actions
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state) => {
        state.status = "failed";
      });
  },
});

// With Redux Toolkit, when you define reducers inside createSlice, it automatically creates actions for you.

export const { addTodo, toggleTodo, deleteTodo } = todosSlice.actions;  // actions
export default todosSlice.reducer;
