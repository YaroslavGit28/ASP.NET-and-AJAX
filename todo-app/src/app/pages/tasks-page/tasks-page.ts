import { Component, OnInit } from '@angular/core';

import { Task } from '../../models/task';

import { TASKS } from '../../data/mock-tasks';

import { TaskForm } from '../../components/task-form/task-form';

import { TaskList } from '../../components/task-list/task-list';



@Component({

  selector: 'app-tasks-page',

  standalone: true,

  imports: [

    TaskForm,

    TaskList

  ],

  templateUrl: './tasks-page.html',

  styleUrl: './tasks-page.css'

})


export class TasksPage implements OnInit {


  tasks: Task[] = [...TASKS];



  ngOnInit() {


    const savedTasks = localStorage.getItem('tasks');


    if (savedTasks) {

      this.tasks = JSON.parse(savedTasks);

    }

    else {

      this.saveTasks();

    }


  }



  addTask(title: string) {


    const newTask: Task = {

      id: Date.now(),

      title: title,

      completed: false

    };


    this.tasks = [

      ...this.tasks,

      newTask

    ];


    this.saveTasks();

  }



  deleteTask(id: number) {


    this.tasks = this.tasks.filter(

      task => task.id !== id

    );


    this.saveTasks();

  }



  completeTask(id: number) {


    this.tasks = this.tasks.map(task => {


      if (task.id === id) {


        return {

          ...task,

          completed: !task.completed

        };


      }


      return task;


    });



    this.saveTasks();


  }



  saveTasks() {


    localStorage.setItem(

      'tasks',

      JSON.stringify(this.tasks)

    );


  }



  get total() {


    return this.tasks.length;


  }



  get completed() {


    return this.tasks.filter(

      task => task.completed

    ).length;


  }



}