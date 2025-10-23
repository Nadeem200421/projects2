// ===========================
// Navigation toggle for mobile
// ===========================
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active"); // Hamburger animation
    navLinks.classList.toggle("active");  // Show/hide mobile menu
  });
}

// ===========================
// Image slider functionality
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const heroBg = document.getElementById("heroBg");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");
  let currentIndex = 0;

  if (slides.length > 0 && heroBg) {
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.style.display = i === index ? "flex" : "none";
      });

      // Update background with the current slide image
      const imgThumb = slides[index].querySelector(".slide-thumb");
      if (imgThumb) heroBg.style.backgroundImage = `url(${imgThumb.src})`;

      // Disable buttons at the ends
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === slides.length - 1;
    }

    // Initial display
    showSlide(currentIndex);

    // Next / Prev button listeners
    if (nextBtn) nextBtn.addEventListener("click", () => {
      if (currentIndex < slides.length - 1) {
        currentIndex++;
        showSlide(currentIndex);
      }
    });

    if (prevBtn) prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        showSlide(currentIndex);
      }
    });
  }

  // ===========================
  // Footer year auto update
  // ===========================
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ===========================
  // Contact form submission
  // ===========================
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent page refresh

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const fileInput = document.getElementById("file");
      const file = fileInput ? fileInput.files[0] : null;

      // Basic validation
      if (!name || !email || !message) {
        alert("Please fill in all required fields!");
        return;
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address!");
        return;
      }

      // Validate file type (optional)
      if (file) {
        const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/gif"];
        if (!allowedTypes.includes(file.type)) {
          alert("Please upload a PDF or an image file (jpg, png, gif)!");
          return;
        }
      }

      // Success message
      alert(`Thank you, ${name}! Your message has been submitted successfully.`);

      // Reset form
      contactForm.reset();
    });
  }
});
x