function changeText() {

    document.getElementById("heading").innerHTML = "ID Selector Used";

    document.getElementsByClassName("message")[0].innerHTML = "Class Selector Used";

    document.getElementsByTagName("p")[1].innerHTML = "Tag Selector Used";

    document.querySelector(".message").style.color = "red";

    document.querySelectorAll(".message")[1].style.color = "blue";

}