/* =====================================
   UTILITY FUNCTIONS
===================================== */

/* Format full date nicely */
function formatFullDate(date, time) {
    if (!date) return "No date";

    const d = new Date(date);

    return d.toDateString() + (time ? " " + time : "");
}

/* Generate unique ID */
function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

/* Toast message */
function showToast(message, type = "success") {

    const toast = document.createElement("div");

    toast.className = `toast ${type}`;
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}