function showMenu() {
    let menu = document.getElementById("menu");
    let button = document.getElementById("menuButton");

    if (menu.style.display === "none") {
        menu.style.display = "block";
        button.textContent = "Hide Menu";
    } else {
        menu.style.display = "none";
        button.textContent = "View Menu";
    }
}