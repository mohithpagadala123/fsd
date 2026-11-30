const button = document.getElementById("btn");

button.addEventListener("click", function () {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let add = a + b;
    let sub = a - b;
    document.getElementById("output").innerHTML =
        "Addition: " + add + "<br>" +
        "Subtraction: " + sub;
});