import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor } from '@angular/common';

export interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [NgFor],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  @Input() todos: Todo[] = [];

  @Output() deleteTodo = new EventEmitter<number>();

  toggle(todo: Todo): void {
    todo.completed = !todo.completed;
  }

  deleteAt(index: number): void {
    this.deleteTodo.emit(index);
  }
}
