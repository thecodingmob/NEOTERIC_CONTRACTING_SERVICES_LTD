const menubar = document.getElementById("menu");
const nav = document.getElementById("navLinks");

menubar.addEventListener("click", () => {
  const icon = menubar.querySelector("i");
  icon.classList.toggle("fa-times");
  icon.classList.toggle("fa-bars");
  nav.classList.toggle("open");
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.25 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

