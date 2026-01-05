import { useEffect, useState } from "react";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";
// import CategoryManager from "../components/CategoryManager";
import {
  getActiveNotes,
  archiveNote,
  deleteNote,
  getNotesByCategory,
} from "../api/notesApi";
import { getCategories } from "../api/categoriesApi";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);

  async function loadNotes() {
    const data = await getActiveNotes();
    setNotes(data);
  }

  async function loadCategories() {
    const data = await getCategories();
    setCategories(data);
  }

  async function handleArchive(id) {
    await archiveNote(id);
    loadNotes();
  }

  async function handleDelete(id) {
    await deleteNote(id);
    loadNotes();
  }

  async function filterByCategory(categoryId) {
    const data = await getNotesByCategory(categoryId);
    setNotes(data);
  }

  useEffect(() => {
    loadNotes();
    loadCategories();
  }, []);

  return (
    <div>
      <h1>Notas</h1>

      {/* <CategoryManager categories={categories} onChange={loadCategories} /> */}

      <NoteForm categories={categories} onCreated={loadNotes} />

      <div style={{ margin: "15px 0" }}>
        <strong>Filtrar:</strong>
        <button onClick={loadNotes}>Todas</button>
        {categories.map((cat) => (
          <button key={cat.id} onClick={() => filterByCategory(cat.id)}>
            {cat.name}
          </button>
        ))}
      </div>

      <NotesList
        notes={notes}
        onArchive={handleArchive}
        onDelete={handleDelete}
      />
    </div>
  );
}
