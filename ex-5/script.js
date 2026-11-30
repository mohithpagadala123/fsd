function add(a, b) {
    return a + b;
}
const subract = function (a, b) {
    return a - b;
}
const mult = (a, b) => {
    return a * b;
}
document.getElementById("btn").addEventListener("click", function () {
    document.getElementById("output").innerHTML =
        "addtion" + add(10, 5) + "<br>" +
        "sunbraction" + subract(10, 5) + "<br>" +
        "multi" + mult(10, 5);
}

);