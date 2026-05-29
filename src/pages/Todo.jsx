import { useState, useEffect } from "react";

export default function Todo() {
    const [task, setTask] = useState("");
    const [time, setTime] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [todos, setTodos] = useState([]);

    // Load saved tasks
    useEffect(() => {
        const saved = localStorage.getItem("todos");
        if (saved) {
            setTodos(JSON.parse(saved));
        }
    }, []);

    // Save tasks
    const save = (data) => {
        localStorage.setItem("todos", JSON.stringify(data));
    };

    // Add task
    const addTodo = () => {
        if (!task.trim()) return;

        const newTask = {
            id: Date.now(),
            task,
            time,
            priority,
            done: false,
        };

        const updated = [newTask, ...todos];
        setTodos(updated);
        save(updated);

        setTask("");
        setTime("");
        setPriority("Medium");
    };

    // Done toggle
    const toggleDone = (id) => {
        const updated = todos.map((t) =>
            t.id === id ? { ...t, done: !t.done } : t
        );

        setTodos(updated);
        save(updated);
    };

    // Delete task
    const deleteTodo = (id) => {
        const updated = todos.filter((t) => t.id !== id);
        setTodos(updated);
        save(updated);
    };

    return (
        <div className="min-h-screen p-6 flex justify-center">
            <div className="w-full max-w-xl">

                {/* TITLE */}
                <h1 className="text-3xl font-bold text-white text-center mb-2">
                    Daily Planner
                </h1>

                <p className="text-gray-500 text-sm text-center mb-6">
                    Plan your day, stay focused, and finish your tasks on time.
                </p>

                {/* INPUT BOX */}
                <div className="bg-white/5 p-4 rounded-xl space-y-3 mb-6">

                    <input
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="What do you need to do today?"
                        className="w-full bg-black/30 text-white px-4 py-2 rounded-lg outline-none"
                    />

                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-black/30 text-white px-4 py-2 rounded-lg outline-none"
                    />

                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="w-full bg-black/30 text-white px-4 py-2 rounded-lg"
                    >
                        <option>Low Priority</option>
                        <option>Medium Priority</option>
                        <option>High Priority</option>
                    </select>

                    <button
                        onClick={addTodo}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold"
                    >
                        Add Task
                    </button>
                </div>

                {/* TASK LIST */}
                <div className="space-y-3">

                    {todos.length === 0 ? (
                        <p className="text-gray-500 text-center">
                            No tasks added yet. Start planning your day ✨
                        </p>
                    ) : (
                        todos.map((t) => (
                            <div
                                key={t.id}
                                className={`p-4 rounded-xl flex justify-between items-center bg-white/5 ${t.done ? "opacity-50" : ""
                                    }`}
                            >

                                <div>
                                    <h3 className="text-white font-semibold">
                                        {t.task}
                                    </h3>

                                    <p className="text-xs text-gray-400 mt-1">
                                        ⏰ {t.time || "No time set"} • ⚡ {t.priority}
                                    </p>
                                </div>

                                <div className="flex gap-2">

                                    <button
                                        onClick={() => toggleDone(t.id)}
                                        className="text-green-400 text-xs hover:underline"
                                    >
                                        {t.done ? "Not Done" : "Done"}
                                    </button>

                                    <button
                                        onClick={() => deleteTodo(t.id)}
                                        className="text-red-400 text-xs hover:underline"
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        ))
                    )}
                </div>

            </div>
        </div>
    );
}