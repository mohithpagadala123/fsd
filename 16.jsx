
import { useState } from "react";

export default function App() {

    const events = [
        "Technical Fest",
        "Coding Competition",
        "Dance Competition",
        "Singing Competition",
        "Sports Meet"
    ];

    const [name, setName] = useState("");
    const [roll, setRoll] = useState("");
    const [branch, setBranch] = useState("");
    const [event, setEvent] = useState("");
    const [email, setEmail] = useState("");

    const [registrations, setRegistrations] = useState([]);

    function handleSubmit(e) {
        e.preventDefault();

        if (!name || !roll || !branch || !event || !email) {
            alert("Please fill all fields");
            return;
        }

        const student = {
            name,
            roll,
            branch,
            event,
            email
        };

        setRegistrations([...registrations, student]);

        alert("Registration Successful!");

        setName("");
        setRoll("");
        setBranch("");
        setEvent("");
        setEmail("");
    }

    return (
        <div>

            <h1>College Event Registration</h1>

            <h2>Home Page - College Events</h2>

            {events.map((item, index) => (
                <p key={index}>{item}</p>
            ))}

            <hr />

            <h2>Event Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <p>Student Name:</p>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <p>Roll Number:</p>
                <input
                    value={roll}
                    onChange={(e) => setRoll(e.target.value)}
                />

                <p>Branch:</p>
                <input
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                />

                <p>Event Name:</p>
                <select
                    value={event}
                    onChange={(e) => setEvent(e.target.value)}
                >
                    <option value="">Select Event</option>

                    {events.map((item, index) => (
                        <option key={index} value={item}>
                            {item}
                        </option>
                    ))}

                </select>

                <p>Email:</p>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

            <h2>Registered Students</h2>

            {registrations.map((s, index) => (
                <div key={index}>
                    <p>Name: {s.name}</p>
                    <p>Roll Number: {s.roll}</p>
                    <p>Branch: {s.branch}</p>
                    <p>Event: {s.event}</p>
                    <p>Email: {s.email}</p>
                    <hr />
                </div>
            ))}

        </div>
    );
}
