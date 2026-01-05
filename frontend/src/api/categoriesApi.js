const BASE_URL = "http://localhost:8080/api/categories";

export async function getCategories() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function createCategory(name) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  return res.json();
}

export async function deleteCategory(id) {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
}

