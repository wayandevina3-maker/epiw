// Hamburger menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
});

// Nav shadow on scroll
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// Active nav indicator — scroll-spy
var sections = document.querySelectorAll("section[id]");
var navItems = document.querySelectorAll(".nav-links a[href^='#']");

var sectionObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navItems.forEach(function (link) {
          link.classList.remove("active");
        });
        var active = document.querySelector(
          ".nav-links a[href='#" + entry.target.id + "']",
        );
        if (active) active.classList.add("active");
      }
    });
  },
  { threshold: 0.5 },
);

sections.forEach(function (section) {
  sectionObserver.observe(section);
});

// ── Card Entrance Animation (replays each time card re-enters viewport) ──
var cardObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      } else {
        entry.target.classList.remove("is-visible");
      }
    });
  },
  { threshold: 0.12 },
);

// Assign stagger delays per group, then observe
var cardGroups = document.querySelectorAll(
  ".about-grid, .social-grid, .achievement-list, .timeline",
);
cardGroups.forEach(function (group) {
  var cards = group.querySelectorAll(
    ".about-card, .social-card, .achievement-item, .timeline-card",
  );
  cards.forEach(function (card, i) {
    card.style.animationDelay = i * 100 + "ms";
    cardObserver.observe(card);
  });
});

// ── Ripple Effect on click ──
document
  .querySelectorAll(".about-card, .social-card, .achievement-item")
  .forEach(function (card) {
    card.addEventListener("click", function (e) {
      var rect = card.getBoundingClientRect();
      var ripple = document.createElement("span");
      ripple.className = "ripple-wave";
      ripple.style.left = e.clientX - rect.left + "px";
      ripple.style.top = e.clientY - rect.top + "px";
      card.appendChild(ripple);
      ripple.addEventListener("animationend", function () {
        ripple.remove();
      });
    });
  });
// ── Achievement image preview
var modal = document.getElementById("imgModal");
var modalImg = document.getElementById("modalImg");
var captionText = document.getElementById("caption");

document.querySelectorAll(".achievement-photo img").forEach(function (img) {
  img.style.cursor = "zoom-in";
  img.addEventListener("click", function () {
    modal.classList.add("show");
    modalImg.src = this.src;
    captionText.textContent = this.alt;
  });
});

document.querySelector(".img-close").addEventListener("click", function () {
  modal.classList.remove("show");
});

modal.addEventListener("click", function (e) {
  if (e.target === modal) modal.classList.remove(show);
});
// ── 3-D Tilt on About Cards (mousemove) ──
document.querySelectorAll(".about-card").forEach(function (card) {
  card.addEventListener("mousemove", function (e) {
    if (!card.classList.contains("is-visible")) return;
    var rect = card.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width - 0.5;
    var y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform =
      "translateY(-5px) scale(1.01) rotateX(" +
      -y * 7 +
      "deg) rotateY(" +
      x * 7 +
      "deg)";
  });
  card.addEventListener("mouseleave", function () {
    card.style.transform = "";
  });
});
