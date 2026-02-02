import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoInput } from './todo-input/todo-input';
import { TodoList } from './todo-list/todo-list';

export interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TodoInput, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  todos: Todo[] = [];

  addTodo(todo: string): void {
    this.todos.push({ text: todo, completed: false });
  }

  deleteTodo(index: number): void {
    this.todos.splice(index, 1);
  }
}
