const listEl = document.getElementById("todo-list");
const emptyEl = document.getElementById("empty");
const formEl = document.getElementById("todo-form");
const titleInput = document.getElementById("title");

async function fetchTodos() {
  const res = await fetch("/api/todos");
  if (!res.ok) {
    console.error("一覧取得に失敗しました");
    return [];
  }
  return res.json();
}

function render(todos) {
  listEl.innerHTML = "";
  if (!todos.length) {
    emptyEl.style.display = "block";
    return;
  }
  emptyEl.style.display = "none";

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "todo-item";
    if (todo.done) {
      item.classList.add("done");
    }

    const title = document.createElement("span");
    title.textContent = todo.title;

    const actions = document.createElement("div");
    actions.className = "actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = todo.done ? "未完了に戻す" : "完了にする";
    toggleBtn.addEventListener("click", async () => {
      await updateTodo(todo.id, !todo.done);
      load();
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "danger";
    removeBtn.textContent = "削除";
    removeBtn.addEventListener("click", async () => {
      await deleteTodo(todo.id);
      load();
    });

    actions.append(toggleBtn, removeBtn);
    item.append(title, actions);
    listEl.appendChild(item);
  });
}

async function createTodo(title) {
  const res = await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) {
    console.error("作成に失敗しました");
  }
}

async function updateTodo(id, done) {
  const res = await fetch(`/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done }),
  });
  if (!res.ok) {
    console.error("更新に失敗しました");
  }
}

async function deleteTodo(id) {
  const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
  if (!res.ok) {
    console.error("削除に失敗しました");
  }
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  await createTodo(title);
  titleInput.value = "";
  titleInput.focus();
  load();
});

async function load() {
  const todos = await fetchTodos();
  render(todos);
}

load();
