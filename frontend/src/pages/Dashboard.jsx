
import { useState, useEffect } from "react";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "../services/taskService";

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import AIPlanner from "../components/AIPlanner";

function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch tasks
    const fetchTasks = async () => {
        try {
            const response = await getTasks();
            setTasks(response.data);
            setError("");
        } catch (err) {
            setError("Unable to fetch tasks");
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add task
    const handleAddTask = async (taskData) => {
        try {
            const response = await createTask(taskData);

            setTasks((prevTasks) => [
                ...prevTasks,
                response.data
            ]);
        } catch (err) {
            alert("Unable to add task");
            console.log(err);
        }
    };

    // Toggle completion
    const handleToggle = async (task) => {
        try {
            const response = await updateTask(task._id, {
                completed: !task.completed
            });

            setTasks((prevTasks) =>
                prevTasks.map((t) =>
                    t._id === task._id ? response.data : t
                )
            );
        } catch (err) {
            alert("Unable to update task");
            console.log(err);
        }
    };

    // Edit task
    const handleEdit = async (task) => {

        const newTitle = window.prompt(
            "Enter updated task title:",
            task.title
        );

        if (newTitle === null || !newTitle.trim()) return;

        try {
            const response = await updateTask(task._id, {
                title: newTitle.trim()
            });

            setTasks((prevTasks) =>
                prevTasks.map((t) =>
                    t._id === task._id ? response.data : t
                )
            );
        } catch (err) {
            alert("Unable to edit task");
            console.log(err);
        }
    };

    // Delete task
    const handleDelete = async (id) => {

        if (!window.confirm("Delete this task?")) return;

        try {
            await deleteTask(id);

            setTasks((prevTasks) =>
                prevTasks.filter((task) => task._id !== id)
            );
        } catch (err) {
            alert("Unable to delete task");
            console.log(err);
        }
    };

    const handleTasksGenerated = (newTasks) => {
        setTasks((prevTasks) => [
            ...prevTasks,
            ...newTasks
        ]);
    };

    const completedCount = tasks.filter(
        (task) => task.completed
    ).length;

    const pendingCount = tasks.length - completedCount;

    return (
        <div className="dashboard">

            <h1>My Tasks</h1>

            <p>Organize your work and achieve your goals.</p>

            {/* Statistics */}
            <div className="stats">

                <div className="stat-card">
                    <h2>{tasks.length}</h2>
                    <p>Total Tasks</p>
                </div>

                <div className="stat-card">
                    <h2>{completedCount}</h2>
                    <p>Completed</p>
                </div>

                <div className="stat-card">
                    <h2>{pendingCount}</h2>
                    <p>Pending</p>
                </div>

            </div>

            {/* Add Task Form */}
            <TaskForm onAddTask={handleAddTask} />
            <AIPlanner onTasksGenerated={handleTasksGenerated} />

            {/* Task List */}
            <h2 className="section-title">Your Tasks</h2>

            {loading && <p>Loading tasks...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && tasks.length === 0 && (
                <p>No tasks available. Start by adding one!</p>
            )}

            <div className="task-list">

                {tasks.map((task) => (
                    <TaskCard
                        key={task._id}
                        task={task}
                        onToggle={handleToggle}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ))}

            </div>

        </div>
    );
}

export default Dashboard;
