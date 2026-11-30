// Button Click Event
document.getElementById("btn").addEventListener("click", function () {
    document.getElementById("output").innerHTML = "Button Clicked!";
});

// Mouse Event
document.getElementById("mouse").addEventListener("mouseover", function () {
    document.getElementById("output").innerHTML = "Mouse Over Event!";
});

// Keyboard Event
document.getElementById("key").addEventListener("keydown", function () {
    document.getElementById("output").innerHTML = "Key Pressed!";
});