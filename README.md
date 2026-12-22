# Student Grade Tracker

## Project Overview

The **Student Grade Tracker** is a simple web application built with HTML, CSS, and JavaScript. It allows users to manage student records, add student names and grades, calculate the average grade, and remove students from the list.

The application demonstrates the use of JavaScript arrays and objects, DOM manipulation, event handling, and localStorage.

## Features

- **Add Students:** Add students with their names and grades.
- **Display Students:** Dynamically display all registered students in a table.
- **Calculate Average:** Automatically calculate and display the average grade.
- **Delete Students:** Remove individual students from the list.
- **Input Validation:** Ensure student names are not empty and grades are between 0 and 100.
- **Data Persistence:** Save student records in browser localStorage.
- **Above-Average Highlighting:** Highlight students whose grades are above the class average.

## Technologies Used

- HTML5 – Application structure.
- CSS3 – Styling and layout.
- JavaScript – Application logic, DOM manipulation, and event handling.
- Browser localStorage – Persistent storage of student records.
- Mermaid – Architectural diagram.

## Project Structure

```text
student-grade-tracker/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## System Architecture

The application follows a simple client-side architecture. HTML provides the structure, CSS handles presentation, and JavaScript manages student data and application functionality.

### Architectural Diagram

```mermaid
flowchart TD
    A["User"] --> B["Web Browser"]
    B --> C["index.html"]
    C --> D["style.css"]
    C --> E["script.js"]

    E --> F["Student Array"]
    F --> G["Student Objects"]
    E --> H["DOM Manipulation"]
    H --> I["Students Table"]
    H --> J["Average Grade"]
    H --> K["Above-Average Highlighting"]

    E --> L["localStorage"]
    L --> F

    M["Add Student Event"] --> E
    N["Delete Student Event"] --> E
    O["Input Validation"] --> E
```

## How the Application Works

1. The user enters a student's name and grade into the form.
2. JavaScript validates the submitted information.
3. A student object containing an ID, name, and grade is created.
4. The student object is added to the students array.
5. The DOM is updated to display the student in the table.
6. The average grade is recalculated automatically.
7. Student records are saved in localStorage.
8. When a student is deleted, the array and displayed table are updated, and the average is recalculated.

## Data Structure

Student information is stored in an array of objects.

Example:

```javascript
let students = [
    {
        id: 1,
        name: "John",
        grade: 85
    },
    {
        id: 2,
        name: "Mary",
        grade: 90
    }
];
```

Each student object contains:

- `id`: A unique student identifier.
- `name`: The student's name.
- `grade`: The student's score between 0 and 100.

## Average Grade Calculation

The application uses JavaScript's `reduce()` method to calculate the total grades and divides the result by the number of students.

```javascript
const total = students.reduce(
    (sum, student) => sum + student.grade, 0
);

const average = total / students.length;
```

## Input Validation

The application checks that:

- The student name is not empty.
- The grade is a valid number.
- The grade is not less than 0.
- The grade is not greater than 100.

Invalid inputs display an error message.

## How to Run the Project

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project directory:

```bash
cd student-grade-tracker
```

3. Open `index.html` in your web browser.

You can also use the Live Server extension in Visual Studio Code to run the application.

## Learning Objectives

This project demonstrates practical understanding of:

- JavaScript arrays and objects.
- DOM manipulation.
- JavaScript event listeners.
- Array methods such as `push()`, `filter()`, and `reduce()`.
- Form handling and input validation.
- Browser localStorage.
- Basic frontend application architecture.

## Author

Student Grade Tracker – JavaScript Practical Project.
