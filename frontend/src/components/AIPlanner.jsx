
import { useState } from "react";
import axios from "axios";
import { Sparkles } from "lucide-react";

function AIPlanner({ onTasksGenerated }) {

    const [goal, setGoal] = useState("");
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {

        if (!goal.trim()) {
            alert("Please enter your goal");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:5000/api/ai/generate",
                { goal }
            );

            onTasksGenerated(response.data.tasks);

            setGoal("");

            alert("AI tasks generated successfully!");

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "AI generation failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ai-planner">

            <div className="ai-heading">
                <Sparkles size={22} />
                <h2>AI Task Generator</h2>
            </div>

            <p>
                Tell AI what you want to achieve.
                We'll break it into actionable tasks.
            </p>

            <textarea
                placeholder="Example: Prepare for SDE interviews in 5 days..."
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
            />

            <button
                onClick={handleGenerate}
                disabled={loading}
            >
                <Sparkles size={16} />

                {loading
                    ? "Generating..."
                    : "Generate Tasks"}
            </button>

        </div>
    );
}

export default AIPlanner;
