import { Routes } from '@angular/router';

import { TasksPage } from './pages/tasks-page/tasks-page';

import { AboutPage } from './pages/about-page/about-page';



export const routes: Routes = [


{
path:'',
redirectTo:'tasks',
pathMatch:'full'
},


{
path:'tasks',
component:TasksPage
},


{
path:'about',
component:AboutPage
}


];