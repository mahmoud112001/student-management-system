import { NgModule }             from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent }          from './pages/home/home.component';
import { StudentsComponent }      from './pages/students/students.component';
import { StudentDetailComponent } from './pages/student-detail/student-detail.component';
import { AddStudentComponent }    from './pages/add-student/add-student.component';

const routes: Routes = [
  { path: '',             component: HomeComponent          },
  { path: 'students',     component: StudentsComponent      },
  { path: 'students/:id', component: StudentDetailComponent },
  { path: 'add',          component: AddStudentComponent    },
  { path: '**',           redirectTo: ''                    },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
