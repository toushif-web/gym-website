// ========================================
// IRON FITNESS - WEBSITE JAVASCRIPT
// ========================================


// OPEN JOIN FORM
function openForm(plan) {

    const form = document.getElementById("joinForm");
    const selectedPlan = document.getElementById("selectedPlan");

    if (form && selectedPlan) {

        form.style.display = "flex";

        selectedPlan.textContent = plan;
    }
}



// CLOSE JOIN FORM
function closeForm() {

    const form = document.getElementById("joinForm");

    if (form) {

        form.style.display = "none";
    }
}



// SUBMIT JOIN FORM
function submitForm() {

    const nameInput =
        document.getElementById("memberName");

    const phoneInput =
        document.getElementById("memberPhone");

    const planElement =
        document.getElementById("selectedPlan");


    if (!nameInput || !phoneInput || !planElement) {

        alert("Form error. Please try again.");

        return;
    }


    const name = nameInput.value.trim();

    const phone = phoneInput.value.trim();

    const plan = planElement.textContent.trim();


    // CHECK EMPTY FIELDS
    if (name === "" || phone === "") {

        alert(
            "Please enter your name and mobile number."
        );

        return;
    }


    // CHECK PHONE NUMBER
    if (phone.length < 10) {

        alert(
            "Please enter a valid mobile number."
        );

        return;
    }


    // SUCCESS MESSAGE
    alert(
        "Thank you, " +
        name +
        "!\n\n" +

        "Membership Plan: " +
        plan +
        "\n\n" +

        "Your membership request has been received."
    );


    // CLEAR FORM
    nameInput.value = "";

    phoneInput.value = "";


    // CLOSE FORM
    closeForm();
}
window.addEventListener("scroll", function () {

    const sections =
        document.querySelectorAll(".section");

    sections.forEach(function (section) {

        const position =
            section.getBoundingClientRect().top;

        const screenHeight =
            window.innerHeight;

        if (position < screenHeight - 100) {

            section.classList.add("show");

        }

    });

});
window.addEventListener("scroll", function () {

    const button =
        document.getElementById("backToTop");

    if (window.scrollY > 400) {

        button.style.display = "block";

    } else {

        button.style.display = "none";

    }

});


function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}