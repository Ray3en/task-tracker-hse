import { useContext } from "react"
import { TaskContext } from "../context/TaskContext"

type TaskItemProps = {
  title: string
  id: number
  completed: boolean
  // changeTask: (id: string) => void
  // removeTask: (id: string) => void
}


function TaskItem({ id, title, completed }: TaskItemProps) {

  const {changeTasks, removeTask} = useContext(TaskContext)

  const handleChangeTask = () => {
    changeTasks(id)
  }

  const handleRemoveTask = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    removeTask(id)
  }

  return (
    <div
      onClick={handleChangeTask}
      className="task-item"
      style={{ backgroundColor: completed ? 'green' : 'red' }}
    >
      <h2>{title}</h2>
      <button onClick={handleRemoveTask}>X</button>
    </div>
  )
}

export default TaskItem



