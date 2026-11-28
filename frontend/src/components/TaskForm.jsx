
import { useState } from "react";

function TaskForm({ onAddTask }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        onAddTask({
            title,
            description,
            priority
        });

        setTitle("");
        setDescription("");
        setPriority("medium");
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>

            <h2>Add New Task</h2>

            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <textarea
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
            </select>

            <button type="submit">Add Task</button>

        </form>
    );
}

export default TaskForm;
