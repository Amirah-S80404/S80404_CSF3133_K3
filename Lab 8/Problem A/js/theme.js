document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const navCollapseEl = document.getElementById("resortNav");
  const navLinks = Array.from(document.querySelectorAll("#resortNav .nav-link[href^='#']"));
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".select-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const roomName = btn.dataset.room;
      if (roomSelect && roomName) {
        roomSelect.value = roomName;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const specialRequest = document.getElementById("specialRequest");
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  if (claimOfferBtn && specialRequest) {
    claimOfferBtn.addEventListener("click", () => {
      if (!specialRequest.value.includes("PERMAI15")) {
        specialRequest.value = specialRequest.value
          ? `${specialRequest.value} (Promo: PERMAI15)`
          : "Promo: PERMAI15";
      }
    });
  }

  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        if (successAlert) {
          successAlert.classList.remove("d-none");
        }
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
      } else {
        if (successAlert) {
          successAlert.classList.add("d-none");
        }
        bookingForm.classList.add("was-validated");
      }
    });
  }
});