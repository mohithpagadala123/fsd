import { useState } from "react";

export default function App() {
const [message, setMessage] = useState("Hello");

function handleClick() {
setMessage("Button Clicked!");
}

return (
<div>
    <h1>{message}</h1>

    <button onClick={handleClick}>
        Click Me
    </button>
</div>
);
}