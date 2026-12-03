const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

fadeElements.forEach((element) => {
  observer.observe(element);
});

const btnNav = document.querySelector(".btn-mobile-nav");
const navbar = document.querySelector(".navbar");

btnNav.addEventListener("click", function () {
  navbar.classList.toggle("nav-open");
});
