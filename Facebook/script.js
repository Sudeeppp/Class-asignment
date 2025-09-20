// document.addEventListener("DOMContentLoaded", function () {
//     const registrationForm = document.getElementById('registrationForm');
//     const output = document.getElementById('output');
//     const submitButton = document.getElementById('submitButton');

//     function renderOutput() {
//         let students = JSON.parse(localStorage.getItem('students')) || [];
//         output.innerHTML = '<h2>Student Details</h2>';
//         students.forEach(function (student, index) {
//             output.innerHTML += `
//         <div class="student">
//           <p><strong>Name:</strong> ${student.name}</p>
//           <p><strong>ID:</strong> ${student.id}</p>
//           <p><strong>Class:</strong> ${student.class}</p>
//           <p><strong>Roll No:</strong> ${student.rollno}</p>
//           <button class="editButton" data-index="${index}">Edit</button>
//           <button class="deleteButton" data-index="${index}">Delete</button>
//         </div>
//       `;
//         });
//     }

//     registrationForm.addEventListener('submit', function (event) {
//         event.preventDefault();
//         const formData = new FormData(event.target);
//         const student = {
//             name: formData.get('name'),
//             id: formData.get('id'),
//             class: formData.get('class'),
//             rollno: formData.get('rollno')
//         };
//         let students = JSON.parse(localStorage.getItem('students')) || [];
//         students.push(student);
//         localStorage.setItem('students', JSON.stringify(students));
//         renderOutput();
//         registrationForm.reset();
//     });

//     output.addEventListener('click', function (event) {
//         if (event.target.classList.contains('deleteButton')) {
//             const index = event.target.dataset.index;
//             let students = JSON.parse(localStorage.getItem('students')) || [];
//             students.splice(index, 1);
//             localStorage.setItem('students', JSON.stringify(students));
//             renderOutput();
//         }
//         if (event.target.classList.contains('editButton')) {
//             const index = event.target.dataset.index;
//             let students = JSON.parse(localStorage.getItem('students')) || [];
//             const student = students[index];
//             registrationForm.elements['name'].value = student.name;
//             registrationForm.elements['id'].value = student.id;
//             registrationForm.elements['class'].value = student.class;
//             registrationForm.elements['rollno'].value = student.rollno;
//             students.splice(index, 1);
//             localStorage.setItem('students', JSON.stringify(students));
//             renderOutput();
//         }
//     });

//     renderOutput();
// });



// document.addEventListener("DOMContentLoaded", function () {
//     const registrationForm = document.getElementById('registrationForm');
//     const studentRecords = document.getElementById('studentRecords');

//     function renderStudentRecords() {
//         let students = JSON.parse(localStorage.getItem('students')) || [];
//         studentRecords.innerHTML = '';
//         students.forEach(function (student, index) {
//             const studentDiv = document.createElement('div');
//             studentDiv.classList.add('student');
//             studentDiv.innerHTML = `
//         <p><strong>Name:</strong> ${student.name}</p>
//         <p><strong>ID:</strong> ${student.id}</p>
//         <p><strong>Email:</strong> ${student.email}</p>
//         <p><strong>Contact No.:</strong> ${student.contactNo}</p>
//         <button class="editButton" data-index="${index}">Edit</button>
//         <button class="deleteButton" data-index="${index}">Delete</button>
//       `;
//             studentRecords.appendChild(studentDiv);
//         });
//     }

//     registrationForm.addEventListener('submit', function (event) {
//         event.preventDefault();
//         const formData = new FormData(event.target);
//         const student = {
//             name: formData.get('studentName'),
//             id: formData.get('studentID'),
//             email: formData.get('email'),
//             contactNo: formData.get('contactNo')
//         };
//         let students = JSON.parse(localStorage.getItem('students')) || [];
//         students.push(student);
//         localStorage.setItem('students', JSON.stringify(students));
//         renderStudentRecords();
//         registrationForm.reset();
//     });

//     studentRecords.addEventListener('click', function (event) {
//         if (event.target.classList.contains('deleteButton')) {
//             const index = event.target.dataset.index;
//             let students = JSON.parse(localStorage.getItem('students')) || [];
//             students.splice(index, 1);
//             localStorage.setItem('students', JSON.stringify(students));
//             renderStudentRecords();
//         }
//         if (event.target.classList.contains('editButton')) {
//             const index = event.target.dataset.index;
//             let students = JSON.parse(localStorage.getItem('students')) || [];
//             const student = students[index];
//             registrationForm.elements['studentName'].value = student.name;
//             registrationForm.elements['studentID'].value = student.id;
//             registrationForm.elements['email'].value = student.email;
//             registrationForm.elements['contactNo'].value = student.contactNo;
//             students.splice(index, 1);
//             localStorage.setItem('students', JSON.stringify(students));
//             renderStudentRecords();
//         }
//     });

//     renderStudentRecords();
// });



document.addEventListener("DOMContentLoaded", function () {
    const registrationForm = document.getElementById('registrationForm');
    const studentRecords = document.getElementById('studentRecords');

    function renderStudentRecords() {
        let students = JSON.parse(localStorage.getItem('students')) || [];
        studentRecords.innerHTML = '';
        students.forEach(function (student, index) {
            const studentDiv = document.createElement('div');
            studentDiv.classList.add('student');
            studentDiv.innerHTML = `
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>ID:</strong> ${student.id}</p>
        <p><strong>Email:</strong> ${student.email}</p>
        <p><strong>Contact No.:</strong> ${student.contactNo}</p>
        <button class="editButton" data-index="${index}">Edit</button>
        <button class="deleteButton" data-index="${index}">Delete</button>
      `;
            studentRecords.appendChild(studentDiv);
        });
    }

    registrationForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const student = {
            name: formData.get('studentName'),
            id: formData.get('studentID'),
            email: formData.get('email'),
            contactNo: formData.get('contactNo')
        };
        let students = JSON.parse(localStorage.getItem('students')) || [];
        students.push(student);
        localStorage.setItem('students', JSON.stringify(students));
        renderStudentRecords();
        registrationForm.reset();
    });

    studentRecords.addEventListener('click', function (event) {
        if (event.target.classList.contains('deleteButton')) {
            const index = event.target.dataset.index;
            let students = JSON.parse(localStorage.getItem('students')) || [];
            students.splice(index, 1);
            localStorage.setItem('students', JSON.stringify(students));
            renderStudentRecords();
        }
        if (event.target.classList.contains('editButton')) {
            const index = event.target.dataset.index;
            let students = JSON.parse(localStorage.getItem('students')) || [];
            const student = students[index];
            registrationForm.elements['studentName'].value = student.name;
            registrationForm.elements['studentID'].value = student.id;
            registrationForm.elements['email'].value = student.email;
            registrationForm.elements['contactNo'].value = student.contactNo;
            students.splice(index, 1);
            localStorage.setItem('students', JSON.stringify(students));
            renderStudentRecords();
        }
    });

    renderStudentRecords();
});
