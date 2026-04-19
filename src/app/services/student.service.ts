import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {

  // Plain array — no BehaviorSubject needed for a student project
  private students: Student[] = [
    {
      id: 1, firstName: 'Ahmed', lastName: 'Hassan',
      email: 'ahmed@aast.edu', department: 'Computer Engineering',
      gpa: 3.8, year: 'Senior', status: 'Active',
      skills: ['Angular', 'TypeScript', 'Node.js'],
      enrollmentDate: '2021-09-15'
    },
    {
      id: 2, firstName: 'Nour', lastName: 'Ibrahim',
      email: 'nour@aast.edu', department: 'Data Science',
      gpa: 3.6, year: 'Junior', status: 'Active',
      skills: ['Python', 'Pandas', 'SQL'],
      enrollmentDate: '2022-09-10'
    },
    {
      id: 3, firstName: 'Karim', lastName: 'Mostafa',
      email: 'karim@aast.edu', department: 'Artificial Intelligence',
      gpa: 3.9, year: 'Senior', status: 'Active',
      skills: ['PyTorch', 'OpenAI API', 'React'],
      enrollmentDate: '2021-09-12'
    },
    {
      id: 4, firstName: 'Sara', lastName: 'Youssef',
      email: 'sara@aast.edu', department: 'Cybersecurity',
      gpa: 3.4, year: 'Sophomore', status: 'Active',
      skills: ['Linux', 'Python', 'Wireshark'],
      enrollmentDate: '2023-09-05'
    },
    {
      id: 5, firstName: 'Omar', lastName: 'Farouk',
      email: 'omar@aast.edu', department: 'Software Engineering',
      gpa: 3.2, year: 'Freshman', status: 'Active',
      skills: ['Java', 'React', 'PostgreSQL'],
      enrollmentDate: '2024-09-01'
    },
    {
      id: 6, firstName: 'Mahmoud', lastName: 'Awad',
      email: 'mahmoud@aast.edu', department: 'Computer Engineering',
      gpa: 3.247, year: 'Senior', status: 'Graduated',
      skills: ['Angular', 'React', 'Node.js', 'MongoDB'],
      enrollmentDate: '2019-09-15'
    },
  ];

  private nextId = 7;

  // Return a COPY so the original array stays safe
  getAll(): Student[] {
    return [...this.students];
  }

  getById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  add(data: Omit<Student, 'id'>): void {
    this.students.push({ ...data, id: this.nextId++ });
  }

  delete(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }

  // Simple stats — just plain calculations
  getStats() {
    return {
      total:     this.students.length,
      active:    this.students.filter(s => s.status === 'Active').length,
      graduated: this.students.filter(s => s.status === 'Graduated').length,
      avgGpa:    this.students.length
        ? +(this.students.reduce((sum, s) => sum + s.gpa, 0) / this.students.length).toFixed(2)
        : 0,
    };
  }
}
