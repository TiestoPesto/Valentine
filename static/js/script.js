(function () {
  "use strict";

  const ATTEMPTS_NEEDED = 6;
  const HINT_TEXTS = [
    "",
    "Попробуй ещё раз...",
    "Уже ближе!",
    "Ты почти поймала!",
    "Ещё чуть-чуть!",
    "Последняя попытка...",
  ];

  const btnNo = document.getElementById("btnNo");
  const container = document.querySelector(".card-actions");
  const hintEl = document.getElementById("hint");

  if (!btnNo || !container) return;

  let attempts = 0;
  let noButtonUnlocked = false;

  function moveNoButton() {
    if (noButtonUnlocked) return;
    const rect = container.getBoundingClientRect();
    const maxX = Math.max(40, rect.width / 2 - 70);
    const maxY = Math.max(30, rect.height / 2 - 20);
    const x = (Math.random() - 0.5) * 2 * maxX;
    const y = (Math.random() - 0.5) * 2 * maxY;
    btnNo.style.left = `calc(50% + ${x}px)`;
    btnNo.style.top = `calc(50% + ${y}px)`;
    btnNo.style.transform = `translate(-50%, -50%)`;
  }

  function updateHint() {
    if (!hintEl) return;
    hintEl.textContent = HINT_TEXTS[Math.min(attempts, HINT_TEXTS.length - 1)] || "";
  }

  function unlockNoButton() {
    noButtonUnlocked = true;
    btnNo.style.position = "relative";
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnNo.style.transform = "";
    if (hintEl) hintEl.textContent = "Теперь можно нажать «Нет» 😊";
  }

  function onNoClick(e) {
    if (noButtonUnlocked) {
      window.location.href = "pages/no.html";
      return;
    }
    e.preventDefault();
    attempts += 1;
    updateHint();
    if (attempts >= ATTEMPTS_NEEDED) {
      unlockNoButton();
    } else {
      moveNoButton();
    }
  }

  function onNoMouseEnter() {
    if (noButtonUnlocked) return;
    attempts += 1;
    updateHint();
    if (attempts >= ATTEMPTS_NEEDED) {
      unlockNoButton();
    } else {
      moveNoButton();
    }
  }

  btnNo.addEventListener("click", onNoClick);
  btnNo.addEventListener("mouseenter", onNoMouseEnter);

  // Начальная позиция кнопки «Нет» — рядом с «Да», но не перекрывая
  btnNo.style.left = "calc(50% + 90px)";
  btnNo.style.top = "50%";
  btnNo.style.transform = "translate(-50%, -50%)";
})();
