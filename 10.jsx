
import { useState } from "react";

export default function App() {

    const [show, setShow] = useState(false);

    return (
        <div>
            <h1>Conditional Rendering</h1>

            <button onClick={() => setShow(!show)}>
                Show / Hide
            </button>

            {show && <h2>Hello! Welcome to React</h2>}
        </div>
    );
}
