const API_URL = "/users";

document.getElementById("user-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";

  loadUsers();
});

async function loadUsers() {
  const res = await fetch(API_URL);
  const users = await res.json();

  const list = document.getElementById("user-list");
  list.innerHTML = "";

  users.forEach((user) => {
    const row = document.createElement("tr");
    row.setAttribute("data-id", user.id);
    row.innerHTML = `
      <td class="name">${user.name}</td>
      <td class="email">${user.email}</td>
      <td class="actions">
        <button onclick="enterEditMode('${user.id}')">Edit</button>
        <button onclick="deleteUser('${user.id}')">Delete</button>
      </td>
    `;
    list.appendChild(row);
  });
}

function enterEditMode(id) {
  const row = document.querySelector(`tr[data-id="${id}"]`);
  const name = row.querySelector(".name").textContent;
  const email = row.querySelector(".email").textContent;

  row.innerHTML = `
    <td><input type="text" value="${name}" class="edit-name" /></td>
    <td><input type="email" value="${email}" class="edit-email" /></td>
    <td class="actions">
      <button onclick="saveUser('${id}')">Save</button>
      <button onclick="loadUsers()">Cancel</button>
    </td>
  `;
}

async function saveUser(id) {
  const row = document.querySelector(`tr[data-id="${id}"]`);
  const name = row.querySelector(".edit-name").value.trim();
  const email = row.querySelector(".edit-email").value.trim();

  if (!name || !email) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email }),
  });

  loadUsers();
}

async function deleteUser(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadUsers();
}

loadUsers();
