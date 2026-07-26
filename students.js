const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const branchInput = document.getElementById("branch");
const yearInput = document.getElementById("year");

const addBtn = document.getElementById("addBtn");
const search = document.getElementById("search");
const studentTable = document.getElementById("studentTable");

// Load Students
let students = JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

// Add Student
addBtn.addEventListener("click",function(){

    const student={
        name:nameInput.value.trim(),
        roll:rollInput.value.trim(),
        branch:branchInput.value.trim(),
        year:yearInput.value.trim()
    };

    if(student.name==="" || student.roll==="" || student.branch==="" || student.year===""){
        alert("Please fill all fields");
        return;
    }

    students.push(student);

    localStorage.setItem("students",JSON.stringify(students));

    displayStudents();

    nameInput.value="";
    rollInput.value="";
    branchInput.value="";
    yearInput.value="";
});

// Display Students
function displayStudents(list=students){

    studentTable.innerHTML="";

    list.forEach(function(student,index){

        studentTable.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>${student.branch}</td>
            <td>${student.year}</td>
            <td>
                <button class="delete-btn" onclick="deleteStudent(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });

}

// Delete Student
function deleteStudent(index){

    students.splice(index,1);

    localStorage.setItem("students",JSON.stringify(students));

    displayStudents();

}

// Search Student
search.addEventListener("keyup",function(){

    const value=search.value.toLowerCase();

    const filtered=students.filter(function(student){

        return(
            student.name.toLowerCase().includes(value) ||
            student.roll.toLowerCase().includes(value) ||
            student.branch.toLowerCase().includes(value) ||
            student.year.toLowerCase().includes(value)
        );

    });

    displayStudents(filtered);

});

const backbtn = document.getElementById("backbtn");
backbtn.addEventListener("click",function(e){
    e.preventDefault();
    
    window.location.href = "dashboard.html";
});
