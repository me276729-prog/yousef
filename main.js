let studentsList = [];

class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set grade1(value) {
        if (value === "" || value < 0 || value > 100 || !Number.isFinite(Number(value))) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }
        this.#grade1 = Number(value);
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        if (value === "" || value < 0 || value > 100 || !Number.isFinite(Number(value))) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }
        this.#grade2 = Number(value);
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        if (value === "" || value < 0 || value > 100 || !Number.isFinite(Number(value))) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }
        this.#grade3 = Number(value);
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        if (value === "" || value < 0 || value > 100 || !Number.isFinite(Number(value))) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }
        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudent = document.getElementById("addStudent");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsTable = document.getElementById("studentsTable");
const studentCount = document.getElementById("studentCount");
const reportBox = document.getElementById("reportBox");

function displayStudents() {

    studentsTable.innerHTML = "";

    studentsList.forEach(student => {

        studentsTable.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.grade1}</td>
                <td>${student.grade2}</td>
                <td>${student.grade3}</td>
                <td>${student.attendance}%</td>
                <td>${student.average.toFixed(2)}</td>
            </tr>
        `;

    });

    studentCount.textContent = `${studentsList.length} طالب`;
}

addStudent.onclick = function () {

    try {

        errorBox.classList.add("d-none");
        reportBox.innerHTML = "";

        const name = studentName.value.trim();

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const student = new Student(
            name,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {

        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");

    }
};

mercyBtn.onclick = function () {

    const strugglingStudents = studentsList.filter(student => {
        return student.average >= 40 && student.average <= 49;
    });

    const newAverages = strugglingStudents.map(student => {
        return student.average + 5;
    });

    const total = newAverages.reduce((sum, average) => {
        return sum + average;
    }, 0);

    const generalAverage = strugglingStudents.length > 0
        ? total / strugglingStudents.length
        : 0;

    if (strugglingStudents.length === 0) {

        reportBox.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون حالياً.
            </div>
        `;

        return;
    }

    const names = strugglingStudents.map(student => {
        return `<li>${student.name} - المتوسط قبل الرأفة: ${student.average.toFixed(2)} - بعد الرأفة: ${(student.average + 5).toFixed(2)}</li>`;
    }).join("");

    reportBox.innerHTML = `
        <div class="report-card">
            <h5>التقرير النهائي للجنة الرأفة</h5>

            <p>
                عدد الطلاب المتعثرين:
                <strong>${strugglingStudents.length}</strong>
            </p>

            <h6>أسماء الطلاب:</h6>

            <ul>
                ${names}
            </ul>

            <hr>

            <p>
                المتوسط العام بعد الرأفة:
                <strong>${generalAverage.toFixed(2)}</strong>
            </p>
        </div>
    `;

};