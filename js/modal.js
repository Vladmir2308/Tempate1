const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeModal = document.querySelector(".close");

document.querySelectorAll(".w-dyn-item").forEach(item => {
    item.addEventListener("click", function () {
        const postId = this.getAttribute("data-id");
        const fullContent = document.getElementById("post-content-" + postId).innerHTML;

        modalBody.innerHTML = fullContent;
        modal.classList.add("show"); // Вместо display меняем класс
    });
});

closeModal.addEventListener("click", function () {
    modal.classList.remove("show");
});

window.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});
