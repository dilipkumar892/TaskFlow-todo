/* =====================================
   NOTIFICATION SYSTEM
===================================== */

/* Ask permission once */
if ("Notification" in window && Notification.permission !== "granted") {
    Notification.requestPermission();
}

/* =====================================
   CHECK TASK REMINDERS
===================================== */

function checkReminders() {

    const tasks = loadTasks();
    const now = new Date();

    tasks.forEach(task => {

        if (!task.dueDate || task.completed) return;

        const due = new Date(task.dueDate);

        const timeDiff = due - now;

        // 30 minutes before due
        if (timeDiff > 0 && timeDiff <= 30 * 60 * 1000) {
            showNotification(
                "⏰ Task Reminder",
                `${task.title} is due soon!`
            );
        }

        // Overdue
        if (timeDiff < 0) {
            showNotification(
                "⚠ Overdue Task",
                `${task.title} is overdue!`
            );
        }
    });
}

/* =====================================
   SHOW NOTIFICATION
===================================== */

function showNotification(title, body) {

    if (Notification.permission !== "granted") return;

    new Notification(title, {
        body: body,
        icon: "https://cdn-icons-png.flaticon.com/512/9068/9068699.png"
    });

}

/* =====================================
   AUTO CHECK EVERY MINUTE
===================================== */

setInterval(checkReminders, 60 * 1000);

/* Run once on load */
checkReminders();