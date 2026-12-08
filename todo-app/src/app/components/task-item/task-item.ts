import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/task';


@Component({

selector:'app-task-item',

standalone:true,

imports:[],

templateUrl:'./task-item.html',

styleUrl:'./task-item.css'

})


export class TaskItem {


@Input()
task!:Task;


@Output()
remove = new EventEmitter<number>();


@Output()
complete = new EventEmitter<number>();



delete(){

this.remove.emit(this.task.id);

}


done(){

this.complete.emit(this.task.id);

}


}