let i = document.querySelector(".scroll-to-top i");

document.querySelectorAll(".delete").forEach(function (btn) {
  btn.onclick = function () {
    if (confirm("Are you sure you want to delete this task ?")) {
      btn.parentElement.remove();
    }
  };
});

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
