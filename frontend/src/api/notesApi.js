const BASE_URL = "http://localhost:8080/api/notes";

export async function getActiveNotes() {
  const res = await fetch(`${BASE_URL}/active`);
  return res.json();
}

export async function createNote(note) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  });
  return res.json();
}

export async function archiveNote(id) {
  await fetch(`${BASE_URL}/${id}/archive`, { method: "PATCH" });
}

export async function deleteNote(id) {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
}
export async function addCategoryToNote(noteId, categoryId) {
  await fetch(
    `http://localhost:8080/api/notes/${noteId}/categories/${categoryId}`,
    { method: "POST" }
  );
}

export async function getNotesByCategory(categoryId) {
  const res = await fetch(
    `http://localhost:8080/api/notes/by-category/${categoryId}`
  );
  return res.json();
}
