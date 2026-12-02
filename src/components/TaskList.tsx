import type { Task } from "../App"
import TaskItem from "./TaskItem"

type TaskListProps = {
    tasks: Task[]
    // changeTask: (id: string) => void
    // removeTask: (id: string) => void
}

function TaskList({ tasks }: TaskListProps) {
    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    completed={task.completed}
                />
            ))}
        </div>
    )
}

export default TaskList