import { useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import { TodoProvider } from "./context/TodoContext";
import TodoItems from "./components/TodoItems";

function App() {
  const [todo, setTodo] = useState([]);

  const addTodo = (todo) => {
    setTodo((preVal) => [{ id: Date.now(), ...todo }, ...preVal]);
  };

  const updateTodo = (id, todo) => {
    setTodo((preVal) =>
      preVal.map((preTodo) => (preTodo.id === id ? todo : preTodo))
    );
  };

  const deleteTodo = (id) => {
    setTodo((preVal) => preVal.filter((preTodo) => preTodo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodo((preVal) =>
      preVal.map((preTodoToggle) =>
        preTodoToggle.id === id
          ? { ...preTodoToggle, completed: !preTodoToggle.completed }
          : preTodoToggle
      )
    );
  };

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todo"));
    if (todos && todos.length > 0) {
      setTodo(todos);
    }
  }, []);

  useEffect(() => {
    if (todo.length > 0) {
      localStorage.setItem("todo", JSON.stringify(todo));
    }
  }, [todo]);

  return (
    <TodoProvider value={{ addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todo.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItems todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
