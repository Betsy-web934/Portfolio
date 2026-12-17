// ===== Typing effect =====
const roles = ["Software Engineer", "Python Developer", "Web Designer", "Creative Thinker"];
const typedEl = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const current = roles[roleIndex];
  typedEl.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(type, 100);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 50);
  } else {
    deleting = !deleting;
    if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, deleting ? 1500 : 300);
  }
}
type();

// ===== Theme toggle (remembered) =====
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
if (savedTheme) root.dataset.theme = savedTheme;
themeToggle.textContent = root.dataset.theme === "dark" ? "🌙" : "☀️";

themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  themeToggle.textContent = root.dataset.theme === "dark" ? "🌙" : "☀️";
  localStorage.setItem("theme", root.dataset.theme);
});

// ===== Mobile menu =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ===== Scroll: navbar, progress bar, back-to-top, active link =====
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;

  navbar.classList.toggle("scrolled", scrollY > 50);
  backToTop.classList.toggle("show", scrollY > 500);
  progressBar.style.width = `${(scrollY / max) * 100}%`;

  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (scrollY >= top && scrollY < top + section.offsetHeight) {
      navLinks.querySelectorAll("a").forEach(a =>
        a.classList.toggle("active", a.getAttribute("href") === `#${section.id}`)
      );
    }
  });
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Cursor glow =====
const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", e => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// ===== Reveal on scroll, skill bars, counters =====
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1500;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("visible");
    el.querySelectorAll(".fill").forEach(f => (f.style.width = `${f.dataset.width}%`));
    el.querySelectorAll(".counter").forEach(animateCounter);
    observer.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== Project filters =====
const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
filterButtons.forEach(btn =>
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.category !== filter);
    });
  })
);

// ===== 3D tilt on project cards =====
cards.forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
  card.addEventListener("mouseleave", () => (card.style.transform = ""));
});

// ===== Contact form validation =====
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", e => {
  e.preventDefault();
  const fields = ["name", "email", "message"].map(id => document.getElementById(id));
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields[1].value.trim());
  let valid = true;

  fields.forEach(f => {
    const bad = !f.value.trim() || (f.id === "email" && !emailOk);
    f.classList.toggle("invalid", bad);
    if (bad) valid = false;
  });

  if (!valid) {
    status.textContent = "Please fill in all fields with a valid email.";
    status.className = "form-status error";
    return;
  }
  status.textContent = `Thanks ${fields[0].value.trim()}! Your message has been sent. 🎉`;
  status.className = "form-status success";
  form.reset();
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
