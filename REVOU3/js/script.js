const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const deleteBtn = document.getElementById("delete-btn");
const sortNewest = document.getElementById("sort-newest");
const sortOldest = document.getElementById("sort-oldest");
const todoList = document.getElementById("todo-list");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("search-input");
const countActive = document.getElementById("count-active");
const countDone = document.getElementById("count-done");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render semua todo
function renderTodos(list) {
  todoList.innerHTML = "";
  list.forEach((todo, index) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    setTimeout(() => li.classList.add("show"), 50);

    const span = document.createElement("span");
    span.classList.add("todo-text");
    if (todo.done) span.classList.add("done");
    span.textContent = `${todo.text} - ${todo.date}`;

    const btnContainer = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("action-btn", "edit-btn");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.classList.add("action-btn", "done-btn");

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.classList.add("action-btn", "delete-btn");

    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(doneBtn);
    btnContainer.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(btnContainer);
    todoList.appendChild(li);

    // Event: Edit
    editBtn.addEventListener("click", () => {
      todoInput.value = todo.text;
      dateInput.value = todo.date;
      todos.splice(index, 1);
      saveTodos();
    });

    // Event: Done
    doneBtn.addEventListener("click", () => {
      todo.done = !todo.done;
      saveTodos();
    });

    // Event: Delete
    delBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
    });
  });

  updateCounter();
  updateEmptyMessage();
  updateProgressBar();
}

// Update counter
function updateCounter() {
  const activeCount = todos.filter(t => !t.done).length;
  const doneCount = todos.filter(t => t.done).length;
  countActive.textContent = `Active: ${activeCount}`;
  countDone.textContent = `Done: ${doneCount}`;
}

// Update progress bar
function updateProgressBar() {
  const total = todos.length;
  const done = todos.filter(t => t.done).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const bar = document.getElementById('progress-bar');
  const text = document.getElementById('progress-text');
  if (bar && text) {
    bar.style.width = percent + '%';
    text.textContent = percent + '%';
  }
}

// Simpan ke localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos(todos);
}

// Add Todo
addBtn.addEventListener("click", () => {
  if (todoInput.value.trim() === "" || dateInput.value === "") {
    warning.textContent = "⚠ Please fill out both fields!";
    return;
  }
  warning.textContent = "";

  const newTodo = { text: todoInput.value, date: dateInput.value, done: false };
  todos.push(newTodo);
  saveTodos();

  todoInput.value = "";
  dateInput.value = "";
});

// Delete All
deleteBtn.addEventListener("click", () => {
  todos = [];
  saveTodos();
});

// Sort Terbaru
sortNewest.addEventListener("click", () => {
  todos.sort((a, b) => new Date(b.date) - new Date(a.date));
  saveTodos();
});

// Sort Terlama
sortOldest.addEventListener("click", () => {
  todos.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveTodos();
});

// Search
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = todos.filter(todo =>
    todo.text.toLowerCase().includes(keyword)
  );
  renderTodos(filtered);
});

// Background Music
document.addEventListener('DOMContentLoaded', function() {
  const musicBtn = document.getElementById('music-btn');
  const bgMusic = document.getElementById('bg-music');

  if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', function() {
      if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.classList.add('playing');
      } else {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
      }
    });
  }
});
// Pesan kosong
function updateEmptyMessage() {
  const todoList = document.getElementById('todo-list');
  const emptyMsg = document.getElementById('empty-message');
  if (todoList && emptyMsg) {
    if (todoList.children.length === 0) {
      emptyMsg.style.display = 'block';
    } else {
      emptyMsg.style.display = 'none';
    }
  }
}

const appWindow = document.querySelector('.app-window');
const appHeader = document.querySelector('.app-header');
let isDragging = false, offsetX = 0, offsetY = 0;

appHeader.addEventListener('mousedown', function(e) {
  isDragging = true;
  offsetX = e.clientX - appWindow.offsetLeft;
  offsetY = e.clientY - appWindow.offsetTop;
  document.body.style.userSelect = 'none';
});
// Drag & Move .app-window
document.addEventListener('mousemove', function(e) {
  if (isDragging) {
    appWindow.style.left = (e.clientX - offsetX) + 'px';
    appWindow.style.top = (e.clientY - offsetY) + 'px';
  }
});

document.addEventListener('mouseup', function() {
  isDragging = false;
  document.body.style.userSelect = '';
});
// First load
renderTodos(todos);