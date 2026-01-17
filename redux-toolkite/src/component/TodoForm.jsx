import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/slice/TodoSlice";

const TodoForm = () => {
  const [TodoItems, setTodoItems] = useState("");
  const dispatch = useDispatch();

  const handleSubmitBtn = (e) => {
    e.preventDefault();
    dispatch(addTodo(TodoItems));
    setTodoItems("");
  };

  
  return (
    <form onSubmit={handleSubmitBtn}>
      <div className="text-center mt-20">
        <input
          type="text"
          placeholder="write here..."
          value={TodoItems}
          onChange={(e) => setTodoItems(e.target.value)}
          className="border-2 bg-gray-200 rounded-l-2xl h-13 w-1/2 p-2 font-medium"
        />

        <button className="bg-green-700 p-2 h-13 font-medium rounded-r-2xl text-white cursor-pointer">
          Add
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
