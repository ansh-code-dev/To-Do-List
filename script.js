
const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const darkToggle = document.getElementById("darkToggle");

let tasks = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const priority = document.getElementById("priority").value;
  const dueDate = document.getElementById("dueDate").value;
  const dueTime = document.getElementById("dueTime").value;
  const dropdownTag = document.getElementById("tagDropdown").value.trim();
  const customTag = document.getElementById("customTag").value.trim();

  const tag = customTag || dropdownTag;

  if (!title || !priority || !dueDate) return;

  const task = {
    id: Date.now(),
    title,
    priority,
    dueDate,
    dueTime,
    addedOn: new Date().toLocaleDateString(),
    completed: false,
    tag
  };

  tasks.push(task);
  form.reset();
  renderTasks();
});

function renderTasks(filteredTasks = tasks) {
  taskList.innerHTML = "";

  filteredTasks.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task" + (task.completed ? " completed" : "");

    taskDiv.innerHTML = `
      <div class="task-header">
        <input type="checkbox" class="complete-checkbox" ${task.completed ? "checked" : ""}>
        <div class="task-title">${task.title}</div>
        <span class="priority ${task.priority}">${task.priority}</span>
      </div>
      <div class="task-info">📅 Due: ${task.dueDate}${task.dueTime ? ' ⏰ ' + task.dueTime : ''}</div>
      <div class="task-info">🗓️ Added On: ${task.addedOn}</div>
      ${task.tag ? `<div class="task-info">🏷️ Tag: ${task.tag}</div>` : ""}
      <div class="task-actions">
        <button class="edit-btn">✏️ Edit</button>
        <button class="delete-btn">🗑️ Delete</button>
      </div>
    `;

    const checkbox = taskDiv.querySelector(".complete-checkbox");
    const editBtn = taskDiv.querySelector(".edit-btn");
    const deleteBtn = taskDiv.querySelector(".delete-btn");

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      renderTasks();
    });

    editBtn.addEventListener("click", () => {
      document.getElementById("title").value = task.title;
      document.getElementById("priority").value = task.priority;
      document.getElementById("dueDate").value = task.dueDate;
      document.getElementById("dueTime").value = task.dueTime;
      document.getElementById("tagDropdown").value = "";
      document.getElementById("customTag").value = task.tag || "";
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    });

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    });

    taskList.appendChild(taskDiv);
  });
}

// 🔍 Filter
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  const filtered = tasks.filter(task =>
    task.title.toLowerCase().includes(query) ||
    task.priority.toLowerCase().includes(query) ||
    (task.tag && task.tag.toLowerCase().includes(query)) ||
    task.dueDate.includes(query)
  );

  renderTasks(filtered);
});

// 🌙 Dark Mode
darkToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", darkToggle.checked);
});
