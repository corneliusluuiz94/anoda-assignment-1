  // Data structure: Array to store student objects
        let students = [];
        let nextId = 1;

        // Load data from localStorage on page load
        function loadFromLocalStorage() {
            const savedData = localStorage.getItem('studentGrades');
            if (savedData) {
                const parsed = JSON.parse(savedData);
                students = parsed.students || [];
                nextId = parsed.nextId || 1;
            }
        }

        // Save data to localStorage
        function saveToLocalStorage() {
            localStorage.setItem('studentGrades', JSON.stringify({
                students: students,
                nextId: nextId
            }));
        }

        // Show error message
        function showError(message) {
            const errorDiv = document.getElementById('errorMessage');
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            setTimeout(() => {
                errorDiv.style.display = 'none';
            }, 3000);
        }

        // Validate input
        function validateInput(name, grade) {
            if (name.trim() === '') {
                showError('Student name cannot be empty!');
                return false;
            }

            if (isNaN(grade) || grade < 0 || grade > 100) {
                showError('Grade must be a number between 0 and 100!');
                return false;
            }

            return true;
        }

        // Calculate average grade
        function calculateAverage() {
            if (students.length === 0) return 0;
            
            const sum = students.reduce((total, student) => total + student.grade, 0);
            return (sum / students.length).toFixed(2);
        }

        // Update average display
        function updateAverageDisplay() {
            const averageElement = document.getElementById('averageGrade');
            const average = calculateAverage();
            averageElement.textContent = students.length > 0 ? average : '--';
        }

        // Render student table
        function renderStudents() {
            const container = document.getElementById('studentTableContainer');
            
            if (students.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <p>No students added yet. Add your first student above!</p>
                    </div>
                `;
                return;
            }

            const average = parseFloat(calculateAverage());
            
            let tableHTML = `
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Grade</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            students.forEach(student => {
                const isAboveAverage = student.grade > average;
                const rowClass = isAboveAverage ? 'above-average' : '';
                
                tableHTML += `
                    <tr class="${rowClass}">
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>${student.grade}</td>
                        <td>
                            <button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });

            tableHTML += `
                    </tbody>
                </table>
            `;

            container.innerHTML = tableHTML;
        }

        // Add student
        function addStudent() {
            const nameInput = document.getElementById('studentName');
            const gradeInput = document.getElementById('studentGrade');
            
            const name = nameInput.value;
            const grade = parseFloat(gradeInput.value);

            // Validate input
            if (!validateInput(name, grade)) {
                return;
            }

            // Create student object
            const student = {
                id: nextId++,
                name: name.trim(),
                grade: grade
            };

            // Add to array
            students.push(student);

            // Save to localStorage
            saveToLocalStorage();

            // Update UI
            renderStudents();
            updateAverageDisplay();

            // Clear inputs
            nameInput.value = '';
            gradeInput.value = '';
            nameInput.focus();
        }

        // Delete student
        function deleteStudent(id) {
            // Find index and remove from array
            const index = students.findIndex(student => student.id === id);
            if (index !== -1) {
                students.splice(index, 1);
                
                // Save to localStorage
                saveToLocalStorage();
                
                // Update UI
                renderStudents();
                updateAverageDisplay();
            }
        }

        // Event listeners
        document.getElementById('addStudentBtn').addEventListener('click', addStudent);

        // Allow Enter key to add student
        document.getElementById('studentName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addStudent();
        });

        document.getElementById('studentGrade').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addStudent();
        });

        // Initialize app
        loadFromLocalStorage();
        renderStudents();
        updateAverageDisplay();