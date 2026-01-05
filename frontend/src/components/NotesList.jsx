export default function NotesList({ notes, onArchive, onDelete }) {
  return (
    <ul>
      {notes.map(note => (
        <li key={note.id}>
          <strong>{note.title}</strong> — {note.content}
          <button onClick={() => onArchive(note.id)}>Archive</button>
          <button onClick={() => onDelete(note.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
