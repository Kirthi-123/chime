import React, { useState, useEffect } from "react";
import "./TaskAutomation.css";

function TaskAutomation() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskTime, setTaskTime] = useState("");
  const [enableReminder, setEnableReminder] = useState(false);
  const [taskCategory, setTaskCategory] = useState("personal");
  const [taskPriority, setTaskPriority] = useState("medium");
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [notification, setNotification] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  const categories = ["personal", "work", "health", "finance", "other"];
  const priorities = ["low", "medium", "high", "urgent"];
  const filterOptions = ["all", "pending", "completed", "today", "upcoming"];

  const addTask = () => {
    if (taskTitle.trim() && taskDate && taskTime) {
      const newTask = {
        id: Date.now(),
        title: taskTitle,
        description: taskDescription,
        date: taskDate,
        time: taskTime,
        reminder: enableReminder,
        category: taskCategory,
        priority: taskPriority,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      if (editingTask) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task.id === editingTask.id ? { ...newTask, id: task.id } : task
          )
        );
        setEditingTask(null);
        showNotification("Task updated successfully!");
      } else {
        setTasks((prevTasks) => [...prevTasks, newTask]);
        showNotification("New task added!");
      }

      // Reset form
      setTaskTitle("");
      setTaskDescription("");
      setTaskDate("");
      setTaskTime("");
      setEnableReminder(false);
      setTaskCategory("personal");
      setTaskPriority("medium");
    } else {
      showNotification("Please fill out all required fields.", "error");
    }
  };

  const editTask = (task) => {
    setEditingTask(task);
    setTaskTitle(task.title);
    setTaskDescription(task.description || "");
    setTaskDate(task.date);
    setTaskTime(task.time);
    setEnableReminder(task.reminder);
    setTaskCategory(task.category);
    setTaskPriority(task.priority);
  };

  const removeTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    showNotification("Task removed!");
  };

  const toggleTaskStatus = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "completed" ? "pending" : "completed",
            }
          : task
      )
    );
  };

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const cancelEdit = () => {
    setEditingTask(null);
    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setTaskTime("");
    setEnableReminder(false);
    setTaskCategory("personal");
    setTaskPriority("medium");
  };

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter((task) => {
      // Search filter
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.description &&
          task.description.toLowerCase().includes(searchTerm.toLowerCase()));

      // Category/status filter
      let matchesFilter = true;
      if (filter === "pending") matchesFilter = task.status === "pending";
      else if (filter === "completed")
        matchesFilter = task.status === "completed";
      else if (filter === "today") {
        const today = new Date().toISOString().split("T")[0];
        matchesFilter = task.date === today;
      } else if (filter === "upcoming") {
        const today = new Date().toISOString().split("T")[0];
        matchesFilter = task.date > today;
      } else if (filter !== "all") matchesFilter = task.category === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === "priority") {
        const priorityRank = { urgent: 0, high: 1, medium: 2, low: 3 };
        return priorityRank[a.priority] - priorityRank[b.priority];
      } else if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      } else {
        // Sort by date and time
        const dateA = new Date(`${a.date}T${a.time}`);
        const dateB = new Date(`${b.date}T${b.time}`);
        return dateA - dateB;
      }
    });

  useEffect(() => {
    // Check for reminders
    const interval = setInterval(() => {
      const now = new Date();
      tasks.forEach((task) => {
        const taskDateTime = new Date(`${task.date}T${task.time}`);
        if (
          task.reminder &&
          task.status !== "completed" &&
          now >= taskDateTime &&
          now <= new Date(taskDateTime.getTime() + 60000)
        ) {
          // Within 1 minute
          showNotification(`Reminder: ${task.title}`, "reminder");

          // Create browser notification if supported
          if (Notification.permission === "granted") {
            new Notification(`Task Reminder: ${task.title}`, {
              body: task.description || `Scheduled for ${task.time}`,
            });
          }
        }
      });
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [tasks]);

  // Request notification permission on component mount
  useEffect(() => {
    if (
      Notification.permission !== "granted" &&
      Notification.permission !== "denied"
    ) {
      Notification.requestPermission();
    }

    // Load tasks from local storage
    const savedTasks = localStorage.getItem("automationTasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to local storage when updated
  useEffect(() => {
    localStorage.setItem("automationTasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="task-automation">
      <h2>Task Automation</h2>

      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <div className="search-filter">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search tasks..."
          className="search-input"
        />

        <div className="filters">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="today">Today</option>
            <option value="upcoming">Upcoming</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
            <option value="title">Sort by Title</option>
          </select>
        </div>
      </div>

      <div className="task-form">
        <h3>{editingTask ? "Edit Task" : "Add New Task"}</h3>

        <div className="form-group">
          <label>Title*</label>
          <input
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Enter task title"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            placeholder="Task details (optional)"
            className="form-textarea"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date*</label>
            <input
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Time*</label>
            <input
              type="time"
              value={taskTime}
              onChange={(e) => setTaskTime(e.target.value)}
              className="form-input"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value)}
              className="form-select"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select
              value={taskPriority}
              onChange={(e) => setTaskPriority(e.target.value)}
              className="form-select"
            >
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={enableReminder}
              onChange={(e) => setEnableReminder(e.target.checked)}
            />
            Set Reminder
          </label>
        </div>

        <div className="form-buttons">
          <button onClick={addTask} className="btn-primary">
            {editingTask ? "Update Task" : "Add Task"}
          </button>
          {editingTask && (
            <button onClick={cancelEdit} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="tasks-container">
        <h3>
          My Tasks {filteredTasks.length > 0 && `(${filteredTasks.length})`}
        </h3>

        {filteredTasks.length === 0 ? (
          <div className="no-tasks">
            {searchTerm || filter !== "all"
              ? "No tasks match your current filters"
              : "No tasks yet. Add a task to get started!"}
          </div>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className={`task-item ${task.status} priority-${task.priority}`}
              >
                <div className="task-header">
                  <label className="task-checkbox">
                    <input
                      type="checkbox"
                      checked={task.status === "completed"}
                      onChange={() => toggleTaskStatus(task.id)}
                    />
                    <span className="checkmark"></span>
                  </label>

                  <div className="task-title">
                    <h4>{task.title}</h4>
                    <div className="task-meta">
                      <span className={`task-category ${task.category}`}>
                        {task.category}
                      </span>
                      <span className={`task-priority ${task.priority}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>

                  <div className="task-actions">
                    <button
                      onClick={() => editTask(task)}
                      className="btn-icon edit"
                      title="Edit task"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => removeTask(task.id)}
                      className="btn-icon delete"
                      title="Delete task"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                {task.description && (
                  <div className="task-description">{task.description}</div>
                )}

                <div className="task-footer">
                  <div className="task-datetime">
                    <span className="task-date">📅 {task.date}</span>
                    <span className="task-time">⏰ {task.time}</span>
                  </div>
                  {task.reminder && (
                    <span className="task-reminder" title="Reminder set">
                      🔔
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TaskAutomation;
