import { NgModule }            from '@angular/core';
import { BrowserModule }       from '@angular/platform-browser';
import { FormsModule }         from '@angular/forms';

import { AppRoutingModule }        from './app-routing.module';
import { AppComponent }            from './app.component';
import { NavbarComponent }         from './components/navbar/navbar.component';
import { HomeComponent }           from './pages/home/home.component';
import { StudentsComponent }       from './pages/students/students.component';
import { StudentDetailComponent }  from './pages/student-detail/student-detail.component';
import { AddStudentComponent }     from './pages/add-student/add-student.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    StudentsComponent,
    StudentDetailComponent,
    AddStudentComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,       // needed for [(ngModel)]
    AppRoutingModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
