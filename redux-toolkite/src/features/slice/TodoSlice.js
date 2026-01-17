import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: 1, text: "Hello World", completed: false }],
};

export const TodoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
        completed: false,
      };
      state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((items) => items.id !== action.payload);
    },
    updateTodo: (state, action) => {
      state.todos = state.todos.map((items) =>
        items.id === action.payload.id
          ? { ...items, text: action.payload.text }
          : items
      );
    },

    toggleTodo: (state, action) => {
      state.todos = state.todos.map((items) =>
        items.id === action.payload
          ? { ...items, completed: !items.completed }
          : items
      );
    },
  },
});

export const { addTodo, updateTodo, removeTodo, toggleTodo } =
  TodoSlice.actions;

export default TodoSlice.reducer;
