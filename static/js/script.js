(function () {
  "use strict";

  const ATTEMPTS_NEEDED = 9;
  const HINT_TEXTS = [
    "Подумай еще раз!",
    "Ты точно хочешь отказаться?",
    "Может, передумаешь?",
    "Уверена?",
    "Точно-точно?",
    "Ещё раз подумай!",
    "Последний шанс подумать!",
    "Ну ладно...",
  ];
  const ESCAPE_TRIGGER_DISTANCE_PX = 95;
  const MIN_SAFE_DISTANCE_PX = 130;
  const MOVE_COOLDOWN_MS = 65;
  const RANDOM_TRIES = 8;
  const EXTRA_VERTICAL_RANGE_PX = 38; // ~10mm

  const btnNo = document.getElementById("btnNo");
  const container = document.querySelector(".card-actions");
  const hintEl = document.getElementById("hint");

  if (!btnNo || !container) return;

  let attempts = 0;
  let noButtonUnlocked = false;
  let escapeActive = false;
  let lastMoveAt = 0;
  let lastPointer = null;

  function setHint(text) {
    if (!hintEl) return;
    hintEl.textContent = text;
  }

  function attachNoButtonToAbsoluteLayer() {
    const containerRect = container.getBoundingClientRect();
    const noRect = btnNo.getBoundingClientRect();
    const centerX = noRect.left - containerRect.left + noRect.width / 2;
    const centerY = noRect.top - containerRect.top + noRect.height / 2;

    container.classList.add("is-escaping");
    btnNo.classList.add("is-escaping");
    btnNo.style.left = `${centerX}px`;
    btnNo.style.top = `${centerY}px`;
    btnNo.style.transform = "translate(-50%, -50%)";
  }

  function distance(ax, ay, bx, by) {
    return Math.hypot(ax - bx, ay - by);
  }

  function getNoCenterOnViewport() {
    const r = btnNo.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  function moveNoButton(avoidPointer) {
    if (noButtonUnlocked || !escapeActive) return;

    const rect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    const margin = 10;
    const minCenterX = btnRect.width / 2 + margin;
    const maxCenterX = rect.width - btnRect.width / 2 - margin;
    const minCenterY = btnRect.height / 2 + margin - EXTRA_VERTICAL_RANGE_PX;
    const maxCenterY = rect.height - btnRect.height / 2 - margin + EXTRA_VERTICAL_RANGE_PX;

    const safeMaxX = Math.max(minCenterX, maxCenterX);
    const safeMinY = Math.min(minCenterY, maxCenterY);
    const safeMaxY = Math.max(minCenterY, maxCenterY);
    const pointerX = avoidPointer ? avoidPointer.x - rect.left : null;
    const pointerY = avoidPointer ? avoidPointer.y - rect.top : null;

    let bestX = Math.random() * (safeMaxX - minCenterX) + minCenterX;
    let bestY = Math.random() * (safeMaxY - safeMinY) + safeMinY;
    let bestDistance = pointerX === null ? Number.POSITIVE_INFINITY : distance(bestX, bestY, pointerX, pointerY);

    for (let i = 0; i < RANDOM_TRIES; i += 1) {
      const candX = Math.random() * (safeMaxX - minCenterX) + minCenterX;
      const candY = Math.random() * (safeMaxY - safeMinY) + safeMinY;

      if (pointerX === null) {
        bestX = candX;
        bestY = candY;
        break;
      }

      const d = distance(candX, candY, pointerX, pointerY);
      if (d > bestDistance) {
        bestDistance = d;
        bestX = candX;
        bestY = candY;
      }
      if (d >= MIN_SAFE_DISTANCE_PX) {
        bestX = candX;
        bestY = candY;
        break;
      }
    }

    btnNo.style.left = `${bestX}px`;
    btnNo.style.top = `${bestY}px`;
    btnNo.style.transform = "translate(-50%, -50%)";
  }

  function unlockNoButton() {
    noButtonUnlocked = true;
    escapeActive = false;
    container.classList.remove("is-escaping");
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

    const hintIndex = Math.min(attempts - 1, HINT_TEXTS.length - 1);
    setHint(HINT_TEXTS[hintIndex]);
    moveNoButton(lastPointer);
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

  function onContainerPointerMove(e) {
    if (!escapeActive || noButtonUnlocked) return;

    lastPointer = { x: e.clientX, y: e.clientY };
    const center = getNoCenterOnViewport();
    const d = distance(center.x, center.y, e.clientX, e.clientY);
    const now = Date.now();

    if (d <= ESCAPE_TRIGGER_DISTANCE_PX && now - lastMoveAt >= MOVE_COOLDOWN_MS) {
      lastMoveAt = now;
      moveNoButton(lastPointer);
    }
  }

  function onNoTouchStart(e) {
    if (noButtonUnlocked) return;
    e.preventDefault();
    registerAttempt();
  }

  btnNo.addEventListener("click", onNoClick);
  btnNo.addEventListener("pointerenter", onNoPointerEnter);
  btnNo.addEventListener("touchstart", onNoTouchStart, { passive: false });
  container.addEventListener("pointermove", onContainerPointerMove);
})();
