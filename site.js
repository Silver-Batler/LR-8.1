(() => {
  function wireHeaderLinks() {
    const header = document.getElementById("Header");
    if (!header) return;

    const profile =
      header.querySelector('[data-role="profile-link"]') ||
      header.querySelector('[aria-label="Профиль"]');
    const cart =
      header.querySelector('[data-role="cart-link"]') ||
      header.querySelector('[aria-label="Корзина"]');

    if (profile && profile.tagName === "BUTTON") {
      profile.addEventListener("click", () => {
        window.location.href = "account-profile.html";
      });
    }

    if (cart && cart.tagName === "BUTTON") {
      cart.addEventListener("click", () => {
        window.location.href = "cart.html";
      });
    }
  }

  function wirePrimaryCTAs() {
    document.querySelectorAll("[data-href]").forEach((el) => {
      el.addEventListener("click", (event) => {
        const target = event.target;
        if (target instanceof Element) {
          const interactive = target.closest(
            'a, button, input, select, textarea, label, [role="button"]'
          );
          if (interactive && interactive !== el) return;
        }

        const href = el.getAttribute("data-href");
        if (href) window.location.href = href;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireHeaderLinks();
    wirePrimaryCTAs();
  });
})();

