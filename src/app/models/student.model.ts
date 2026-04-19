// Simple student interface — no complex types needed
export interface Student {
  id:             number;
  firstName:      string;
  lastName:       string;
  email:          string;
  department:     string;
  gpa:            number;
  year:           string;
  status:         string;
  skills:         string[];
  enrollmentDate: string;
}
