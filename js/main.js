/* Fixed header */
let header = document.getElementById("header");
let scrollPosition = 50;
window.addEventListener("scroll", () => {
    if (window.scrollY > scrollPosition)
        header.classList.add("fixed");
    else
        header.classList.remove("fixed");
});