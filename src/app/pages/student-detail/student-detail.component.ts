import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-detail',
  templateUrl: './student-detail.component.html',
})
export class StudentDetailComponent implements OnInit {
  student: Student | undefined;

  constructor(
    private route:          ActivatedRoute,
    private router:         Router,
    private studentService: StudentService,
  ) {}

  ngOnInit(): void {
    // Get :id from the URL
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = this.studentService.getById(id);
  }

  goBack(): void {
    this.router.navigate(['/students']);
  }

  // GPA as a percentage out of 4.0
  get gpaPercent(): number {
    return this.student ? Math.round((this.student.gpa / 4) * 100) : 0;
  }

  get gpaBarColor(): string {
    if (!this.student) return '#64748b';
    if (this.student.gpa >= 3.7) return '#10b981';
    if (this.student.gpa >= 3.0) return '#fbbf24';
    return '#f87171';
  }

  get avatarColor(): string {
    if (!this.student) return '#64748b';
    const colors = ['#059669', '#0891b2', '#7c3aed', '#db2777', '#ea580c'];
    return colors[this.student.firstName.charCodeAt(0) % colors.length];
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
