import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router'; // ✅ add RouterModule

export interface Task {
  ID: number;          
  title: string;
  description: string;
  due_time: string;
  user_id?: number;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule, // ✅ add RouterModule so [routerLink] works
  ],
})
export class Todo implements OnInit {
  private apiUrl = 'https://localhost/api/todos';

  tasks: Task[] = [];
  newTaskTitle = '';
  newTaskDesc = '';
  newTaskDue = '';
  errorMessage = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  // ---- GET TODOS ----
  async fetchTasks() {
    try {
      const res = await fetch(this.apiUrl, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Failed to fetch todos');

      const data = await res.json();
      console.log('Todos loaded:', data);
      this.tasks = data;
    } catch (err: any) {
      this.errorMessage = 'Erreur de chargement : ' + err.message;
      console.error(err);
    }
  }

  // ---- POST CREATE TODO ----
  async addTask() {
    if (!this.newTaskTitle || !this.newTaskDesc || !this.newTaskDue) {
      this.errorMessage = 'Tous les champs sont requis pour créer un todo.';
      return;
    }

    const token = localStorage.getItem('authToken');
    if (!token) {
      this.errorMessage = 'Tu n\'es pas connecté.';
      return;
    }

    const body = {
      title: this.newTaskTitle.trim(),
      description: this.newTaskDesc.trim(),
      due_time: this.newTaskDue,
    };

    try {
      const res = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify(body),
        credentials: 'include',
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) throw new Error(data?.msg || 'Todo creation failed');

      console.log('Todo created:', data);
      this.errorMessage = '';

      this.fetchTasks(); // Reload list after create

      this.newTaskTitle = '';
      this.newTaskDesc = '';
      this.newTaskDue = '';
    } catch (err: any) {
      this.errorMessage = 'Erreur de création : ' + err.message;
      console.error(err);
    }
  }

  // ---- DELETE TASK ----
  async deleteTask(taskID: number, event: Event) {
    event.stopPropagation();

    if (!taskID) {
      this.errorMessage = 'ID de todo invalide.';
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      this.errorMessage = "Tu n'es pas connecté.";
      return;
    }

    try {
      const res = await fetch(`${this.apiUrl}/${taskID}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': "Bearer " + token
        },
        credentials: 'include'
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) throw new Error(data?.msg || 'Delete failed');

      console.log("Todo deleted:", data);
      this.errorMessage = '';
      this.fetchTasks();

    } catch (err: any) {
      this.errorMessage = "Erreur de suppression : " + err.message;
      console.error(err);
    }
  }

  // Placeholder for completion (UI ready)
  toggleTask(task: Task, event: Event) {
    event.stopPropagation();
    alert('Feature completion pas encore implémentée (UI liée OK)');
  }
}
