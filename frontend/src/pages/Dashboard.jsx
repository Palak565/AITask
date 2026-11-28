
import { useState, useEffect } from "react";
import { getTasks } from "../services/taskService";

function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await getTasks();
            setTasks(response.data);
        } catch (err) {
            setError("Unable to fetch tasks");
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard">

            <h1>My Tasks</h1>
            <p>Organize your work and achieve your goals.</p>

            {loading && <p>Loading tasks...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && tasks.length === 0 && (
                <p>No tasks available. Start by adding one!</p>
            )}

            <div className="task-list">
                {tasks.map((task) => (
                    <div className="task-card" key={task._id}>
                        <h3>{task.title}</h3>

                        <p>{task.description}</p>

                        <span>
                            Priority: {task.priority}
                        </span>

                        <p>
                            Status: {task.completed ? "Completed" : "Pending"}
                        </p>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default Dashboard;
