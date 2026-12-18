let students = [];
let editId = 0;

const apiUrl = "/api/Students";

// Page Load
window.onload = function () {
    loadStudents();
};

// Add / Update Student
async function addStudent() {
    const rawDate = document.getElementById("admissionDate").value;
    const ageValue = parseInt(document.getElementById("age").value, 10);

    const student = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        course: document.getElementById("course").value.trim(),
        age: ageValue,
        admissionDate: rawDate ? new Date(`${rawDate}T00:00:00`).toISOString() : new Date().toISOString(),
        mobileNumber: document.getElementById("mobileNumber").value.trim(),
        address: document.getElementById("address").value.trim()
    };

    let response;

    if (editId == 0) {

        response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

    } else {

        response = await fetch(`${apiUrl}/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        editId = 0;
        document.querySelector(".form-box button").innerText = "Add Student";
    }

    if (response.ok) {

        alert("Saved Successfully");

        clearForm();
        loadStudents();

    } else {

        alert("Operation Failed");

    }
}

// Load Students
async function loadStudents() {

    const response = await fetch(apiUrl);
    const data = await response.json();
    students = data;

    const tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    data.forEach(student => {

        tableBody.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>${student.age}</td>
            <td>${student.admissionDate.substring(0, 10)}</td>
            <td>${student.mobileNumber}</td>
            <td>${student.address}</td>

            <td>
                <button onclick="editStudent(${student.id})">Edit</button>
                <button onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        </tr>
        `;

    });

}

// Edit Student
async function editStudent(id) {

   // const response = await fetch(apiUrl);
    //const data = await response.json();
    const student = students.find(x => x.id == id);


    if (!student) {
        alert("Student Not Found");
        return;
    }

  
    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;
    document.getElementById("age").value = student.age;
    document.getElementById("admissionDate").value = student.admissionDate.split("T")[0];
    document.getElementById("mobileNumber").value = student.mobileNumber;
    document.getElementById("address").value = student.address;

    editId = id;

    document.querySelector(".form-box button").innerText = "Update Student";
}

// Delete Student
async function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    const response = await fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {

        alert("Student Deleted Successfully");
        loadStudents();

    } else {

        alert("Delete Failed");

    }
}

// Clear Form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";
    document.getElementById("age").value = "";
    document.getElementById("admissionDate").value = "";
    document.getElementById("mobileNumber").value = "";
    document.getElementById("address").value = "";

}
function showSectin(sectionName) {
    if (sectionName === "dashboard") {
        document.getElementById("dashboard").scrollIntoView({
            behavior: "smooth"
        });

    }
    else if (sectionName === "Students") {
        document.querySelector(".form-box").scrollIntoView({
            behavior: "smooth"
        });
    }
    else if (sectionName === "Courses") {
        alert("Courses Section is under construction.");
    }
    function LogoutUser() {
        const confirmLogout = confirm("Are you sure you want to logout?");
        if (confirmLogout) { alert("You have been logged out."); }
    }

} 
/* tetx kal
 liye code*/

const API_URL = "/api/Courses";

// Load all courses
async function loadCourses() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load courses");
        }

        const courses = await response.json();

        const table = document.getElementById("courseTable");
        table.innerHTML = "";

        courses.forEach(course => {
            table.innerHTML += `
                <tr>
                    <td>${course.courseId}</td>
                    <td>${course.courseName}</td>
                    <td>${course.description ?? ""}</td>
                    <td>${course.durationInMonths}</td>
                    <td>${course.fees}</td>
                    <td>
                        <button class="action-btn"
                            onclick="editCourse(${course.courseId})">
                            Edit
                        </button>

                        <button class="action-btn"
                            onclick="deleteCourse(${course.courseId})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        alert(error.message);
    }
}

// Add course
const courseForm = document.getElementById("courseForm");
if (courseForm) {

    courseForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const course = {
            courseName: document.getElementById("courseName").value,
            description: document.getElementById("description").value,
            durationInMonths: Number(document.getElementById("duration").value),
            fees: Number(document.getElementById("fees").value),
            isActive: true
        };

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(course)
            });

            if (!response.ok) {
                throw new Error("Failed to add course");
            }
            if (typeof loadCourses === "function") {
                await loadCourses();
            }
        } catch (error) {
            alert(error.message);
        }


        this.reset();
        loadCourses();


    });

    // Delete course
    async function deleteCourse(id) {

        if (!confirm("Are you sure you want to delete this course?")) {
            return;
        }

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            alert("Course deleted successfully!");
            loadCourses();
        } else {
            alert("Unable to delete course");
        }
    }

    // Edit course
    async function editCourse(id) {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "GET"
        });

        if (!response.ok) {
            alert("Course not found");
            return;
        }

        const course = await response.json();

        const courseName = prompt("Enter Course Name", course.courseName);
        if (courseName === null) return;

        const fees = prompt("Enter Course Fees", course.fees);
        if (fees === null) return;

        const updatedCourse = {
            courseName: courseName,
            description: course.description,
            durationInMonths: course.durationInMonths,
            fees: Number(fees),
            isActive: course.isActive
        };

        const updateResponse = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedCourse)
        });

        if (updateResponse.ok) {
            alert("Course updated successfully!");
            loadCourses();
        } else {
            alert("Unable to update course");
        }
    }

    // Logout
    function logout() {
        localStorage.removeItem("token");
        window.location.href = "login.html";
    }

    // Load courses when page opens
    loadCourses();




}