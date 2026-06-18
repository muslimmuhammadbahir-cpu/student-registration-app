const API =
    "http://localhost:5000";

const form =
    document.getElementById(
        "studentForm"
    );

const studentsDiv =
    document.getElementById(
        "students"
    );

loadStudents();

form.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const student = {

            name:
            document.getElementById(
                "name"
            ).value,

            email:
            document.getElementById(
                "email"
            ).value,

            course:
            document.getElementById(
                "course"
            ).value

        };

        await fetch(
            `${API}/students`,
            {
                method: "POST",
                headers: {
                    "Content-Type":
                    "application/json"
                },
                body:
                JSON.stringify(
                    student
                )
            }
        );

        form.reset();

        loadStudents();

    }
);

async function loadStudents() {

    const response =
        await fetch(
            `${API}/students`
        );

    const students =
        await response.json();

    studentsDiv.innerHTML = "";

    students.forEach(
        student => {

            studentsDiv.innerHTML +=
            `
            <div class="student">

                <h3>
                    ${student.name}
                </h3>

                <p>
                    ${student.email}
                </p>

                <p>
                    ${student.course}
                </p>

                <button
                    onclick="deleteStudent(${student.id})"
                >
                    Delete
                </button>

            </div>
            `;

        }
    );

}

async function deleteStudent(id) {

    await fetch(
        `${API}/students/${id}`,
        {
            method: "DELETE"
        }
    );

    loadStudents();

}