const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Load saved tasks
let tasks = JSON.parse(
    localStorage.getItem("studentTasks")
) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem(
        "studentTasks",
        JSON.stringify(tasks)
    );
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent = task.name;

        if (task.completed) {
            span.classList.add("completed");
        }

        const completeButton = document.createElement("button");

        completeButton.textContent =
            task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", () => {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();

        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        });

        li.appendChild(span);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    totalTasks.textContent = `Total: ${tasks.length}`;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    completedTasks.textContent = `Completed: ${completed}`;
}

// Add new task
taskForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

    displayTasks();

});

// Initial display
displayTasks();