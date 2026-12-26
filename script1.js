function addStudent() {

    let name = document.getElementById("name").value;

    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = "Name: " + name + " | Roll No: " + roll;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
}