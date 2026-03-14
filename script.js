document.addEventListener("DOMContentLoaded", () => {
  const effectLayer = document.querySelector(".effect-layer");
  const pageType = document.body.dataset.pageType;

  function createHearts(layer, count = 18) {
    if (!layer) return;
    for (let i = 0; i < count; i++) {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.animationDuration = 5 + Math.random() * 6 + "s";
      heart.style.animationDelay = Math.random() * 6 + "s";
      heart.style.opacity = (0.3 + Math.random() * 0.5).toFixed(2);
      heart.style.transform = `scale(${0.7 + Math.random()}) rotate(45deg)`;
      layer.appendChild(heart);
    }
  }

  function createRain(layer, count = 75) {
    if (!layer) return;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement("div");
      drop.className = "raindrop";
      drop.style.left = Math.random() * 100 + "%";
      drop.style.top = Math.random() * -100 + "vh";
      drop.style.height = 40 + Math.random() * 70 + "px";
      drop.style.animationDuration = 0.8 + Math.random() * 0.9 + "s";
      drop.style.animationDelay = Math.random() * 2 + "s";
      layer.appendChild(drop);
    }
  }

  function createBirthdayEffects(layer) {
    if (!layer) return;
    const balloonColors = ["#ff7fa7", "#ffd166", "#7bdff2", "#c77dff", "#ff5d8f"];

    for (let i = 0; i < 7; i++) {
      const balloon = document.createElement("div");
      balloon.className = "balloon";
      balloon.style.left = 5 + i * 13 + "%";
      balloon.style.top = 8 + Math.random() * 20 + "%";
      balloon.style.background = balloonColors[i % balloonColors.length];
      balloon.style.animationDelay = Math.random() * 3 + "s";
      layer.appendChild(balloon);
    }

    for (let i = 0; i < 28; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.animationDelay = Math.random() * 2 + "s";
      layer.appendChild(sparkle);
    }
  }

  function createFun(layer) {
    if (!layer) return;
    const emojis = ["😂", "😹", "🎬", "🤣", "🎉", "😎", "💥", "🫶"];
    for (let i = 0; i < 16; i++) {
      const emoji = document.createElement("div");
      emoji.className = "emoji-float";
      emoji.textContent = emojis[i % emojis.length];
      emoji.style.left = Math.random() * 100 + "%";
      emoji.style.top = Math.random() * 100 + "%";
      emoji.style.animationDelay = Math.random() * 4 + "s";
      emoji.style.fontSize = 24 + Math.random() * 28 + "px";
      layer.appendChild(emoji);
    }
  }

  function createSparkles(layer, count = 24) {
    if (!layer) return;
    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.animationDelay = Math.random() * 2 + "s";
      layer.appendChild(sparkle);
    }
  }

  function createMusicNotes(layer, count = 18) {
    if (!layer) return;
    const notes = ["♪", "♫", "♬", "♩"];
    for (let i = 0; i < count; i++) {
      const note = document.createElement("div");
      note.className = "music-note";
      note.textContent = notes[i % notes.length];
      note.style.left = Math.random() * 100 + "%";
      note.style.animationDuration = 4 + Math.random() * 5 + "s";
      note.style.animationDelay = Math.random() * 5 + "s";
      note.style.fontSize = 26 + Math.random() * 36 + "px";
      layer.appendChild(note);
    }
  }

  if (pageType === "birthday") createBirthdayEffects(effectLayer);
  if (pageType === "love") createHearts(effectLayer);
  if (pageType === "sad") createRain(effectLayer);
  if (pageType === "fun") createFun(effectLayer);
  if (pageType === "cool") createSparkles(effectLayer);
  if (pageType === "music") createMusicNotes(effectLayer);
  if (pageType === "calm") createSparkles(effectLayer);
  if (pageType === "last") createHearts(effectLayer);

  const ratingButtons = document.querySelectorAll(".percent-btn");
  if (ratingButtons.length > 0) {
    ratingButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.href = "page19.html";
      });
    });
  }

  const music = document.getElementById("page16music");
  if (music) {
    music.play().catch(() => {
      console.log("Автовоспроизведение может быть заблокировано браузером.");
    });
  }

  const cards = document.querySelectorAll(".card");
  const zones = document.querySelectorAll(".drop-zone");
  const cardsContainer = document.getElementById("cardsContainer");
  const gameMessage = document.getElementById("gameMessage");

  if (cards.length > 0 && zones.length > 0 && cardsContainer && gameMessage) {
    const correctAnswers = ["Красивая", "Умная", "Смешная", "Целеустремленная"];
    let draggedCard = null;

    cards.forEach((card) => {
      card.addEventListener("dragstart", () => {
        draggedCard = card;
        card.classList.add("dragging");
      });

      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
      });
    });

    zones.forEach((zone) => {
      zone.addEventListener("dragover", (e) => {
        e.preventDefault();
      });

      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        if (!draggedCard) return;

        if (zone.children.length > 0) {
          cardsContainer.appendChild(zone.children[0]);
        }

        zone.textContent = "";
        zone.appendChild(draggedCard);
        checkGame();
      });
    });

    cardsContainer.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    cardsContainer.addEventListener("drop", (e) => {
      e.preventDefault();
      if (draggedCard) {
        cardsContainer.appendChild(draggedCard);
        checkGame();
      }
    });

    function checkGame() {
      const selected = [];

      zones.forEach((zone) => {
        const card = zone.querySelector(".card");
        if (card) {
          selected.push(card.dataset.value);
        }
      });

      if (selected.length < 4) {
        gameMessage.textContent = "Нужно заполнить все 4 ячейки.";
        return;
      }

      const isCorrect =
        selected.every((value) => correctAnswers.includes(value)) &&
        correctAnswers.every((value) => selected.includes(value));

      if (isCorrect) {
        gameMessage.textContent = "Правильно! Сейчас переходим дальше 💖";
        setTimeout(() => {
          window.location.href = "page11.html";
        }, 1200);
      } else {
        gameMessage.textContent =
          "Почти. Тут не все характеристики правильные, попробуй ещё раз.";
      }
    }
  }
});