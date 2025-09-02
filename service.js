document.addEventListener("DOMContentLoaded", function () {
  // Fix for loading spinner - hide it immediately
  const loadingSpinner = document.querySelector(".loading-spinner");
  loadingSpinner.classList.add("hidden");

  // Mobile Menu Toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.innerHTML = navMenu.classList.contains("active")
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });

  // Filter Products
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      productCards.forEach((card) => {
        if (
          filterValue === "all" ||
          card.getAttribute("data-category") === filterValue
        ) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Search Functionality
  const searchInput = document.querySelector(".search-input");
  const searchBtn = document.querySelector(".search-btn");

  const performSearch = () => {
    const searchTerm = searchInput.value.toLowerCase();

    productCards.forEach((card) => {
      const title = card
        .querySelector(".product-title")
        .textContent.toLowerCase();
      const description = card
        .querySelector(".product-desc")
        .textContent.toLowerCase();

      if (title.includes(searchTerm) || description.includes(searchTerm)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  };

  searchBtn.addEventListener("click", performSearch);
  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      performSearch();
    }
  });

  // Lightbox functionality
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");
  const viewButtons = document.querySelectorAll(".view-btn");
  const prevButton = document.querySelector(".lightbox-control.prev");
  const nextButton = document.querySelector(".lightbox-control.next");

  let currentImageIndex = 0;
  const images = Array.from(
    document.querySelectorAll(".product-image img")
  ).map((img) => img.src);

  // Open lightbox
  viewButtons.forEach((button, index) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      currentImageIndex = index;
      lightboxImg.src = images[currentImageIndex];
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  // Close lightbox
  lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("open");
    document.body.style.overflow = "auto";
  });

  // Navigate lightbox
  prevButton.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentImageIndex];
  });

  nextButton.addEventListener("click", () => {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    lightboxImg.src = images[currentImageIndex];
  });

  // Close lightbox when clicking outside the image
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("open");
      document.body.style.overflow = "auto";
    }
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: "smooth",
        });
      }
    });
  });
});
// service.js
// Lightbox functionality for image gallery
document.addEventListener("DOMContentLoaded", function () {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const images = document.querySelectorAll(".gallery-item img");
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "block";
    showSlide();
  }

  function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
  }

  function changeSlide(n) {
    currentIndex += n;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    showSlide();
  }

  function showSlide() {
    const img = images[currentIndex];
    document.getElementById("lightbox-img").src = img.src;
    document.getElementById("lightbox-caption").innerText = img.alt;
  }

  // ✅ Keyboard Controls
  document.addEventListener("keydown", function (event) {
    const lightbox = document.getElementById("lightbox");
    if (lightbox.style.display === "block") {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        changeSlide(1);
      } else if (event.key === "ArrowLeft") {
        changeSlide(-1);
      }
    }
  });
});
