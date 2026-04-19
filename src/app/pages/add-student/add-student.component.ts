import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
})
export class AddStudentComponent {

  // Simple form model — two-way binding with [(ngModel)]
  form = {
    firstName:      '',
    lastName:       '',
    email:          '',
    department:     '',
    gpa:            0,
    year:           '',
    status:         'Active',
    skills:         '',        // user types comma-separated
    enrollmentDate: new Date().toISOString().split('T')[0],
  };

  submitted = false;

  readonly departments = [
    'Computer Engineering', 'Software Engineering',
    'Data Science', 'Cybersecurity',
    'Artificial Intelligence', 'Networks & Communications',
  ];

  readonly years    = ['Freshman', 'Sophomore', 'Junior', 'Senior'];
  readonly statuses = ['Active', 'Inactive', 'Graduated', 'On Leave'];

  constructor(
    private studentService: StudentService,
    private router: Router,
  ) {}

  // Called by (ngSubmit)
  onSubmit(): void {
    this.submitted = true;

    // Simple validation check
    if (!this.form.firstName || !this.form.lastName || !this.form.email ||
        !this.form.department || !this.form.year || !this.form.gpa) {
      return;
    }

    // Save student
    this.studentService.add({
      firstName:      this.form.firstName,
      lastName:       this.form.lastName,
      email:          this.form.email,
      department:     this.form.department,
      gpa:            Number(this.form.gpa),
      year:           this.form.year,
      status:         this.form.status,
      skills:         this.form.skills.split(',').map(s => s.trim()).filter(Boolean),
      enrollmentDate: this.form.enrollmentDate,
    });

    this.router.navigate(['/students']);
  }

  // Helper so template can check if a field is empty after submission
  isError(value: string | number): boolean {
    return this.submitted && !value;
  }
}
