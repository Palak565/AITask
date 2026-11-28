
import { Check, Trash2, Pencil } from "lucide-react";

function TaskCard({ task, onToggle, onDelete, onEdit }) {

    return (
        <div className={`task-card ${task.completed ? "completed" : ""}`}>

            <div className="task-header">

                <h3>{task.title}</h3>

                <span className={`priority ${task.priority}`}>
                    {task.priority}
                </span>

            </div>

            <p>{task.description}</p>

            <div className="task-actions">

                <button onClick={() => onToggle(task)}>
                    <Check size={16} />
                    {task.completed ? "Undo" : "Complete"}
                </button>

                <button onClick={() => onEdit(task)}>
                    <Pencil size={16} />
                    Edit
                </button>

                <button onClick={() => onDelete(task._id)}>
                    <Trash2 size={16} />
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TaskCard;
