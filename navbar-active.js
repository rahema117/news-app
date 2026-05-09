
const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".navbar .nav-link");

navLinks.forEach(link => {
  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});