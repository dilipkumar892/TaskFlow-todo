/* =====================================
   DRAG & DROP SYSTEM
===================================== */

let draggedItem = null;

/* =====================================
   ENABLE DRAG
===================================== */

function enableDrag() {

    const cards = document.querySelectorAll(".taskCard");

    cards.forEach(card => {

        card.setAttribute("draggable", true);

        card.addEventListener("dragstart", () => {
            draggedItem = card;
            card.classList.add("dragging");
        });

        card.addEventListener("dragend", () => {
            draggedItem = null;
            card.classList.remove("dragging");
            saveNewOrder();
        });

        card.addEventListener("dragover", e => {
            e.preventDefault();
            card.classList.add("drag-over");
        });

        card.addEventListener("dragleave", () => {
            card.classList.remove("drag-over");
        });

        card.addEventListener("drop", () => {

            card.classList.remove("drag-over");

            if (draggedItem !== card) {
                taskList.insertBefore(draggedItem, card);
            }

        });

    });
}

/* =====================================
   SAVE NEW ORDER
===================================== */

function saveNewOrder() {

    const newOrder = [];

    document.querySelectorAll(".taskCard").forEach(card => {

        const title = card.querySelector(".taskTitle").innerText;

        const task = tasks.find(t => t.title === title);

        if (task) newOrder.push(task);

    });

    tasks = newOrder;
    saveTasks(tasks);
}

/* =====================================
   AUTO INIT AFTER RENDER
===================================== */

const originalRender = renderTasks;

renderTasks = function(data) {
    originalRender(data);
    enableDrag();
};