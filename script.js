const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// CRUD- Create, Read, Update, Delete
// Create - Create a new task
addBtn.addEventListener("click", function () {
  const newTask = input.value.trim();
  if (newTask === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = newTask;
  // li.appendChild = span;
  li.appendChild(span);

  list.appendChild(li);

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  editBtn.addEventListener("click", function () {
    console.log(span.innerText);
    let newValue = span.innerText;

    const updatedTask = prompt("Enter updated task", newValue);
    if (updatedTask !== null && updatedTask.trim() !== "") {
      span.textContent = updatedTask.trim();
    }
  });
  li.appendChild(editBtn);

  // Delete button for each task
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  li.appendChild(deleteBtn);
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  input.value = "";
});

// Read - display tasks (already done by default)

// Edit - update a task
