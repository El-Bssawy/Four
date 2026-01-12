let i = document.querySelector(".scroll-to-top i");

// Scroll To Top Button
window.onscroll = function () {
  if (scrollY >= 600) {
    i.style.cssText = `
      right: 20px; opacity: 1;
      `;
  } else {
    i.style.cssText = `
      right: -40px;
      opacity: 0;
      `;
  }
};
i.onclick = function () {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove")) {
    e.preventDefault();
    let confirmDelete = confirm("Are you sure you want to delete this task ?");
    if (confirmDelete) {
      e.target.closest(".friend").remove();
    }
  }
});
