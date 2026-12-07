
const API_URL = "http://127.0.0.1:5000/api/tasks";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-title");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const message = document.getElementById("message");

// Display a message when an error occurs
function showMessage(text) {
    message.textContent = text;
}

// Load tasks from the backend
async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const tasks = await response.json();
        renderTasks(tasks);
        showMessage("");
    } catch (error) {
        showMessage("Cannot connect to the backend. Please check the server.");
    }
}

// Display tasks on the webpage
function renderTasks(tasks) {
    taskList.replaceChildren();

    taskCount.textContent =
        `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

    tasks.forEach(task => {
        const item = document.createElement("li");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const title = document.createElement("span");
        title.className = "task-title";
        title.textContent = task.title;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");
        completeButton.className = "complete-button";
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.addEventListener("click", () => updateTask(task.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        actions.append(completeButton, deleteButton);
        item.append(title, actions);
        taskList.appendChild(item);
    });
}

// Add a new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        showMessage("Please enter a task name.");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        taskInput.value = "";
        showMessage("");
        await loadTasks();
    } catch (error) {
        showMessage("Failed to add task. Please try again.");
    }
});

// Update task completion status
async function updateTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: "PUT"
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        await loadTasks();
    } catch (error) {
        showMessage("Failed to update task.");
    }
}

// Delete a task
async function deleteTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        await loadTasks();
    } catch (error) {
        showMessage("Failed to delete task.");
    }
}

// Load tasks when the page opens
loadTasks();
