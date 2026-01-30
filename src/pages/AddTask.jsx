import { useState, useRef, useMemo, useContext } from 'react';
import { GlobalContext } from '../context/GlobalContext';

const symbols = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/`~";

export default function AddTask() {

  const [AddTask] = useContext(GlobalContext);

  const [taskTitle, setTaskTitle] = useState("");
  const desriptionRef = useRef();
  const statusRef = useRef();

  const taskTitleError = useMemo(() => {
    if (!taskTitle.trim())
      return "Il nome della task non può essere vuoto.";
    if ([...taskTitle].some(char => symbols.includes(char)))
      return "Il nome della task non può contenere simboli."
    return "";

  }, [taskTitle])

  const handleSubmit = async event => {
    event.preventDefault();
    if (taskTitleError)
      return;

    const newTask = {
      title: taskTitle.trim(),
      descripton: desriptionRef.current.value,
      status: statusRef.current.value
    }

    try {
      await AddTask(newTask);
      alert("Tsk creata con successo.");
      setTaskTitle("");
      desriptionRef.current.value = "";
      statusRef.current.value = "";
    } catch (error) {
      alert(error.message);
    }

  }


  return (
    <div>
      <h1>Aggiungi una task</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Nome Task:
          <input type='text'
            value={taskTitle}
            onChange={e => setTaskTitle(e.target.value)} />
        </label>
        {taskTitleError &&
          <p style={{ color: 'red' }}>{taskTitleError}</p>
        }
        <label>
          Descrizione:
          <textarea ref={desriptionRef} />
        </label>
        <label>
          Stato:
          <select ref={statusRef} defaultValue="To Do">
            {["To Do", "Doing", "Done"].map((value, index) => (
              <option key={i} value={value}>{value}</option>
            ))}
          </select>
        </label>
        <button type='submit' disabled={taskTitleError}>Aggiungi Task</button>
      </form>
    </div>
  )
}