import { useEffect, useState } from "react";
import { fetchTodos } from "../api/todos.api";
import { TaskContext } from "../context/TaskContext";
import AddForm from "../components/AddForm";
import TaskList from "../components/TaskList";


export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

function TodosPage() {
  const apiUrl = import.meta.env.VITE_API_URL;

  console.log(apiUrl);

  const defaultTasks: Task[] = [
    { id: 1, title: "Task 1", completed: true },
    { id: 2, title: "Task 2", completed: false },
    { id: 3, title: "Task 3", completed: false },
  ];

  const [tasks, setTasks] = useState<Task[]>(defaultTasks);
  const [count, setCount] = useState<number>(0);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const addNewTask = (title: string) => {
    const addTask = {
      id: Date.now(),
      title: title,
      completed: false,
    };
    setTasks([...tasks, addTask]);
  };

  const removeTask = (id: number) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
  };

  useEffect(() => {
    async function load() {
      setStatus("loading");
      try {
        const items = await fetchTodos();
        setTasks(items);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    }
    load();
  }, []);

  const changeTasks = (id: number) => {
    const changedTasks = tasks.map((task) => {
      if (task.id === id) {
        task.completed = !task.completed;
      }
      return task;
    });
    setTasks(changedTasks);
  };

  return (
    <TaskContext.Provider value={{ changeTasks, removeTask }}>
      <div className="main">
        <button onClick={() => setCount(count + 1)}>{count}</button>
        <AddForm addNewTask={addNewTask} />
        {status === "loading" && <h2>Loading ...</h2>}
        {status === "success" && <TaskList tasks={tasks} />}
      </div>
    </TaskContext.Provider>
  );
}

export default TodosPage;
