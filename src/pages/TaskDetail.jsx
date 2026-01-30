import { useParams, useNavigate } from "react-router-dom"
import { useContext, useState } from "react"
import { GlobalContext } from "../context/GlobalContext"
import Modal from "../components/Modal";
import EdiTaskModal from "../components/EdiTaskModal";


export default function TaskDetail() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, removeTask, updateTask } = useContext(GlobalContext);


  const task = tasks.find(t => t.id === parseInt(id));

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  if (!task) {
    return (
      <h2>Task non trovata</h2>
    )
  }

  const handleDelete = async () => {
    try {
      await removeTask(task.id);
      alert("Task eliminata con successo!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }

  const handleUpdate = async updateTask => {
    try {
      await updateTask(updateTask);
      setShowDeleteModal(false);
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }


  return (
    <div>
      <h1>Dettaglio Task</h1>
      <p><strong>Nome:</strong>{task.title}</p>
      <p><strong>Descrizione:</strong>{task.description}</p>
      <p><strong>Stato:</strong>{task.status}</p>
      <p><strong>Data di creazione:</strong>{new Date(task.createdAt).toLocaleDateString()}</p>
      <button onClick={() => setShowDeleteModal(true)}>Elimina task</button>

      <button onClick={() => setShowEditModal(true)}>Modifica task</button>

      <Modal title="Conferma eliminazione"
        content={<p>Sei sicuro di voler eliminare questa task?</p>}
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        confirmText="Elimina" />

      <EdiTaskModal
        task={task}
        show={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSave={handleUpdate} />
    </div>
  )
}