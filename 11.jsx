
export default function App() {

    const str1 = 'Hello from Single Quotes';
    const str2 = "Hello from Double Quotes";
    const str3 = `Hello from Template Literals`;

    return (
        <div>
            <h1>JavaScript String Literals</h1>

            <p>{str1}</p>
            <p>{str2}</p>
            <p>{str3}</p>
        </div>
    );
}
