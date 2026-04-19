# 🎓 StudentHub — Student Management System

> Built with **Angular 16** · Plain CSS · Template-Driven Forms  
> ITI Full-Stack MEARN Track — Alexandria, Egypt · 2026

---

## 💡 About the Project

A clean, beginner-friendly student management app built as part of the ITI Angular module.  
The goal was to keep the code **as simple as possible** while still covering every core Angular concept.

No complex libraries. No overcomplicated patterns. Just Angular doing what Angular does.

---

## ✨ Features

- 📊 Dashboard with live stats (total, active, graduated, avg GPA)
- 👥 Students list with real-time search + department filter
- 🔍 Student detail page with GPA progress bar and skills chips
- ➕ Add new student with form validation
- 🗑️ Delete student with confirmation
- 📱 Responsive on all screen sizes

---

## 🧠 Angular Concepts Used

| Concept | Where |
|---|---|
| `{{ Interpolation }}` | Names, GPA, stats in every template |
| `[Property Binding]` | `[style.background]`, `[class]`, `[routerLink]` |
| `(Event Binding)` | `(click)`, `(ngSubmit)`, `(input)`, `(change)` |
| `*ngIf` | Empty states, error messages, skills section |
| `*ngFor` | Student cards, table rows, dropdown options |
| `Angular Routing` | 4 routes, `ActivatedRoute` for student detail |
| `Service` | `StudentService` — single source of truth for data |
| `[(ngModel)]` | Two-way binding on all form inputs |
| `@Input` | Passing data into reusable components |
| `@Output` | Emitting events from child to parent |

---

## 🗂️ Project Structure

```
src/
├── styles.css                          ← Global dark theme (plain CSS)
├── index.html
├── main.ts
└── app/
    ├── app.module.ts                   ← Declares all components
    ├── app-routing.module.ts           ← 4 routes
    ├── app.component.ts                ← Root shell
    │
    ├── models/
    │   └── student.model.ts            ← Student interface
    │
    ├── services/
    │   └── student.service.ts          ← CRUD with plain array + seed data
    │
    ├── components/
    │   └── navbar/
    │       └── navbar.component.ts     ← Navigation bar
    │
    └── pages/
        ├── home/
        │   ├── home.component.ts       ← Stats + recent students
        │   └── home.component.html
        │
        ├── students/
        │   ├── students.component.ts   ← List + search + delete
        │   └── students.component.html
        │
        ├── student-detail/
        │   ├── student-detail.component.ts   ← Detail view + GPA bar
        │   └── student-detail.component.html
        │
        └── add-student/
            ├── add-student.component.ts      ← Template-driven form
            └── add-student.component.html
```

---

## 🛠️ Tech Stack

| Tool | Version | Why |
|---|---|---|
| Angular | 16 | Framework |
| TypeScript | 5.1 | Type safety |
| CSS | Plain | Simple styling, zero config |
| FormsModule | Angular built-in | Two-way binding `[(ngModel)]` |
| Angular Router | Angular built-in | Page navigation |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
ng serve

# 3. Open browser
# → http://localhost:4200
```

---

## 📦 Build & Deploy

```bash
# Build for production
ng build --configuration production --base-href /student-management/

# Deploy to GitHub Pages
npx angular-cli-ghpages --dir=dist/student-management
```

---

## 🗺️ Routes

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/students` | Students list |
| `/students/:id` | Student detail |
| `/add` | Add new student |

---

## 👨‍💻 Author

**Mahmoud Awad Saad**  
Computer Engineering — AAST University (GPA: 3.247, Capstone: A+)  
ITI Full-Stack MEARN Trainee — Alexandria, Egypt

- 🐙 GitHub: [@mahmoud112001](https://github.com/mahmoud112001)
- 💼 LinkedIn: [Mahmoud Awad](https://www.linkedin.com/in/mahmoud-awad-795b02203/)
- 🌐 Portfolio: [JS Game Station](https://mahmoud112001.github.io/Hangman_web_project/landing/index.html)

---

## 🙏 Special Thanks

A huge thank you to **Eng. Yahia Elkosh** — our Angular & TypeScript instructor at ITI.

Your teaching style made Angular feel approachable instead of scary.  
The way you explained components, routing, and data flow from first principles gave me the confidence to build this project from scratch.  
This README wouldn't exist without your lectures. 🎯

> *ITI ICC Program — Full-Stack MEARN Track · Alexandria · 2026*
