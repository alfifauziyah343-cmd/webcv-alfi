// ── YEAR ──────────────────────────────────────────
document.getElementById("year").textContent = new Date().getFullYear();

// ── NAVBAR SCROLL ─────────────────────────────────
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

// ── MOBILE NAV TOGGLE ─────────────────────────────
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const menuIcon = document.getElementById("menuIcon");

menuBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuIcon.className = isOpen ? "fas fa-times" : "fas fa-bars";
});

// Close on nav link click
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuIcon.className = "fas fa-bars";
  });
});

// ── ACTIVE NAV LINK ───────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 90) current = sec.id;
  });
  navLinks.forEach((link) => {
    link.style.color = "";
    if (link.getAttribute("href") === "#" + current) {
      link.style.color = "var(--pink)";
    }
  });
});

// ── REVEAL ON SCROLL ──────────────────────────────
const revealEls = document.querySelectorAll(".reveal");
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

revealEls.forEach((el) => revealObs.observe(el));

// ── SMOOTH SCROLL OFFSET ──────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ── FORM SUBMIT ───────────────────────────────────
function handleSubmit() {
  const inputs = document.querySelectorAll(".form-input");
  let valid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.borderColor = "#ff6b8a";
      valid = false;
      setTimeout(() => {
        input.style.borderColor = "";
      }, 2000);
    }
  });

  if (!valid) return;

  const btn = document.querySelector(".btn-full");
  btn.textContent = "✓ Message Sent!";
  btn.style.background = "#6bcfaa";
  btn.style.color = "#14111d";
  btn.disabled = true;

  inputs.forEach((input) => {
    input.value = "";
  });

  setTimeout(() => {
    btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
    btn.style.background = "";
    btn.style.color = "";
    btn.disabled = false;
  }, 3000);
}
