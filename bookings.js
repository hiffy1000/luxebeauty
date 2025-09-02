// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const nav = document.querySelector("nav");

mobileMenuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
  mobileMenuBtn.querySelector("i").classList.toggle("fa-bars");
  mobileMenuBtn.querySelector("i").classList.toggle("fa-times");
});

// bookings.js
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// ✅ Supabase credentials
const supabase = createClient(
  "https://zhmbjhviuahehmpovzvl.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpobWJqaHZpdWFoZWhtcG92enZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3MjgxNTIsImV4cCI6MjA3MjMwNDE1Mn0.qquZO-Lu9MbD-qdgFgkz8qtoQDaFzvbF9ujAxr1HNTw"
);

// ✅ Form submission handler
function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "toast show"; // reset classes
  if (isError) toast.classList.add("error");

  toast.classList.remove("hidden");

  // Hide after 3 seconds
  setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("show");
  }, 3000);
}

// Form submission
document.getElementById("bookingForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value;

  const { data, error } = await supabase
    .from("bookings")
    .insert([{ name, email, phone, service, date, message }], {
      returning: "representation",
    });

  if (error) {
    console.error("❌ Supabase insert error:", error.message);
    showToast("❌ Failed to submit booking. Please try again.", true);
  } else {
    console.log("✅ Booking saved:", data);
    showToast("✅ Your booking has been submitted successfully!");
    document.getElementById("bookingForm").reset();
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
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // Close mobile menu if open
      if (nav.classList.contains("active")) {
        nav.classList.remove("active");
        mobileMenuBtn.querySelector("i").classList.add("fa-bars");
        mobileMenuBtn.querySelector("i").classList.remove("fa-times");
      }
    }
  });
});
