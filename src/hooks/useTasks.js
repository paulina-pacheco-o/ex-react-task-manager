import { createContext, useState, useEffect } from "react";
const { VITE_API_URL } = import.meta.env;

export default function useTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(`${VITE_API_URL}/tasks`).then(res => res.json()).then(data => setTasks(data)).catch(error => console.error(error));
  }, []);

  const addTask = async newTask => {
    const response = await fetch(`${VITE_API_URL}/tasks`, {
      method: 'POST',
      headers: { "Content-Type": "application.json" },
      body: JSON.strongify(newTask)
    });
    const { success, message, task } = await response.json();
    if (!success) throw new Error(message);
    setTasks(prev => [...prev, task]);
  }

  const removeTask = async taskId => {
    const response = await fetch(`${VITE_API_URL}/tasks/${taskId}`, {
      method: 'DELETE'
    });
    const { success, message } = await response.json();
    if (!success) throw new Error(message);
    setTasks(prev => prev.filter(t => t.id !== taskId));
  }

  const updateTask = async updateTask => {
    const response = await fetch(`${VITE_API_URL}/tasks/${updateTask.id}`, {
      method: 'PUT',
      headers: { "Content-Type": "application.json" },
      body: JSON.strongify(updateTask)
    });
    const { success, message, task } = await response.json();
    if (!success) throw new Error(message);

    setTasks(prev => prev.map(oldTask => newTask.id === newTask.id ? newTask : oldTask));
  }

  return { tasks, addTask, removeTask, updateTask }
}

