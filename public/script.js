const form = document.getElementById("studentForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        rollNo: document.getElementById("rollNo").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        cgpa: document.getElementById("cgpa").value
    };

    const response = await fetch("/api/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    if(response.ok){
        alert("Student Added Successfully");
        form.reset();
        loadStudents();
    }else{
        alert("Error Adding Student");
    }

});

async function loadStudents(){

    const response = await fetch("/api/students");

    const students = await response.json();

    const div = document.getElementById("students");

    div.innerHTML = "";

    students.forEach(student=>{

        div.innerHTML += `
        <div class="card">
            <h3>${student.name}</h3>
            <p><b>Roll No:</b> ${student.rollNo}</p>
            <p><b>Email:</b> ${student.email}</p>
            <p><b>Department:</b> ${student.department}</p>
            <p><b>CGPA:</b> ${student.cgpa}</p>
        </div>
        `;
    });

}

loadStudents();