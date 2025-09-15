const today = new Date().toLocaleDateString("en-US", {
    month: "short",  // "Feb"
    day: "2-digit",  // "20"
    year: "numeric"  // "2025"
});

// Заполняем все элементы с классом "current-date"
document.querySelectorAll(".display-3").forEach(el => {
    el.textContent = today;
});