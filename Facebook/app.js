// document.getElementById('registrationForm').addEventListener('submit', function (event) {
//     event.preventDefault();
//     var name = document.getElementById('name').value;
//     var id = document.getElementById('id').value;
//     var className = document.getElementById('class').value;
//     var rollNumber = document.getElementById('rollNumber').value;
//     if (name.trim() === '' || id.trim() === '' || className.trim() === '' || rollNumber.trim() === '') {
//         showMessage('Please fill in all fields', 'error');
//     } else {
//         // Here you can perform further validation or submit the form data to a server
//         showMessage('Registration successful', 'success');
//         // Clear form fields
//         document.getElementById('name').value = '';
//         document.getElementById('id').value = '';
//         document.getElementById('class').value = '';
//         document.getElementById('rollNumber').value = '';
//     }
// });

// function showMessage(message, type) {
//     var messageDiv = document.getElementById('message');
//     messageDiv.textContent = message;
//     messageDiv.className = type;
// }


// script.js

document.addEventListener('DOMContentLoaded', function () {
    const studentForm = document.getElementById('studentForm');
    const displaySection = document.getElementById('displaySection');

    // Load existing student records from local storage
    let students = JSON.parse(localStorage.getItem('students')) || [];

    // Display existing student records
    function displayStudents() {
        displaySection.innerHTML = '';
        students.forEach(student => {
            const studentDiv = document.createElement('div');
            studentDiv.innerHTML = `
                <p><strong>Name:</strong> ${student.studentName}</p>
                <p><strong>Student ID:</strong> ${student.studentID}</p>
                <p><strong>Email:</strong> ${student.email}</p>
                <p><strong>Contact No.:</strong> ${student.contactNo}</p>
                <button class="edit" data-id="${student.studentID}">Edit</button>
                <button class="delete" data-id="${student.studentID}">Delete</button>
            `;
            displaySection.appendChild(studentDiv);
        });
    }

    // Add new student record
    studentForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(studentForm);
        const newStudent = {
            studentName: formData.get('studentName'),
            studentID: formData.get('studentID'),
            email: formData.get('email'),
            contactNo: formData.get('contactNo')
        };

        if (!students.some(student => student.studentID === newStudent.studentID)) {
            students.push(newStudent);
            localStorage.setItem('students', JSON.stringify(students));
            displayStudents();
            studentForm.reset();
        } else {
            alert('Student ID already exists!');
        }
    });

    // Edit existing student record
    displaySection.addEventListener('click', function (event) {
        if (event.target.classList.contains('edit')) {
            const studentID = event.target.dataset.id;
            const studentToEdit = students.find(student => student.studentID === studentID);
            if (studentToEdit) {
                studentForm.studentName.value = studentToEdit.studentName;
                studentForm.studentID.value = studentToEdit.studentID;
                studentForm.email.value = studentToEdit.email;
                studentForm.contactNo.value = studentToEdit.contactNo;
                students = students.filter(student => student.studentID !== studentID);
                localStorage.setItem('students', JSON.stringify(students));
                displayStudents();
            }
        }
    });

    // Delete existing student record
    displaySection.addEventListener('click', function (event) {
        if (event.target.classList.contains('delete')) {
            const studentID = event.target.dataset.id;
            students = students.filter(student => student.studentID !== studentID);
            localStorage.setItem('students', JSON.stringify(students));
            displayStudents();
        }
    });

    // Display existing students on page load
    displayStudents();
});
