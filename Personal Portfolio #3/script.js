// Hamburger menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Navbar scroll effect (shrink + glow)
window.addEventListener("scroll", () => {
  const header = document.querySelector(".nav-header");
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 0 20px #899BCD";
    header.style.backdropFilter = "blur(15px)";
  } else {
    header.style.boxShadow = "none";
    header.style.backdropFilter = "blur(10px)";
  }
});
