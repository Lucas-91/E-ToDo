import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
  standalone: true,
  imports: [CommonModule],
})
export class Calendar implements AfterViewInit {

  @ViewChild('calendarDays', { static: false }) calendarDays!: ElementRef<HTMLDivElement>;
  @ViewChild('monthYear', { static: false }) monthYear!: ElementRef<HTMLHeadingElement>;
  @ViewChild('prevMonthBtn', { static: false }) prevMonthBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('nextMonthBtn', { static: false }) nextMonthBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('selectedDateEl', { static: false }) selectedDateEl!: ElementRef<HTMLHeadingElement>;
  @ViewChild('taskInput', { static: false }) taskInput!: ElementRef<HTMLInputElement>;
  @ViewChild('addTaskBtn', { static: false }) addTaskBtn!: ElementRef<HTMLButtonElement>;
  @ViewChild('taskList', { static: false }) taskList!: ElementRef<HTMLUListElement>;

  mois = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];

  currentDate = new Date();
  selectedDate: string | null = null;

  tasks: Record<string, string[]> =
    JSON.parse(localStorage.getItem('calendarTasks') || '{}');


  ngAfterViewInit() {
    // Fix IDs by binding manually to the elements in your HTML
    this.prevMonthBtn.nativeElement.addEventListener('click', () => {
      this.currentDate.setMonth(this.currentDate.getMonth() - 1);
      this.renderCalendar();
    });

    this.nextMonthBtn.nativeElement.addEventListener('click', () => {
      this.currentDate.setMonth(this.currentDate.getMonth() + 1);
      this.renderCalendar();
    });

    this.addTaskBtn.nativeElement.addEventListener('click', () => this.addTask());

    this.taskInput.nativeElement.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.addTask();
    });

    this.renderCalendar();
  }

  /** Format date as yyyy-mm-dd */
  formatDate(date: Date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  /** Render calendar grid */
  renderCalendar() {
    const container = this.calendarDays.nativeElement;
    container.innerHTML = '';

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    this.monthYear.nativeElement.textContent = `${this.mois[month]} ${year}`;

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayIndex = (firstDay.getDay() + 6) % 7;

    const prevLast = new Date(year, month, 0).getDate();

    // Previous month filler
    for (let i = startDayIndex; i > 0; i--) {
      const day = prevLast - i + 1;
      const date = new Date(year, month - 1, day);
      container.appendChild(this.createDayElement(day, date, false));
    }

    // Current month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      container.appendChild(this.createDayElement(i, date, true));
    }

    // Next month filler to always reach 42 cells
    const totalRendered = startDayIndex + daysInMonth;
    const daysNext = 42 - totalRendered;

    for (let i = 1; i <= daysNext; i++) {
      const date = new Date(year, month + 1, i);
      container.appendChild(this.createDayElement(i, date, false));
    }

    this.renderTasks();
  }

  /** Create a single day cell */
  createDayElement(day: number, date: Date, isCurrentMonth: boolean) {
    const el = document.createElement('div');
    el.textContent = String(day);

    const dateString = this.formatDate(date);
    el.dataset['date'] = dateString;

    if (!isCurrentMonth) el.classList.add('autre-mois');

    const today = new Date();
    if (dateString === this.formatDate(today)) el.classList.add('today');

    if (dateString === this.selectedDate) el.classList.add('selected');

    if (this.tasks[dateString]?.length) el.classList.add('has-task');

    if (isCurrentMonth) {
      el.addEventListener('click', () => this.selectDate(dateString));
    }

    return el;
  }

  /** When selecting a date */
  selectDate(dateString: string) {
    this.selectedDate = dateString;

    const obj = new Date(dateString + 'T00:00:00');
    this.selectedDateEl.nativeElement.textContent =
      obj.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });

    // Remove previous selection
    document.querySelectorAll('.calendrier-jours div').forEach(el => {
      el.classList.remove('selected');
      if ((el as HTMLElement).dataset['date'] === dateString) {
        el.classList.add('selected');
      }
    });

    this.renderTasks();
  }

  /** Render tasks associated with the selected date */
  renderTasks() {
    const list = this.taskList.nativeElement;
    list.innerHTML = '';

    if (!this.selectedDate || !this.tasks[this.selectedDate]) {
      list.innerHTML = '<li>Aucune tâche pour ce jour.</li>';
      return;
    }

    this.tasks[this.selectedDate].forEach((task, i) => {
      const li = document.createElement('li');

      const span = document.createElement('span');
      span.textContent = task;

      const btn = document.createElement('button');
      btn.textContent = 'Supprimer';
      btn.classList.add('delete-btn');
      btn.addEventListener('click', () => this.deleteTask(i));

      li.appendChild(span);
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  /** Add new task */
  addTask() {
    if (!this.selectedDate) {
      alert('Veuillez sélectionner une date !');
      return;
    }

    const val = this.taskInput.nativeElement.value.trim();
    if (!val) {
      alert('Veuillez entrer une tâche !');
      return;
    }

    if (!this.tasks[this.selectedDate]) this.tasks[this.selectedDate] = [];

    this.tasks[this.selectedDate].push(val);
    this.saveTasks();

    this.taskInput.nativeElement.value = '';
    this.renderCalendar();
  }

  /** Delete one task */
  deleteTask(i: number) {
    if (!this.selectedDate) return;

    this.tasks[this.selectedDate].splice(i, 1);

    if (this.tasks[this.selectedDate].length === 0) {
      delete this.tasks[this.selectedDate];
    }

    this.saveTasks();
    this.renderCalendar();
  }

  /** Save tasks to localStorage */
  saveTasks() {
    localStorage.setItem('calendarTasks', JSON.stringify(this.tasks));
  }
}
