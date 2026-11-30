import { useState } from "react"
export function App() {
const [count, setCount] = useState(0);
return (
<div>
    <h1>Counter</h1>
    <h1>{count}</h1>
    <button onClick={()=> setCount(count + 1)}>Increment</button>
</div>
);
}
export default App;