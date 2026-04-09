function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    // Prevent empty task
    if (taskText === "") {
        alert("Task cannot be empty!");
        return;
    }

    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.onclick = function () {
        li.classList.toggle("completed");
    };

    // Task Text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Buttons container
    const btnDiv = document.createElement("div");
    btnDiv.className = "task-buttons";

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = function () {
        const newTask = prompt("Edit your task:", span.textContent);
        if (newTask !== null && newTask.trim() !== "") {
            span.textContent = newTask;
        }
    };

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = function () {
        li.remove();
    };

    // Append buttons
    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);

    // Append all elements
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btnDiv);

    document.getElementById("taskList").appendChild(li);

    // Clear input
    input.value = "";
}