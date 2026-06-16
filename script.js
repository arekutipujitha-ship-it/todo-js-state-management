// =========================
// SELECT ELEMENTS
// =========================

const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const filterButtons =
document.querySelectorAll(".filter-btn");

// =========================
// TASK ARRAY
// =========================

let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];

// =========================
// SAVE TASKS
// =========================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

// =========================
// RENDER TASKS
// =========================

function renderTasks(filter = "all"){

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(filter === "active"){
            return !task.completed;
        }

        if(filter === "completed"){
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.className =
        task.completed ? "task completed" : "task";

        li.innerHTML = `

            <input type="checkbox"
            class="task-check"
            ${task.completed ? "checked" : ""}>

            <span class="task-text">
                ${task.text}
            </span>

            <div class="actions">

                <button class="edit-btn">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="delete-btn">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>
        `;

        // =========================
        // COMPLETE TASK
        // =========================

        const checkbox =
        li.querySelector(".task-check");

        checkbox.addEventListener("change", () => {

            task.completed =
            checkbox.checked;

            saveTasks();

            renderTasks(filter);
        });

        // =========================
        // DELETE TASK
        // =========================

        const deleteBtn =
        li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();

            renderTasks(filter);
        });

        // =========================
        // EDIT TASK
        // =========================

        const editBtn =
        li.querySelector(".edit-btn");

        editBtn.addEventListener("click", () => {

            const updatedTask =
            prompt(
                "Edit your task:",
                task.text
            );

            if(updatedTask !== null &&
                updatedTask.trim() !== ""){

                task.text = updatedTask;

                saveTasks();

                renderTasks(filter);
            }
        });

        taskList.appendChild(li);
    });
}

// =========================
// ADD TASK
// =========================

function addTask(){

    const taskText =
    taskInput.value.trim();

    if(taskText === ""){

        alert("Please enter a task");

        return;
    }

    tasks.push({

        text: taskText,

        completed: false
    });

    saveTasks();

    renderTasks();

    taskInput.value = "";
}

// =========================
// ADD BUTTON EVENT
// =========================

addBtn.addEventListener("click", addTask);

// ENTER KEY EVENT

taskInput.addEventListener("keypress", e => {

    if(e.key === "Enter"){

        addTask();
    }
});

// =========================
// FILTER EVENTS
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document
        .querySelector(".filter-btn.active")
        .classList.remove("active");

        button.classList.add("active");

        const filter =
        button.dataset.filter;

        renderTasks(filter);
    });
});

// =========================
// INITIAL RENDER
// =========================

renderTasks();