import { Component, OnInit } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  // Simple properties — no Observables
  stats = { total: 0, active: 0, graduated: 0, avgGpa: 0 };
  recentStudents: Student[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.stats          = this.studentService.getStats();
    this.recentStudents = this.studentService.getAll().slice(0, 4);
  }

  getAvatarColor(firstName: string): string {
    const colors = ['#059669', '#0891b2', '#7c3aed', '#db2777', '#ea580c'];
    return colors[firstName.charCodeAt(0) % colors.length];
  }

  getGpaClass(gpa: number): string {
    if (gpa >= 3.7) return 'gpa-high';
    if (gpa >= 3.0) return 'gpa-mid';
    return 'gpa-low';
  }
}
