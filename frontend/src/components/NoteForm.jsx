import { useState } from "react";
import { createNote } from "../api/notesApi";

export default function NoteForm({ categories, onCreated }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryIds, setCategoryIds] = useState([]);

  function toggleCategory(id) {
    setCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await createNote({
      title,
      content,
      categories: categoryIds.map((id) => ({ id })),
    });

    setTitle("");
    setContent("");
    setCategoryIds([]);
    onCreated();
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Nueva nota</h3>

      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Contenido"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />

      <div>
        <strong>Categorías</strong>
        {categories.map((cat) => (
          <label key={cat.id} style={{ display: "block" }}>
            <input
              type="checkbox"
              checked={categoryIds.includes(cat.id)}
              onChange={() => toggleCategory(cat.id)}
            />
            {cat.name}
          </label>
        ))}
      </div>

      <button type="submit">Crear nota</button>
    </form>
  );
}
