
// TaskFlow Website JavaScript

// Get Started Button
const startButton = document.querySelector(".start-btn");

startButton.addEventListener("click", function() {
    alert("Welcome to TaskFlow! Let's manage your tasks.");
});

// Login Button
const loginButton = document.querySelector(".login-btn");

loginButton.addEventListener("click", function() {
    alert("Login feature will be available soon!");
});

// Feature Cards
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        alert("You selected: " + card.querySelector("h3").textContent);
    });
});

// Task Management Functionality

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function() {

    const task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.addEventListener("click", function() {
        span.style.textDecoration = "line-through";
        completeBtn.disabled = true;
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    li.append(span, completeBtn, deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
});
