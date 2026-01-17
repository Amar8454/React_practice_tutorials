import { useState } from "react";
import TodoForm from "./component/TodoForm";
import TodoItems from "./component/TodoItems";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h1 className="text-2xl text-red-500 text-center">Todo Application</h1>
        <TodoForm />
        <TodoItems />
      </div>
    </>
  );
}

export default App;
