import { useEffect, useState } from "react";
import { getActiveNotes, archiveNote, deleteNote } from "../api/notesApi";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);

  async function loadNotes() {
    const data = await getActiveNotes();
    setNotes(data);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div>
      <h1>Notes</h1>
      <NoteForm onCreated={loadNotes} />
      <NotesList
        notes={notes}
        onArchive={async id => {
          await archiveNote(id);
          loadNotes();
        }}
        onDelete={async id => {
          await deleteNote(id);
          loadNotes();
        }}
      />
    </div>
  );
}
