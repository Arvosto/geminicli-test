document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const dueDateInput = document.getElementById('dueDateInput');
    const priorityInput = document.getElementById('priorityInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const filterAllBtn = document.getElementById('filterAll');
    const filterActiveBtn = document.getElementById('filterActive');
    const filterCompletedBtn = document.getElementById('filterCompleted');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    filterAllBtn.addEventListener('click', () => setFilter('all'));
    filterActiveBtn.addEventListener('click', () => setFilter('active'));
    filterCompletedBtn.addEventListener('click', () => setFilter('completed'));

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            return;
        }

        const task = {
            id: Date.now(),
            text: taskText,
            dueDate: dueDateInput.value,
            priority: priorityInput.value,
            completed: false
        };

        tasks.push(task);
        saveTasks();
        renderTasks();
        taskInput.value = '';
        dueDateInput.value = '';
        taskInput.focus();
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = '';
        const filteredTasks = tasks.filter(task => {
            if (currentFilter === 'active') {
                return !task.completed;
            }
            if (currentFilter === 'completed') {
                return task.completed;
            }
            return true; // 'all'
        });

        filteredTasks.forEach(task => {
            const listItem = document.createElement('li');
            listItem.className = `priority-${task.priority}`;
            if (task.completed) {
                listItem.classList.add('completed');
            }

            const taskMain = document.createElement('div');
            taskMain.className = 'task-main';

            const taskTextSpan = document.createElement('span');
            taskTextSpan.className = 'task-text';
            taskTextSpan.textContent = task.text;
            taskMain.appendChild(taskTextSpan);

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.className = 'delete-btn';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteTask(task.id);
            });
            taskMain.appendChild(deleteBtn);

            listItem.appendChild(taskMain);

            const taskDetails = document.createElement('div');
            taskDetails.className = 'task-details';

            const dueDateSpan = document.createElement('span');
            dueDateSpan.textContent = task.dueDate ? `Due: ${task.dueDate}` : '';
            taskDetails.appendChild(dueDateSpan);

            const prioritySpan = document.createElement('span');
            prioritySpan.textContent = `Priority: ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}`;
            taskDetails.appendChild(prioritySpan);

            listItem.appendChild(taskDetails);

            listItem.addEventListener('click', () => {
                toggleTaskComplete(task.id);
            });

            taskList.appendChild(listItem);
        });
    }

    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    }

    function toggleTaskComplete(id) {
        const task = tasks.find(task => task.id === id);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        }
    }

    function setFilter(filter) {
        currentFilter = filter;
        updateFilterButtons();
        renderTasks();
    }

    function updateFilterButtons() {
        filterAllBtn.classList.toggle('active', currentFilter === 'all');
        filterActiveBtn.classList.toggle('active', currentFilter === 'active');
        filterCompletedBtn.classList.toggle('active', currentFilter === 'completed');
    }

    // Initial render
    updateFilterButtons();
    renderTasks();
});
