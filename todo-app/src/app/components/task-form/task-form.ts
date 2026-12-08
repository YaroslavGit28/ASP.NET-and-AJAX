import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({

selector:'app-task-form',

standalone:true,

imports:[
 FormsModule
],

templateUrl:'./task-form.html',

styleUrl:'./task-form.css'

})


export class TaskForm {


title='';

error='';


@Output()
addTask = new EventEmitter<string>();


addTaskClick(){


if(this.title.trim()===''){

this.error='Введите название задачи';

return;

}


this.addTask.emit(this.title);


this.title='';

this.error='';


}


}