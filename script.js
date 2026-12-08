var marks = +prompt("Enter your marks");

if (marks >= 90 && marks <= 100) {
    alert("Grade: A+");
}
else if (marks >= 75 && marks < 90) {

    var stream = prompt("Enter your stream").toLowerCase();

    if (stream == "science") {
        alert("Grade: A");
    }
    else if (stream == "arts") {
        alert("Grade: B");
    }
    else {
        alert("Invalid Stream");
    }

}
else if (marks >= 50 && marks < 75) {
    alert("Grade: C");
}
else if (marks >= 0 && marks < 50) {
    alert("Fail");
}
else {
    alert("Invalid Marks");
}