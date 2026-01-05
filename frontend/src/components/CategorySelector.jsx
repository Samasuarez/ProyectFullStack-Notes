import { useEffect, useState } from "react";
import { getCategories, createCategory } from "../api/categoriesApi";
import { addCategoryToNote } from "../api/notesApi";

export default function CategorySelector({ noteId, onChange }) {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  async function loadCategories() {
    const data = await getCategories();
    setCategories(data);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function handleCreateCategory() {
    if (!newCategory.trim()) return;
    await createCategory(newCategory);
    setNewCategory("");
    loadCategories();
  }

  async function handleAdd(categoryId) {
    await addCategoryToNote(noteId, categoryId);
    onChange();
  }

  return (
    <div>
      {/* Crear categoría */}
      {/* <input
        placeholder="Nueva categoría"
        value={newCategory}
        onChange={e => setNewCategory(e.target.value)}
      /> */}
      <button onClick={handleCreateCategory}>+</button>

      {/* Asignar a nota */}
      <div>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => handleAdd(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
