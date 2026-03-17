document.addEventListener("DOMContentLoaded", () => {
  const cta = document.getElementById("barber-cta");
  const form = document.querySelector(".barber-form");
  const message = document.getElementById("booking-message");
  const galleryItems = document.querySelectorAll(".gallery-item");

  if (cta) {
    cta.addEventListener("click", () => {
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  if (form && message) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const select = document.getElementById("service-select");
      const service = select && "value" in select ? select.value : "Classic Cut";
      message.textContent = `Thanks! Your booking request for "${service}" has been sent.`;
    });
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      galleryItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");
    });
  });
});

