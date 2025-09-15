const menuToggle = document.getElementById("menu-toggle");
const closeMenu = document.getElementById("close-menu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const dropdownToggle = document.getElementById("dropdown-toggle");
const dropdown = dropdownToggle.parentElement;
const body = document.getElementById('body')
const headerLogo = document.getElementById('headerInfo')

menuToggle.addEventListener("click", function () {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    body.classList.add('no-scroll')
    headerLogo.classList.add("active");

});

closeMenu.addEventListener("click", function () {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    body.classList.remove('no-scroll')
    headerLogo.classList.remove("active");
});

overlay.addEventListener("click", function () {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    body.classList.remove('no-scroll')
    headerLogo.classList.remove("active");
});

dropdownToggle.addEventListener("click", function (e) {
    e.preventDefault();
    dropdown.classList.toggle("active");
});