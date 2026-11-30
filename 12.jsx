
import { useState } from "react";

export default function App() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        alert(
            "Name: " + name +
            "\nEmail: " + email +
            "\nCourse: " + course
        );
    };

    return (
        <div>
            <h1>Student Form</h1>

            <form onSubmit={handleSubmit}>

                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <label>Course:</label>
                <input
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                />

                <br /><br />

                <button type="submit">Submit</button>

            </form>
        </div>
    );
}
