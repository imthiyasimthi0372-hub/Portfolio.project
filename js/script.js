/* ========================================================= */
/* SAFE DOM LOAD */
/* ========================================================= */
document.addEventListener("DOMContentLoaded", () => {

  /* =============================== */
  /* TYPED HERO TEXT */
  /* =============================== */
  const typedEl = document.getElementById("typed-text");
  if (typedEl) {
    const text = "Hi, I’m Imthiyas P — Full-Stack Developer";
    let i = 0;

    const type = () => {
      if (i < text.length) {
        typedEl.textContent += text.charAt(i);
        i++;
        setTimeout(type, 28);
      }
    };
    type();
  }

  /* =============================== */
  /* ACTIVE NAV ON SCROLL */
  /* =============================== */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav a");

  const activateNav = () => {
    let scrollY = window.pageYOffset;

    sections.forEach(sec => {
      const offset = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");

      if (scrollY >= offset && scrollY < offset + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href").includes(id)) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", activateNav);

  /* =============================== */
  /* CONTACT FORM VALIDATION */
  /* =============================== */
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const error = document.getElementById("formError");

      if (!name || !email || !message) {
        error.textContent = "Please fill all fields.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = "Please enter a valid email.";
        return;
      }

      error.textContent = "Message ready to send.";
    });
  }

});
