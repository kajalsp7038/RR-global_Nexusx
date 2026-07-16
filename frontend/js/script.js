

const API_BASE_URL = "http://localhost:5000/api";


const navLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");
const navLinksWrap = document.getElementById("navLinks");
const hamburger = document.getElementById("hamburger");

function showPage(pageId) {
  pages.forEach(p => p.classList.add("hidden"));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".nav-links a").forEach(a => {
    a.classList.toggle("active", a.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  navLinksWrap.classList.remove("open");
}

navLinks.forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(el.dataset.page);
  });
});

hamburger.addEventListener("click", () => {
  navLinksWrap.classList.toggle("open");
});


showPage("home");

const exportTabs = document.querySelectorAll(".export-tab");
exportTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    exportTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    document.querySelectorAll(".export-panel").forEach(p => p.classList.add("hidden"));
    const panel = document.getElementById(`panel-${tab.dataset.cat}`);
    if (panel) panel.classList.remove("hidden");
  });
});


const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    service: document.getElementById("service").value,
    message: document.getElementById("message").value.trim(),
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  formStatus.textContent = "";
  formStatus.className = "form-status";

  try {
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Something went wrong");

    formStatus.textContent = "Thank you! Your message has been sent successfully.";
    formStatus.classList.add("success");
    contactForm.reset();
  } catch (err) {
    formStatus.textContent = `Failed to send message: ${err.message}. Please make sure the backend server is running.`;
    formStatus.classList.add("error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }
});


document.getElementById("year").textContent = new Date().getFullYear();
