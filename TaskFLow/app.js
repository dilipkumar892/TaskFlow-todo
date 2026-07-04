/* =====================================
   STORAGE.JS
   Local Storage Manager
===================================== */

const STORAGE_KEY = "taskflow_tasks";
const THEME_KEY = "taskflow_theme";
const CATEGORY_KEY = "taskflow_categories";

/* =====================================
   DEFAULT CATEGORIES
===================================== */

const defaultCategories = [
    "Work",
    "Study",
    "Personal",
    "Shopping",
    "Fitness"
];

/* =====================================
   LOAD TASKS
===================================== */

function loadTasks() {

    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) return [];

    try {
        return JSON.parse(data);
    } catch (e) {
        console.error("Invalid Local Storage Data");
        return [];
    }

}

/* =====================================
   SAVE TASKS
===================================== */

function saveTasks(tasks) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );

}

/* =====================================
   ADD TASK
===================================== */

function addTask(task) {

    const tasks = loadTasks();

    tasks.push(task);

    saveTasks(tasks);

}

/* =====================================
   UPDATE TASK
===================================== */

function updateTask(id, updatedTask) {

    let tasks = loadTasks();

    tasks = tasks.map(task => {

        if(task.id === id){

            return updatedTask;

        }

        return task;

    });

    saveTasks(tasks);

}

/* =====================================
   DELETE TASK
===================================== */

function deleteTask(id){

    let tasks = loadTasks();

    tasks = tasks.filter(task=>task.id!==id);

    saveTasks(tasks);

}

/* =====================================
   TOGGLE COMPLETE
===================================== */

function toggleTask(id){

    let tasks = loadTasks();

    tasks = tasks.map(task=>{

        if(task.id===id){

            task.completed=!task.completed;

        }

        return task;

    });

    saveTasks(tasks);

}

/* =====================================
   SEARCH TASKS
===================================== */

function searchTasks(keyword){

    const tasks=loadTasks();

    keyword=keyword.toLowerCase();

    return tasks.filter(task=>

        task.title.toLowerCase().includes(keyword) ||

        task.description.toLowerCase().includes(keyword)

    );

}

/* =====================================
   FILTER CATEGORY
===================================== */

function filterCategory(category){

    const tasks=loadTasks();

    if(category==="All") return tasks;

    return tasks.filter(task=>task.category===category);

}

/* =====================================
   FILTER PRIORITY
===================================== */

function filterPriority(priority){

    const tasks=loadTasks();

    if(priority==="All") return tasks;

    return tasks.filter(task=>task.priority===priority);

}

/* =====================================
   SORT BY DATE
===================================== */

function sortByDate(){

    const tasks=loadTasks();

    tasks.sort((a,b)=>{

        return new Date(a.dueDate)-new Date(b.dueDate);

    });

    saveTasks(tasks);

}

/* =====================================
   SAVE THEME
===================================== */

function saveTheme(theme){

    localStorage.setItem(

        THEME_KEY,

        theme

    );

}

/* =====================================
   LOAD THEME
===================================== */

function loadTheme(){

    return localStorage.getItem(THEME_KEY)||"light";

}

/* =====================================
   SAVE CATEGORIES
===================================== */

function saveCategories(categories){

    localStorage.setItem(

        CATEGORY_KEY,

        JSON.stringify(categories)

    );

}

/* =====================================
   LOAD CATEGORIES
===================================== */

function loadCategories(){

    const data=localStorage.getItem(CATEGORY_KEY);

    if(!data){

        saveCategories(defaultCategories);

        return defaultCategories;

    }

    return JSON.parse(data);

}

/* =====================================
   ADD CATEGORY
===================================== */

function addCategory(name){

    let categories=loadCategories();

    if(categories.includes(name)) return;

    categories.push(name);

    saveCategories(categories);

}

/* =====================================
   DELETE CATEGORY
===================================== */

function deleteCategory(name){

    let categories=loadCategories();

    categories=categories.filter(cat=>cat!==name);

    saveCategories(categories);

}

/* =====================================
   CLEAR ALL TASKS
===================================== */

function clearAllTasks(){

    localStorage.removeItem(STORAGE_KEY);

}

/* =====================================
   EXPORT TASKS
===================================== */

function exportTasks(){

    const tasks=loadTasks();

    const data=JSON.stringify(tasks,null,2);

    const blob=new Blob([data],{

        type:"application/json"

    });

    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");

    a.href=url;

    a.download="tasks.json";

    a.click();

}

/* =====================================
   IMPORT TASKS
===================================== */

function importTasks(file){

    const reader=new FileReader();

    reader.onload=function(e){

        const tasks=JSON.parse(e.target.result);

        saveTasks(tasks);

        location.reload();

    }

    reader.readAsText(file);

}

/* =====================================
   TASKFLOW APP - MAIN LOGIC
===================================== */

let tasks = loadTasks();

/* =====================================
   ELEMENTS
===================================== */

const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");

const titleInput = document.getElementById("taskTitle");
const descInput = document.getElementById("taskDescription");

const priorityInput = document.getElementById("priority");
const categoryInput = document.getElementById("category");

const dueDateInput = document.getElementById("dueDate");
const dueTimeInput = document.getElementById("dueTime");

const searchInput = document.getElementById("searchInput");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const totalTasksEl = document.getElementById("totalTasks");
const completedTasksEl = document.getElementById("completedTasks");
const pendingTasksEl = document.getElementById("pendingTasks");

const themeBtn = document.getElementById("themeBtn");

/* =====================================
   INIT
===================================== */

init();

function init() {
    renderTasks();
    updateStats();
    updateProgress();
    loadThemeToUI();
}

/* =====================================
   ADD TASK
===================================== */

addTaskBtn.addEventListener("click", () => {

    if (titleInput.value.trim() === "") return;

    const newTask = {
        id: Date.now(),
        title: titleInput.value,
        description: descInput.value,
        priority: priorityInput.value,
        category: categoryInput.value,
        dueDate: dueDateInput.value,
        dueTime: dueTimeInput.value,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasks(tasks);

    clearInputs();
    renderTasks();
    updateStats();
    updateProgress();
});

/* =====================================
   CLEAR INPUTS
===================================== */

function clearInputs() {
    titleInput.value = "";
    descInput.value = "";
    dueDateInput.value = "";
    dueTimeInput.value = "";
}

/* =====================================
   RENDER TASKS
===================================== */

function renderTasks(filterList = tasks) {

    taskList.innerHTML = "";

    if (filterList.length === 0) {
        taskList.innerHTML = `
            <div class="emptyState">
                <i class="fa-solid fa-clipboard-list"></i>
                <h2>No Tasks Found</h2>
                <p>Add a new task to get started</p>
            </div>
        `;
        return;
    }

    filterList.forEach(task => {

        const taskEl = document.createElement("div");
        taskEl.classList.add("taskCard");

        if (task.completed) {
            taskEl.classList.add("completed");
        }

        taskEl.innerHTML = `
            <div class="taskHeader">
                <div class="taskTitle">${task.title}</div>

                <div class="taskMenu">
                    <button class="completeBtn" onclick="toggleComplete(${task.id})">✔</button>
                    <button class="editBtn" onclick="editTask(${task.id})">✏</button>
                    <button class="deleteBtn" onclick="removeTask(${task.id})">🗑</button>
                </div>
            </div>

            <div class="taskDescription">
                ${task.description || ""}
            </div>

            <div class="badges">
                <span class="badge priority-${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

                <span class="badge category">
                    ${task.category}
                </span>
            </div>

            <div class="taskFooter">
                <span class="dueDate ${getDueStatus(task)}">
                    ${formatDate(task.dueDate, task.dueTime)}
                </span>
            </div>
        `;

        taskList.appendChild(taskEl);
    });
}

/* =====================================
   DELETE TASK
===================================== */

function removeTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
    renderTasks();
    updateStats();
    updateProgress();
}

/* =====================================
   TOGGLE COMPLETE
===================================== */

function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks(tasks);
    renderTasks();
    updateStats();
    updateProgress();
}

/* =====================================
   EDIT TASK
===================================== */

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    titleInput.value = task.title;
    descInput.value = task.description;
    priorityInput.value = task.priority;
    categoryInput.value = task.category;
    dueDateInput.value = task.dueDate;
    dueTimeInput.value = task.dueTime;

    removeTask(id);
}

/* =====================================
   SEARCH
===================================== */

searchInput.addEventListener("input", (e) => {
    const keyword = e.target.value.toLowerCase();

    const filtered = tasks.filter(task =>
        task.title.toLowerCase().includes(keyword) ||
        task.description.toLowerCase().includes(keyword)
    );

    renderTasks(filtered);
});

/* =====================================
   STATS
===================================== */

function updateStats() {
    totalTasksEl.textContent = tasks.length;
    completedTasksEl.textContent = tasks.filter(t => t.completed).length;
    pendingTasksEl.textContent = tasks.filter(t => !t.completed).length;
}

/* =====================================
   PROGRESS
===================================== */

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;

    const percent = total === 0 ? 0 : (completed / total) * 100;

    progressFill.style.width = percent + "%";
    progressText.textContent = `${completed} / ${total} Completed`;
}

/* =====================================
   DUE DATE FORMAT
===================================== */

function formatDate(date, time) {
    if (!date) return "No due date";

    return `${date} ${time || ""}`;
}

/* =====================================
   DUE STATUS
===================================== */

function getDueStatus(task) {
    if (!task.dueDate) return "";

    const now = new Date();
    const due = new Date(task.dueDate);

    if (task.completed) return "";

    if (due < now) return "overdue";

    const today = new Date();
    if (due.toDateString() === today.toDateString()) return "today";

    return "future";
}

/* =====================================
   THEME
===================================== */

function loadThemeToUI() {
    const theme = loadTheme();

    if (theme === "dark") {
        document.body.classList.add("dark");
    }
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    saveTheme(theme);
});