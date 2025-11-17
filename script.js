// Task Management Application
class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.editingTaskId = null;
        
        this.initializeElements();
        this.attachEventListeners();
        this.renderTasks();
        this.updateStats();
        this.initializeTheme();
    }

    initializeElements() {
        this.taskInput = document.getElementById('taskInput');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.addBtn = document.getElementById('addBtn');
        this.tasksList = document.getElementById('tasksList');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.themeToggle = document.getElementById('themeToggle');
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');
    }

    attachEventListeners() {
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    addTask() {
        const text = this.taskInput.value.trim();
        if (!text) return;

        const task = {
            id: this.generateId(),
            text: text,
            priority: this.prioritySelect.value,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.taskInput.value = '';
        this.renderTasks();
        this.updateStats();
        
        // Reset priority to medium
        this.prioritySelect.value = 'medium';
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
    }

    toggleComplete(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
        }
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        if (this.editingTaskId === id) {
            // Save edit
            const taskItem = document.querySelector(`[data-id="${id}"]`);
            const input = taskItem.querySelector('.task-edit-input');
            const newText = input.value.trim();
            
            if (newText) {
                task.text = newText;
                this.saveTasks();
                this.renderTasks();
            }
            this.editingTaskId = null;
        } else {
            // Start editing
            this.editingTaskId = id;
            this.renderTasks();
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        this.renderTasks();
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(t => t.completed);
            case 'pending':
                return this.tasks.filter(t => !t.completed);
            default:
                return this.tasks;
        }
    }

    renderTasks() {
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            this.tasksList.innerHTML = `
                <li class="empty-state">
                    <div class="empty-state-icon">📝</div>
                    <div class="empty-state-text">
                        ${this.currentFilter === 'all' 
                            ? 'No tasks yet. Add one to get started!' 
                            : `No ${this.currentFilter} tasks.`}
                    </div>
                </li>
            `;
            return;
        }

        this.tasksList.innerHTML = filteredTasks.map(task => {
            const isEditing = this.editingTaskId === task.id;
            
            return `
                <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                         onclick="taskManager.toggleComplete('${task.id}')">
                    </div>
                    <div class="task-content">
                        ${isEditing 
                            ? `<input type="text" class="task-edit-input" value="${this.escapeHtml(task.text)}" 
                                     onkeypress="if(event.key==='Enter') taskManager.editTask('${task.id}')"
                                     onblur="taskManager.editTask('${task.id}')" autofocus>`
                            : `<div class="task-text">${this.escapeHtml(task.text)}</div>`
                        }
                        <div class="task-meta">
                            <span class="priority-badge ${task.priority}">${task.priority}</span>
                            <span>•</span>
                            <span>${this.formatDate(task.createdAt)}</span>
                        </div>
                    </div>
                    <div class="task-actions">
                        <button class="task-btn edit" onclick="taskManager.editTask('${task.id}')" 
                                title="${isEditing ? 'Save' : 'Edit'}">
                            ${isEditing ? '✓' : '✏️'}
                        </button>
                        <button class="task-btn delete" onclick="taskManager.deleteTask('${task.id}')" 
                                title="Delete">
                            🗑️
                        </button>
                    </div>
                </li>
            `;
        }).join('');
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        this.totalTasksEl.textContent = total;
        this.completedTasksEl.textContent = completed;
        this.pendingTasksEl.textContent = pending;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) return 'Today';
        if (diffDays === 2) return 'Yesterday';
        if (diffDays <= 7) return `${diffDays - 1} days ago`;
        
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        const stored = localStorage.getItem('tasks');
        return stored ? JSON.parse(stored) : [];
    }

    initializeTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
    }

    updateThemeIcon(theme) {
        const icon = this.themeToggle.querySelector('.theme-icon');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// Add styles for edit input
const style = document.createElement('style');
style.textContent = `
    .task-edit-input {
        width: 100%;
        padding: 0.5rem;
        border: 2px solid var(--accent);
        border-radius: 6px;
        font-size: 1rem;
        background: var(--bg-secondary);
        color: var(--text-primary);
        font-family: inherit;
    }
    
    .task-edit-input:focus {
        outline: none;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
    }
`;
document.head.appendChild(style);

// Initialize the application
const taskManager = new TaskManager();

