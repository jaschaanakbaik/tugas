// Aurora Tilt Script — safe for all existing folder links

(function () {
  const folders = document.querySelectorAll(".folder");

  folders.forEach(folder => {
    const strength = 10;

    const applyTilt = (x, y, rect) => {
      const dx = (x - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (y - (rect.top + rect.height / 2)) / (rect.height / 2);

      const rx = (-dy * strength).toFixed(2);
      const ry = (dx * strength).toFixed(2);

      folder.style.transform =
        `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.05)`;
    };

    // Mouse move
    folder.addEventListener("mousemove", (e) => {
      const rect = folder.getBoundingClientRect();
      applyTilt(e.clientX, e.clientY, rect);
    });

    // Reset
    folder.addEventListener("mouseleave", () => {
      folder.style.transform = "";
    });

    // Touch support
    folder.addEventListener("touchmove", (e) => {
      const t = e.touches[0];
      const rect = folder.getBoundingClientRect();
      applyTilt(t.clientX, t.clientY, rect);
    }, { passive: true });

    folder.addEventListener("touchend", () => {
      folder.style.transform = "";
    });

    // Keyboard open (Enter)
    folder.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        window.location.href = folder.getAttribute("href");
      }
    });
  });
})();
