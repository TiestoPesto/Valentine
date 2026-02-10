(function () {
  "use strict";

  const ATTEMPTS_NEEDED = 9;

  const btnNo = document.getElementById("btnNo");
  const container = document.querySelector(".card-actions");
  const hintEl = document.getElementById("hint");

  if (!btnNo || !container) return;

  let attempts = 0;
  let noButtonUnlocked = false;
  let escapeActive = false;

  function setHint(text) {
    if (!hintEl) return;
    hintEl.textContent = text;
  }

  function attachNoButtonToAbsoluteLayer() {
    const containerRect = container.getBoundingClientRect();
    const noRect = btnNo.getBoundingClientRect();
    const centerX = noRect.left - containerRect.left + noRect.width / 2;
    const centerY = noRect.top - containerRect.top + noRect.height / 2;

    btnNo.classList.add("is-escaping");
    btnNo.style.left = `${centerX}px`;
    btnNo.style.top = `${centerY}px`;
    btnNo.style.transform = "translate(-50%, -50%)";
  }

  function moveNoButton() {
    if (noButtonUnlocked || !escapeActive) return;

    const rect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    const margin = 10;
    const minCenterX = btnRect.width / 2 + margin;
    const maxCenterX = rect.width - btnRect.width / 2 - margin;
    const minCenterY = btnRect.height / 2 + margin;
    const maxCenterY = rect.height - btnRect.height / 2 - margin;

    const safeMaxX = Math.max(minCenterX, maxCenterX);
    const safeMaxY = Math.max(minCenterY, maxCenterY);
    const x = Math.random() * (safeMaxX - minCenterX) + minCenterX;
    const y = Math.random() * (safeMaxY - minCenterY) + minCenterY;

    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
    btnNo.style.transform = "translate(-50%, -50%)";
  }

  function unlockNoButton() {
    noButtonUnlocked = true;
    escapeActive = false;
    btnNo.classList.remove("is-escaping");
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnNo.style.transform = "";
    setHint("Теперь кнопку «Нет» можно нажать 😊");
  }

  function registerAttempt() {
    if (noButtonUnlocked) return;
    if (!escapeActive) {
      attachNoButtonToAbsoluteLayer();
      escapeActive = true;
    }

    attempts += 1;
    if (attempts >= ATTEMPTS_NEEDED) {
      unlockNoButton();
      return;
    }

    const leftAttempts = ATTEMPTS_NEEDED - attempts;
    setHint(`«Нет» убегает... осталось попыток: ${leftAttempts}`);
    moveNoButton();
  }

  function onNoClick(e) {
    if (noButtonUnlocked) {
      window.location.href = "pages/no.html";
      return;
    }
    e.preventDefault();
  }

  function onNoPointerEnter() {
    registerAttempt();
  }

  function onNoTouchStart(e) {
    if (noButtonUnlocked) return;
    e.preventDefault();
    registerAttempt();
  }

  btnNo.addEventListener("click", onNoClick);
  btnNo.addEventListener("pointerenter", onNoPointerEnter);
  btnNo.addEventListener("touchstart", onNoTouchStart, { passive: false });
})();
