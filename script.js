// 1. Filter Menu Items by Category on menu.html
function filterMenu(category, clickedButton) {
    var rows = document.getElementsByClassName("menu-row");

    for (var i = 0; i < rows.length; i++) {
        if (category === "all") {
            rows[i].style.display = "";
        } else if (rows[i].classList.contains(category)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }

    var buttons = document.getElementsByClassName("filter-btn");
    for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove("active-btn");
    }
    clickedButton.classList.add("active-btn");
}

// 2. Handle Contact / Inquiry Form Submission on contact.html
function handleFormSubmit(event) {
    event.preventDefault();

    var name = document.getElementById("guest-name").value;
    var phone = document.getElementById("guest-phone").value;
    var type = document.getElementById("inquiry-type").value;

    var confirmationBox = document.getElementById("form-confirmation");
    confirmationBox.style.display = "block";
    confirmationBox.innerHTML =
        "<strong>Thank you, " + name + "!</strong><br>" +
        "We have received your <em>" + type + "</em> inquiry. " +
        "Our team at Cafe Baithak will reach out to you shortly at <strong>" + phone + "</strong>.";

    document.getElementById("inquiry-form").reset();
}
