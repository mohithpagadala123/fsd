
import { useState } from "react";

export default function App() {

    const [roll, setRoll] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [branch, setBranch] = useState("");

    const [students, setStudents] = useState([]);

    function handleSubmit(e) {
        e.preventDefault();

        if (!roll || !name || !email || !branch) {
            alert("Please fill all fields");
            return;
        }

        const student = {
            roll, name, email, branch
        };

        setStudents([...students, student]);

        setRoll("");
        setName("");
        setEmail("");
        setBranch("");

    }

    return (
        <div>
            <h1>Student Registration</h1>

            <form onSubmit={handleSubmit}>

                <p>Roll Number:</p>
                <input value={roll} onChange={(e) => setRoll(e.target.value)} />
                <br /><br />

                <p>Name:</p>
                <input value={name} onChange={(e) => setName(e.target.value)} />
                <br /><br />

                <p>Email:</p>
                <input value={email} onChange={(e) => setEmail(e.target.value)} />
                <br /><br />

                <p>Branch:</p>
                <input value={branch} onChange={(e) => setBranch(e.target.value)} />
                <br /><br />

                <button type="submit">Register</button>

            </form>

            <h2>Registered Students</h2>

            {students.map((s, index) => (
                <div key={index}>
                    <p>Roll Number: {s.roll}</p>
                    <p>Name: {s.name}</p>
                    <p>Email: {s.email}</p>
                    <p>Branch: {s.branch}</p>
                    <hr />
                </div>
            ))}

        </div>
    );
}
