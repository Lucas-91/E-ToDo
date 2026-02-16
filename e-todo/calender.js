document.addEventListener('DOMContentLoaded', () => {

    const calendarDays = document.getElementById('calendar-days');
    const monthYear = document.getElementById('month-year');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const selectedDateEl = document.getElementById('selected-date');
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    const mois = [
        "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
    ];

    let currentDate = new Date();
    let selectedDate = null; 
    

    let tasks = JSON.parse(localStorage.getItem('calendarTasks')) || {};
    
    
     
     
     
    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); 
        const day = String(date.getDate()).padStart(2, '0');
        
        return `${year}-${month}-${day}`;
    }

    function renderCalendar() {
        calendarDays.innerHTML = '';
        
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        monthYear.textContent = `${mois[month]} ${year}`;

        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);
        const daysInMonth = lastDayOfMonth.getDate();

        const startDayIndex = (firstDayOfMonth.getDay() + 6) % 7;

        const lastDayOfPrevMonth = new Date(year, month, 0);
        const daysInPrevMonth = lastDayOfPrevMonth.getDate();

        for (let i = startDayIndex; i > 0; i--) {
            const day = daysInPrevMonth - i + 1;
            const date = new Date(year, month - 1, day);
            calendarDays.appendChild(createDayElement(day, date, false));
        }

        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(year, month, i);
            calendarDays.appendChild(createDayElement(i, date, true));
        }

        const totalDaysRendered = startDayIndex + daysInMonth;
        const remainingDays = 42 - totalDaysRendered; 
        
        let daysToRenderNextMonth = remainingDays;
        if (totalDaysRendered <= 35 && totalDaysRendered + daysToRenderNextMonth > 35) {
             daysToRenderNextMonth = 35 - totalDaysRendered;
        } else if (totalDaysRendered > 35 && totalDaysRendered + daysToRenderNextMonth > 42) {
             daysToRenderNextMonth = 42 - totalDaysRendered;
        }

        for (let i = 1; i <= daysToRenderNextMonth; i++) {
            const date = new Date(year, month + 1, i);
            calendarDays.appendChild(createDayElement(i, date, false));
        }

        renderTasks();
    }

    function createDayElement(day, dateObj, isCurrentMonth) {
        const dayEl = document.createElement('div');
        dayEl.textContent = day;

        const dateString = formatDate(dateObj);
        dayEl.dataset.date = dateString;

        if (!isCurrentMonth) {
            dayEl.classList.add('autre-mois');
        }

        const today = new Date();
        if (dateString === formatDate(today)) {
            dayEl.classList.add('today');
        }

        if (dateString === selectedDate) {
            dayEl.classList.add('selected');
        }

        if (tasks[dateString] && tasks[dateString].length > 0) {
            dayEl.classList.add('has-task');
        }

        if (isCurrentMonth) {
            dayEl.addEventListener('click', () => selectDate(dateString));
        }

        return dayEl;
    }

    function selectDate(dateString) {
        selectedDate = dateString;
        
        const dateObj = new Date(dateString + "T00:00:00"); 
        
        selectedDateEl.textContent = dateObj.toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        document.querySelectorAll('.calendrier-jours div').forEach(el => {
            el.classList.remove('selected');
            if (el.dataset.date === selectedDate) {
                el.classList.add('selected');
            }
        });

        renderTasks();
    }

    function renderTasks() {
        taskList.innerHTML = '';
        if (!selectedDate || !tasks[selectedDate]) {
            taskList.innerHTML = '<li>Aucune tâche pour ce jour.</li>';
            return;
        }

        tasks[selectedDate].forEach((task, index) => {
            const li = document.createElement('li');
            
            const taskText = document.createElement('span');
            taskText.textContent = task;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Supprimer';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', () => deleteTask(index));
            
            li.appendChild(taskText);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }

    function addTask() {
        const taskText = taskInput.value.trim();

        if (!selectedDate) {
            alert("Veuillez d'abord sélectionner une date !");
            return;
        }

        if (taskText === '') {
            alert("Veuillez entrer une tâche !");
            return;
        }

    
        if (!tasks[selectedDate]) {
            tasks[selectedDate] = [];
        }

        tasks[selectedDate].push(taskText);
        saveTasks();

        taskInput.value = '';
        renderCalendar();
        renderTasks(); 
    }

    
    function deleteTask(index) {
        if (!selectedDate || !tasks[selectedDate]) return;

        tasks[selectedDate].splice(index, 1);

        if (tasks[selectedDate].length === 0) {
            delete tasks[selectedDate];
        }

        saveTasks();
        renderCalendar();
        renderTasks();
    }

    function saveTasks() {
        localStorage.setItem('calendarTasks', JSON.stringify(tasks));
    }



    
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    addTaskBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    renderCalendar();
});