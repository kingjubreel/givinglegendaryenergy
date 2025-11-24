document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for internal links
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      window.scrollTo({
        top: targetEl.offsetTop - 80,
        behavior: "smooth",
      });
    });
  });

  // Copy-to-clipboard for BTC + email
  const copyButtons = document.querySelectorAll("[data-copy-target]");
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selector = btn.getAttribute("data-copy-target");
      const target = document.querySelector(selector);
      if (!target) return;

      const text = target.textContent.trim();

      if (!text || text.includes("YOUR_BITCOIN_ADDRESS_HERE") || text.includes("YOUR_EMAIL_ADDRESS_HERE")) {
        alert("Please replace the placeholder text with your real details first.");
        return;
      }

      navigator.clipboard
        .writeText(text)
        .then(() => {
          const original = btn.textContent;
          btn.textContent = "Copied!";
          btn.disabled = true;
          setTimeout(() => {
            btn.textContent = original;
            btn.disabled = false;
          }, 1600);
        })
        .catch(() => {
          alert("Unable to copy. You can manually select and copy the text.");
        });
    });
  });
});

