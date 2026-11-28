const Task = require("../models/Task");

exports.generateTasks = async (req, res) => {
    try {
        const { goal } = req.body;

        // Validate user input
        if (!goal || !goal.trim()) {
            return res.status(400).json({
                message: "Please enter a goal"
            });
        }

        if (goal.length > 1000) {
            return res.status(400).json({
                message: "Goal must be under 1000 characters"
            });
        }

        // Load official Gemini SDK
        const { GoogleGenAI } = await import("@google/genai");

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        // Create prompt
        const prompt = `
            You are an intelligent task planning assistant.

            Break the following goal into 5 to 7
            practical and actionable tasks.

            User Goal: ${goal}

            Return ONLY valid JSON in this format:

            {
                "tasks": [
                    {
                        "title": "Task title",
                        "description": "Task description",
                        "priority": "high"
                    }
                ]
            }

            Priority must be low, medium or high.
            Keep titles concise.
            Make tasks specific and actionable.
        `;

        // Generate AI response
        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });

        // Convert JSON string into JavaScript object
        const result = JSON.parse(response.text);

        if (!Array.isArray(result.tasks) ||
            result.tasks.length < 1 ||
            result.tasks.length > 7) {
            throw new Error("Invalid task format from AI");
        }

        // Validate and save generated tasks
        const tasksToSave = result.tasks.map((task) => {
            if (
                typeof task.title !== "string" ||
                !task.title.trim() ||
                !["low", "medium", "high"].includes(task.priority)
            ) {
                throw new Error("Invalid generated task");
            }

            return {
                title: task.title.trim(),
                description: String(task.description || ""),
                priority: task.priority,
                completed: false
            };
        });

        const savedTasks = await Task.insertMany(tasksToSave);

        res.status(201).json({
            message: "Tasks generated successfully",
            tasks: savedTasks
        });

    } catch (error) {
        console.error("AI generation error:", error);

        res.status(500).json({
            message: "Unable to generate tasks",
            error: error.message
        });
    }
};
