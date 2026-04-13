/**
 * To-Do List Application Logic
 * 
 * Features:
 * - LocalStorage persistence for saving tasks cross-session.
 * - Dynamic DOM manipulation for real-time task management.
 * - Event delegation for efficient task interactions.
 */

// DOM Elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Task State - Load from LocalStorage or initialize as empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

/**
 * Saves the current tasks array to LocalStorage
 */
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

/**
 * Creates and renders the task items in the DOM
 */
function renderTasks() {
    // Clear current list to prevent duplicates
    todoList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
            <span class="todo-text" data-index="${index}">${task.text}</span>
            <button class="delete-btn" data-index="${index}" title="Delete Task">
                <i class="fas fa-trash-can"></i>
            </button>
        `;

        todoList.appendChild(li);
    });
}

/**
 * Adds a new task to the list
 */
function addTask() {
    const text = todoInput.value.trim();

    // Validation: Ensure input is not empty
    if (text === '') {
        alert('Please enter a task description.');
        return;
    }

    const newTask = {
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    
    // Clear input and focus back
    todoInput.value = '';
    todoInput.focus();
}

/**
 * Toggles the completion status of a task
 * @param {number} index - The index of the task in the array
 */
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

/**
 * Deletes a task from the list
 * @param {number} index - The index of the task in the array
 */
function deleteTask(index) {
    // Optional: add a subtle animation before removal if desired
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Event Listeners

// Click event for the Add button
addBtn.addEventListener('click', addTask);

// Keyboard event - Add task when 'Enter' is pressed
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

/**
 * Event Delegation for Todo List interactions
 * This handles clicks on checkboxes, text, and delete buttons efficiently.
 */
todoList.addEventListener('click', (e) => {
    const target = e.target;
    
    // Check if delete button or icon was clicked
    if (target.closest('.delete-btn')) {
        const index = target.closest('.delete-btn').dataset.index;
        deleteTask(index);
        return;
    }

    // Check if checkbox was clicked
    if (target.classList.contains('todo-checkbox')) {
        const index = target.dataset.index;
        toggleTask(index);
        return;
    }

    // Check if text (span) was clicked to toggle completion
    if (target.classList.contains('todo-text')) {
        const index = target.dataset.index;
        toggleTask(index);
        return;
    }
});

// Initial Render on page load
renderTasks();
