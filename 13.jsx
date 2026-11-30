
export default function App() {

    const students = [
        { name: "Mohith", rollNo: "101", course: "CSE" },
        { name: "Rahul", rollNo: "102", course: "ECE" },
        { name: "Priya", rollNo: "103", course: "CSE" },
        { name: "Anjali", rollNo: "104", course: "IT" }
    ];

    return (
        <div>
            <h1>Student Details</h1>

            {students.map((student, index) => (
                <div key={index}>
                    <h3>Name: {student.name}</h3>
                    <p>Roll No: {student.rollNo}</p>
                    <p>Course: {student.course}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}
