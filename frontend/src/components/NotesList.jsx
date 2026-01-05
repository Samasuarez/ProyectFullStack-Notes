export default function NotesList({ notes, onArchive, onDelete }) {
  return (
    <ul>
      {notes.map(note => (
        <li key={note.id}>
          <strong>{note.title}</strong>
          <p>{note.content}</p>

          <div>
            Categorías:{" "}
            {note.categories.length > 0
              ? note.categories.map(c => c.name).join(", ")
              : "—"}
          </div>

          <button onClick={() => onArchive(note.id)}>Archivar</button>
          <button onClick={() => onDelete(note.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
  );
}



