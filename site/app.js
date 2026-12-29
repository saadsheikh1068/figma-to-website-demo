// Mobile navigation toggle
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
// FAQ accordion (one open at a time)
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = btn.nextElementSibling;
    const wasOpen = panel.classList.contains("open");
    document.querySelectorAll(".faq-a.open").forEach((p) => p.classList.remove("open"));
    document.querySelectorAll(".faq-q").forEach((b) => b.setAttribute("aria-expanded", "false"));
    if (!wasOpen) { panel.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
  });
});
