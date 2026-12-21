
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Yogeshwari's Portfolio!");

    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigating to: " + link.textContent);
        });
    });

});
