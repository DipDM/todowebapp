import { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const load = localStorage.getItem("todos");
      return load ? JSON.parse(load) : [];
    } catch {
      return [];
    }
  });

  const [task, setTask] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  function createTodo() {
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), task: task }]);
    setTask("");
  }
  console.log(todos);

  function deleteTodo(id){
    setTodos(todos.filter(todo => todo.id !== id))
  }


  return (
    <>
      <h1 className="font-bold align-center border-2 bg-amber-500">To Do App</h1>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.task}
            <button className="bg-cyan-400 rounded-xs" onClick={()=>deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <input type="text" value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={createTodo} className="hover:bg-amber-500 hover:decoration-amber-400">Create Task</button>
    </>
  )
}

export default App
