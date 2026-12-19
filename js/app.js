
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");
const deadlineInput = document.getElementById("deadlineInput");

const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterInput = document.getElementById("filterInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

let tasks = (JSON.parse(
    localStorage.getItem("studentTasks")
) || []).map(task => ({
    ...task,
    category: task.category || "Personal",
    priority: task.priority || "Medium",
    deadline: task.deadline || "Not set",
    completed: task.completed || false
}));

function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const filter = filterInput.value;

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.name.toLowerCase().includes(searchText);

        const matchesFilter =
            filter === "All" ||
            (filter === "Completed" && task.completed) ||
            (filter === "Pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {
        const index = tasks.indexOf(task);

        const li = document.createElement("li");

        const details = document.createElement("div");
        details.className = "task-details";

        const name = document.createElement("strong");
        name.textContent = task.name;

        if (task.completed) {
            name.classList.add("completed");
        }

        const info = document.createElement("small");
        info.textContent =
            `${task.category} | ${task.priority} Priority | Due: ${task.deadline}`;

        details.appendChild(name);
        details.appendChild(info);

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(details);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    totalTasks.textContent = `Total: ${tasks.length}`;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.textContent = `Completed: ${completed}`;
}

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = taskInput.value.trim();

    if (!name || !deadlineInput.value) {
        return;
    }

    tasks.push({
        name,
        category: categoryInput.value,
        priority: priorityInput.value,
        deadline: deadlineInput.value,
        completed: false
    });

    saveTasks();

    taskForm.reset();
    displayTasks();
});

searchInput.addEventListener("input", displayTasks);
filterInput.addEventListener("change", displayTasks);

displayTasks();
