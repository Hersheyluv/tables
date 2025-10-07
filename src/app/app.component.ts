import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './task.model';
import { TaskService } from './task.service';
import { HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './app.component.html',
  providers: [TaskService],
})
export class AppComponent implements OnInit {
  title = 'tables';
  tasks: Task[] = [];
  taskForm: Partial<Task> = {
    taskName: '',
    assignee: '',
    status: 'Not Completed',
  };
  errorMessage: string = '';
  editingIndex: number | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks: Task[]) => {
        this.tasks = tasks;
        this.errorMessage = '';
        console.log('Tasks loaded:', tasks);
      },
      error: (err) => {
        console.error('Error loading tasks:', err);
        this.errorMessage = "Couldn't fetch task details.";
      },
    });
  }

  resetForm(): void {
    this.taskForm = {
      taskName: '',
      assignee: '',
      status: 'Not Completed',
    };
    this.editingIndex = null;
  }

  addOrUpdateTask(): void {
    if (this.taskForm.id) {
      // Update task
      this.taskService
        .editTask(Number(this.taskForm.id), this.taskForm as Task)
        .subscribe({
          next: (updatedTask) => {
            const index = this.tasks.findIndex((task) => task.id === updatedTask.id);
            if (index !== -1) {
              this.tasks[index] = updatedTask;
            }
            this.resetForm();
            this.errorMessage = '';
            this.loadTasks();
            console.log('Task updated:', updatedTask);
          },
          error: (err) => {
            console.error('Error updating task:', err);
            this.errorMessage = "Couldn't update task.";
          },
        });
    } else {
      // Add new task
      const newTask = { ...this.taskForm };
      delete newTask.id;
      this.taskService.addTask(newTask as Task).subscribe({
        next: (addedTask) => {
          this.tasks.push(addedTask);
          this.resetForm();
          this.loadTasks();
          this.errorMessage = '';
          console.log('Task added:', addedTask);
        },
        error: (err) => {
          console.error('Error adding task:', err);
          this.errorMessage = "Couldn't add task.";
        },
      });
    }
  }

  editTask(task: Task): void {
    this.taskForm = { ...task };
    this.editingIndex = this.tasks.findIndex((t) => t.id === task.id);
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((task) => task.id !== id);
        this.errorMessage = '';
        console.log('Task deleted, ID:', id);
      },
      error: (err) => {
        console.error('Error deleting task:', err);
        this.errorMessage = "Couldn't delete task.";
      },
    });
  }

  deleteTaskByIndex(index: number): void {
    const task = this.tasks[index];
    if (task && task.id) {
      this.deleteTask(task.id);
    }
  }
}
