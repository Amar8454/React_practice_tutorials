import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

function TodoForm() {
  const [todoInput, setTodoInput] = useState("");
  const { addTodo } = useTodo();

  const addItems = (e) => {
    e.preventDefault();
    if (!todoInput) return;
    addTodo({ todo: todoInput, completed: false });
    setTodoInput("");
  };
  return (
    <div>
      <form onSubmit={addItems} className="flex">
        <input
          type="text"
          placeholder="Write Todo..."
          className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
          value={todoInput}
          onChange={(e) => setTodoInput(e.target.value)}
        />
        <button
          type="submit"
          className="rounded-r-lg px-3 py-1 cursor-pointer bg-green-600 text-white shrink-0"
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default TodoForm;
