import { Component, OnInit } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
})
export class StudentsComponent implements OnInit {
  allStudents: Student[]     = [];
  filtered:    Student[]     = [];

  // Two-way binding with [(ngModel)]
  searchQuery  = '';
  selectedDept = '';

  readonly departments = [
    'Computer Engineering', 'Software Engineering',
    'Data Science', 'Cybersecurity',
    'Artificial Intelligence', 'Networks & Communications',
  ];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.allStudents = this.studentService.getAll();
    this.applyFilter();
  }

  // Called whenever search input or dropdown changes
  applyFilter(): void {
    this.filtered = this.allStudents.filter(s => {
      const name      = `${s.firstName} ${s.lastName}`.toLowerCase();
      const matchName = !this.searchQuery || name.includes(this.searchQuery.toLowerCase());
      const matchDept = !this.selectedDept || s.department === this.selectedDept;
      return matchName && matchDept;
    });
  }

  // Event Binding — called from (click) in template
  deleteStudent(id: number): void {
    if (confirm('Delete this student?')) {
      this.studentService.delete(id);
      this.load();
    }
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

  getBadgeClass(status: string): string {
    const map: Record<string, string> = {
      'Active':    'badge-active',
      'Graduated': 'badge-graduated',
      'Inactive':  'badge-inactive',
      'On Leave':  'badge-on-leave',
    };
    return map[status] ?? 'badge-inactive';
  }
}
