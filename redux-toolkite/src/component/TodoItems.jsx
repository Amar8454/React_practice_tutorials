import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeTodo,
  toggleTodo,
  updateTodo,
} from "../features/slice/TodoSlice";

const TodoItems = () => {
  const [editTodo, setEditTodo] = useState("");
  const [editId, setEditId] = useState(null);

  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleEditBtn = (todos) => {
    setEditId(todos.id);
    setEditTodo(todos.text);
  };

  const handleSaveBtn = (id) => {
    dispatch(updateTodo({ id, text: editTodo }));
    setEditId(null);
  };

  return (
    <div className="w-full mt-6 max-w-md mx-auto">
      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between bg-white shadow-md rounded-lg px-4 py-3 hover:bg-gray-50 transition"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />

            {editId === todo.id ? (
              <input
                type="text"
                value={editTodo}
                onChange={(e) => setEditTodo(e.target.value)}
                className="flex-1 border rounded px-2 py-1"
              />
            ) : (
              <span
                onClick={() => dispatch(toggleTodo(todo.id))}
                className={`${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800 font-medium"
                }`}
              >
                {todo.text}
              </span>
            )}

            <div className="flex items-center gap-3 shrink-0">
              {editId === todo.id ? (
                <button
                  className="text-sm text-blue-500 hover:text-blue-700 font-semibold cursor-pointer"
                  onClick={() => handleSaveBtn(todo.id)}
                >
                  Save
                </button>
              ) : (
                <button
                  className="text-sm text-blue-500 hover:text-blue-700 font-semibold cursor-pointer"
                  onClick={() => handleEditBtn(todo)}
                >
                  Edit
                </button>
              )}

              <button
                className="text-sm text-red-500 hover:text-red-700 font-semibold cursor-pointer "
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoItems;
