# 📝 TaskFlow – Smart To-Do App

A modern, responsive, and feature-rich **To-Do List Web App** built using **HTML, CSS, and JavaScript** with **Local Storage** support. TaskFlow helps you organize your daily tasks with priorities, categories, reminders, progress tracking, and a beautiful glassmorphism interface.

---

# ✨ Features

## ✅ Core Features

* ➕ Add, edit, and delete tasks
* ✔ Mark tasks as complete or incomplete
* 🔍 Live task search
* 📅 Due date and time support
* ⭐ Priority levels (High, Medium, Low)
* 📂 Task categories (Work, Study, Personal, etc.)
* 📊 Progress tracking bar
* 💾 Local Storage support (tasks persist after refresh)

---

## 🎨 UI / UX Features

* ✨ Modern Glassmorphism design
* 🌙 Dark / Light mode toggle
* 📱 Fully responsive (Mobile, Tablet & Desktop)
* 🎭 Smooth animations and transitions
* 📌 Floating Scroll-to-Top button
* 🧠 Clean and minimal interface

---

## 🔔 Advanced Features

* ⏰ Browser notification reminders
* ⚠ Automatic overdue task detection
* 🎉 Confetti animation on task completion
* 🔊 Optional click sound feedback
* ⚡ Auto-focus on input after adding a task
* 📦 Export and import tasks using JSON backup

---

## 📈 Productivity Features

* 📊 Real-time statistics

  * Total Tasks
  * Completed Tasks
  * Pending Tasks
* 🔎 Instant filtering and searching
* 📅 Due date status indicators

  * Today
  * Upcoming
  * Overdue
* 🏷 Priority-based task highlighting

---

# 🛠 Tech Stack

| Technology       | Purpose                                       |
| ---------------- | --------------------------------------------- |
| HTML5            | Structure                                     |
| CSS3             | Styling, Glassmorphism UI & Responsive Design |
| JavaScript (ES6) | Application Logic & Interactivity             |
| LocalStorage API | Persistent Data Storage                       |
| Notification API | Browser Reminder Notifications                |

---

# 📁 Project Structure

```text
TaskFlow/
│
├── index.html
├── style.css
├── app.js
├── storage.js
├── dragdrop.js
├── notification.js
├── utils.js
└── README.md
```

---

# 🚀 Getting Started

## 1. Clone or Download

```bash
git clone https://github.com/dilipkumar892/TaskFlow-todo.git
```

or download the ZIP file and extract it.

---

## 2. Open the Project

Simply open **index.html** in any modern web browser.

No installation, backend, or additional dependencies are required.

---

# 💾 Data Storage

TaskFlow uses the browser's **Local Storage API** to save your tasks.

This means:

* ✔ Tasks remain available after refreshing the page.
* ✔ No internet connection is required.
* ✔ No database or backend setup is needed.

Example:

```javascript
localStorage.setItem("tasks", JSON.stringify(tasks));
```

---

# 📦 Backup & Restore

TaskFlow supports JSON export and import.

### Export

* Download all tasks as a `.json` file.

### Import

* Restore previously exported tasks instantly.

---

# 🔔 Notifications

Enable browser notifications to receive reminders before your task deadlines.

> **Note:** Notification support depends on your browser and permission settings.

---

# 📱 Responsive Design

TaskFlow is optimized for:

* 📱 Mobile
* 💻 Laptop
* 🖥 Desktop
* 📟 Tablet

---

# 🌟 Highlights

* Modern Glassmorphism UI
* Dark & Light Theme
* Real-Time Statistics
* Local Storage Support
* Due Date Tracking
* Browser Notifications
* Priority Management
* Category Organization
* JSON Backup & Restore
* Responsive Design
* Smooth Animations
* Confetti Celebration

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

Feel free to use, modify, and distribute it for personal or commercial projects.

---

# 👨‍💻 Author

**TaskFlow – Smart To-Do App**

Built with ❤️ using HTML, CSS, and JavaScript.

---

## ⭐ Support

If you like this project, consider giving it a **⭐ Star** on GitHub.

It helps others discover the project and motivates future improvements.
