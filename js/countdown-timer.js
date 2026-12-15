/**
 * Countdown Timer — Top banner countdown
 * Counts down to a target date (configurable via data attributes)
 */
(function () {
  "use strict";

  // Default: end of current week (Sunday 23:59:59)
  const DEFAULT_TARGET = (function () {
    const d = new Date();
    const day = d.getDay(); // 0 = Sunday
    const daysUntilSunday = (7 - day) % 7 || 7;
    d.setDate(d.getDate() + daysUntilSunday);
    d.setHours(23, 59, 59, 0);
    return d.getTime();
  })();

  const banner = document.querySelector(".countdown-banner");
  if (!banner) return;

  const timerEl = banner.querySelector(".countdown-banner__timer");
  if (!timerEl) return;

  // Get target from data attribute or use default
  const targetTime = banner.dataset.target
    ? new Date(banner.dataset.target).getTime()
    : DEFAULT_TARGET;

  const segments = {
    days: timerEl.querySelector("[data-segment=days]"),
    hours: timerEl.querySelector("[data-segment=hours]"),
    minutes: timerEl.querySelector("[data-segment=minutes]"),
    seconds: timerEl.querySelector("[data-segment=seconds]"),
  };

  function formatSegment(value, pad = 2) {
    return String(value).padStart(pad, "0");
  }

  function updateTimer() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      // Countdown finished
      Object.values(segments).forEach((el) => {
        if (el) el.textContent = "00";
      });
      banner.classList.add("countdown-banner--expired");
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const newValues = { days, hours, minutes, seconds };

    Object.entries(newValues).forEach(([key, value]) => {
      const el = segments[key];
      if (!el) return;

      const newText = formatSegment(value);
      if (el.textContent !== newText) {
        el.textContent = newText;
        el.classList.add("changed");
        // Remove animation class after transition
        setTimeout(() => el.classList.remove("changed"), 200);
      }
    });
  }

  // Initial render
  updateTimer();

  // Update every second
  const interval = setInterval(updateTimer, 1000);

  // Cleanup on page unload
  window.addEventListener("beforeunload", () => clearInterval(interval));
})();