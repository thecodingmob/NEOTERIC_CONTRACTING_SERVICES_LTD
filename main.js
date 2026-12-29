const menubar = document.getElementById("menu");
const nav = document.getElementById("navLinks");
const scrollers = document.querySelectorAll(".scroller");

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

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach((scroller) => {
    scroller.setAttribute("data-animated", true);

    const scrollerInner = scroller.querySelector(".scroller__inner");

    const scrollerContent = Array.from(scrollerInner.children);

    scrollerContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);

      scrollerInner.appendChild(duplicatedItem);
    });
  });
}
