import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/task';
import { TaskItem } from '../task-item/task-item';


@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    TaskItem
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})


export class TaskList {


  @Input()
  tasks: Task[] = [];


  @Output()
  remove = new EventEmitter<number>();


  @Output()
  complete = new EventEmitter<number>();



}