
import { useState } from "react";

export default function App() {

    const [roll, setRoll] = useState("");
    const [name, setName] = useState("");

    const [m1, setM1] = useState("");
    const [m2, setM2] = useState("");
    const [m3, setM3] = useState("");
    const [m4, setM4] = useState("");
    const [m5, setM5] = useState("");

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [editId, setEditId] = useState(null);
    const [report, setReport] = useState(null);

    // Calculate total marks
    function calculateTotal(a, b, c, d, e) {
        return a + b + c + d + e;
    }

    // Calculate percentage
    function calculatePercentage(total) {
        return total / 5;
    }

    // Calculate grade
    function calculateGrade(percentage) {
        if (percentage >= 90) return "A";
        else if (percentage >= 80) return "B";
        else if (percentage >= 70) return "C";
        else if (percentage >= 60) return "D";
        else if (percentage >= 40) return "E";
        else return "Fail";
    }

    // Handle form submission
    function handleSubmit(e) {
        e.preventDefault();

        if (!roll || !name || !m1 || !m2 || !m3 || !m4 || !m5) {
            alert("Please fill all fields");
            return;
        }

        const marks = [m1, m2, m3, m4, m5].map(Number);

        if (marks.some(mark => mark < 0 || mark > 100)) {
            alert("Marks must be between 0 and 100");
            return;
        }

        const total = calculateTotal(...marks);
        const percentage = calculatePercentage(total);
        const grade = calculateGrade(percentage);

        const student = {
            id: editId !== null ? editId : Date.now(),
            roll,
            name,
            marks,
            total,
            percentage,
            grade
        };

        if (editId !== null) {
            setStudents(students.map(s =>
                s.id === editId ? student : s
            ));
            setEditId(null);
        } else {
            setStudents([...students, student]);
        }

        setRoll("");
        setName("");
        setM1("");
        setM2("");
        setM3("");
        setM4("");
        setM5("");
    }

    // Edit student
    function editStudent(s) {
        setRoll(s.roll);
        setName(s.name);
        setM1(s.marks[0]);
        setM2(s.marks[1]);
        setM3(s.marks[2]);
        setM4(s.marks[3]);
        setM5(s.marks[4]);
        setEditId(s.id);
    }

    // Delete student
    function deleteStudent(id) {
        setStudents(students.filter(s => s.id !== id));

        if (report && report.id === id) {
            setReport(null);
        }
    }

    // Search students
    const filteredStudents = students.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.roll.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>

            <h1>Student Result Management</h1>

            <h2>Student Details</h2>

            <form onSubmit={handleSubmit}>

                <p>Roll Number:</p>
                <input
                    value={roll}
                    onChange={e => setRoll(e.target.value)}
                />

                <p>Student Name:</p>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                <h3>Enter Five Subject Marks</h3>

                <p>Subject 1:</p>
                <input type="number" value={m1}
                    onChange={e => setM1(e.target.value)} />

                <p>Subject 2:</p>
                <input type="number" value={m2}
                    onChange={e => setM2(e.target.value)} />

                <p>Subject 3:</p>
                <input type="number" value={m3}
                    onChange={e => setM3(e.target.value)} />

                <p>Subject 4:</p>
                <input type="number" value={m4}
                    onChange={e => setM4(e.target.value)} />

                <p>Subject 5:</p>
                <input type="number" value={m5}
                    onChange={e => setM5(e.target.value)} />

                <br /><br />

                <button type="submit">
                    {editId !== null ? "Update" : "Submit"}
                </button>

            </form>

            <hr />

            <h2>Student Results</h2>

            <p>Search by Name or Roll Number:</p>

            <input
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            {filteredStudents.map(s => (
                <div key={s.id}>

                    <p>Roll Number: {s.roll}</p>
                    <p>Name: {s.name}</p>
                    <p>Total Marks: {s.total}</p>
                    <p>Percentage: {s.percentage}%</p>
                    <p>Grade: {s.grade}</p>

                    <button onClick={() => editStudent(s)}>
                        Edit
                    </button>

                    <button onClick={() => deleteStudent(s.id)}>
                        Delete
                    </button>

                    <button onClick={() => setReport(s)}>
                        View Report
                    </button>

                    <hr />

                </div>
            ))}

            {report && (
                <div>

                    <h2>Student Result Report</h2>

                    <p>Roll Number: {report.roll}</p>
                    <p>Name: {report.name}</p>

                    <p>Subject 1: {report.marks[0]}</p>
                    <p>Subject 2: {report.marks[1]}</p>
                    <p>Subject 3: {report.marks[2]}</p>
                    <p>Subject 4: {report.marks[3]}</p>
                    <p>Subject 5: {report.marks[4]}</p>

                    <p>Total Marks: {report.total} / 500</p>
                    <p>Percentage: {report.percentage}%</p>
                    <p>Grade: {report.grade}</p>

                    <button onClick={() => window.print()}>
                        Print Result
                    </button>

                    <button onClick={() => setReport(null)}>
                        Close Report
                    </button>

                </div>
            )}

        </div>
    );
}
