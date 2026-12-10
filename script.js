let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
let list = document.getElementById("taskList");
list.innerHTML = "";

tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.textContent = task.name;

    if (task.completed) {
        li.style.textDecoration = "line-through";
    }

    li.onclick = function() {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function(event) {
        event.stopPropagation();
        tasks.splice(index, 1);
        saveTasks();
    };

    li.appendChild(deleteBtn);
    list.appendChild(li);
});

}

function addTask() {
let input = document.getElementById("taskInput");

if (input.value.trim() === "") {
    alert("Please enter a task!");
    return;
}

tasks.push({
    name: input.value.trim(),
    completed: false
});

input.value = "";
saveTasks();

}

function saveTasks() {
localStorage.setItem("tasks", JSON.stringify(tasks));
displayTasks();
}

displayTasks();