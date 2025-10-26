$(document).ready(function() {

  // Load saved tasks from localStorage
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => {
    addTaskToList(task.text, task.completed);
  });

  // Add new task
  $("#addTask").click(function() {
    const taskText = $("#taskInput").val().trim();
    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    addTaskToList(taskText, false);
    saveTasks();
    $("#taskInput").val("");
  });

  // Mark as complete or delete
  $("#taskList").on("click", ".task-text", function() {
    $(this).parent().toggleClass("completed");
    saveTasks();
  });

  $("#taskList").on("click", ".delete", function() {
    $(this).parent().fadeOut(300, function() {
      $(this).remove();
      saveTasks();
    });
  });

  // Clear all tasks
  $("#clearAll").click(function() {
    if (confirm("Are you sure you want to clear all tasks?")) {
      $("#taskList").empty();
      localStorage.removeItem("tasks");
    }
  });

  // Function to add task
  function addTaskToList(text, completed) {
    const task = $("<li></li>");
    if (completed) task.addClass("completed");
    task.html(`
      <span class="task-text">${text}</span>
      <button class="delete">❌</button>
    `);
    $("#taskList").append(task.hide().fadeIn(300));
  }

  // Function to save tasks
  function saveTasks() {
    const tasks = [];
    $("#taskList li").each(function() {
      const text = $(this).find(".task-text").text();
      const completed = $(this).hasClass("completed");
      tasks.push({ text, completed });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
