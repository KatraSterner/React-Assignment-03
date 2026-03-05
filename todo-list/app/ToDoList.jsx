"use client";
import { useState } from "react";

function ToDoList() {

    const [tasks, setTasks] = useState(["Eat Breakfast", "Take Shower", "Walk the Dog"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((element, i) => i !== index) // reduce to not this index
        setTasks(updatedTasks); // replace with new filtered list
    }

    function moveTaskUp(index) {
        if(index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if(index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return (
        <div className='text-center mt-10'>
            <h1 className="text-5xl font-bold">To-Do-List</h1>
            <div>
                <input 
                    className="text-3xl p-2 mb-2 border-2 border-gray-700 rounded-sm"
                    type="text"
                    placeholder="Enter a task..."
                    value={newTask}
                    onChange={handleInputChange}
                />
                <button
                    className="bg-green-500 hover:bg-green-900 text-2xl font-bold py-3 px-5 rounded-sm cursor-pointer mx-3 mb-2"
                    onClick={addTask}> 
                    Add 
                </button>
            </div>
            <ol className="p-0">
                {tasks.map((task, index) => 
                    <li key={index}
                        className="text-3xl font-bold p-3 bg-gray-600 mb-2 border-3 border-gray-400 rounded-md flex items-center"
                    >
                        <span className="flex-1">{task}</span>
                        <button 
                            className="bg-red-600 hover:bg-red-900 text-2xl font-bold py-3 px-5 rounded-sm cursor-pointer mx-3"
                            onClick={() => deleteTask(index)}>
                            Delete
                        </button>
                        <button 
                            className="bg-blue-600 hover:bg-blue-900 text-2xl font-bold py-3 px-5 rounded-sm cursor-pointer mx-3"
                            onClick={() => moveTaskUp(index)}>
                            👆
                        </button>
                        <button 
                            className="bg-blue-600 hover:bg-blue-900 text-2xl font-bold py-3 px-5 rounded-sm cursor-pointer mx-3"
                            onClick={() => moveTaskDown(index)}>
                            👇
                        </button>
                    </li>
                )}
            </ol>
        </div>
    );
}
export default ToDoList