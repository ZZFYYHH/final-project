const themeButton = document.querySelector("#theme-toggle");
const page = document.querySelector("body");

function changeTheme() {

    page.classList.toggle("light-mode");

    if (page.classList.contains("light-mode")) {
        themeButton.textContent = "Dark Mode";
    } else {
        themeButton.textContent = "Light Mode";
    }

}

themeButton.addEventListener("click", changeTheme);