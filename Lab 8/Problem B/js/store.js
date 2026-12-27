document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2000 }) : null;

  function formatRM(value) {
    return `RM ${value.toFixed(2)}`;
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
      cartBadge.textContent = String(totalCount);
    }

    if (!cartItemsList || !cartTotal) return;

    cartItemsList.innerHTML = "";

    if (cart.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "list-group-item text-muted";
      emptyItem.textContent = "Your cart is currently empty.";
      cartItemsList.appendChild(emptyItem);
    } else {
      cart.forEach((item) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
          <div>
            <div class="fw-semibold">${item.name}</div>
            <small class="text-muted">${item.qty} × ${formatRM(item.price)}</small>
          </div>
          <span class="fw-semibold">${formatRM(item.qty * item.price)}</span>
        `;
        cartItemsList.appendChild(li);
      });
    }

    cartTotal.textContent = formatRM(totalPrice);
  }

  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = Number.parseFloat(button.dataset.price);
      if (!name || Number.isNaN(price)) return;

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toast && toastBody) {
        toastBody.textContent = `${name} added to cart.`;
        toast.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  // Bootstrap contact form validation
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactAlert");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (contactForm.checkValidity()) {
        if (contactAlert) {
          contactAlert.classList.remove("d-none");
        }
        contactForm.reset();
        contactForm.classList.remove("was-validated");
      } else {
        if (contactAlert) {
          contactAlert.classList.add("d-none");
        }
        contactForm.classList.add("was-validated");
      }
    });
  }

  // Update active nav link when scrolling through sections
  const navLinks = Array.from(document.querySelectorAll(".navbar-nav .nav-link[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0]?.id;

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }, { passive: true });

  renderCart();
});