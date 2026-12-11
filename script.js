(() => {
  "use strict";

  const pages = Array.from(document.querySelectorAll(".page"));
  const dots = Array.from(document.querySelectorAll(".page-dot"));
  const previousButton = document.getElementById("previous-page");
  const nextButton = document.getElementById("next-page");
  const currentPageLabel = document.getElementById("current-page");
  const decor = document.querySelector(".floating-decor");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentPage = 0;
  let typingTimer = null;
  let toastTimer = null;
  let audioContext = null;
  let musicTimer = null;
  let musicPlaying = false;
  let photoUrls = [];

  function showPage(index, direction) {
    if (index < 0 || index >= pages.length || index === currentPage) return;
    const oldPage = pages[currentPage];
    oldPage.classList.remove("active");
    oldPage.classList.toggle("exit-left", direction < 0);
    oldPage.setAttribute("aria-hidden", "true");
    window.setTimeout(() => oldPage.classList.remove("exit-left"), 700);
    currentPage = index;
    const next = pages[currentPage];
    next.classList.add("active");
    next.setAttribute("aria-hidden", "false");
    currentPageLabel.textContent = String(index + 1).padStart(2, "0");
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === index);
      if (dotIndex === index) dot.setAttribute("aria-current", "page");
      else dot.removeAttribute("aria-current");
    });
    previousButton.disabled = index === 0;
    nextButton.disabled = index === pages.length - 1;
    if (index === 3) startLetter();
    window.history.replaceState(null, "", `#page-${index + 1}`);
  }

  previousButton.addEventListener("click", () => showPage(currentPage - 1, -1));
  nextButton.addEventListener("click", () => showPage(currentPage + 1, 1));
  document.querySelector(".brand").addEventListener("click", (event) => {
    event.preventDefault();
    showPage(0, -1);
  });
  dots.forEach((dot) => dot.addEventListener("click", () => {
    const target = Number(dot.dataset.page);
    showPage(target, target < currentPage ? -1 : 1);
  }));
  document.getElementById("open-surprise").addEventListener("click", () => showPage(1, 1));
  document.getElementById("restart").addEventListener("click", () => showPage(0, -1));

  const letterTrigger = document.getElementById("letter-surprise");
  const loveModal = document.getElementById("love-modal");
  const loveResponse = document.getElementById("love-response");
  const loveActions = document.getElementById("love-actions");
  const loveDone = document.getElementById("love-done");
  const noChoiceModal = document.getElementById("no-choice-modal");
  const noChoiceYes = document.getElementById("love-yes-anyway");
  const noChoiceDone = document.getElementById("no-choice-done");
  const noChoiceCopy = document.getElementById("no-choice-copy");

  letterTrigger.addEventListener("click", () => {
    loveResponse.textContent = "";
    loveActions.hidden = false;
    loveDone.hidden = true;
    loveModal.showModal();
    document.getElementById("love-yes").focus();
  });
  document.getElementById("close-love-modal").addEventListener("click", () => loveModal.close());
  document.getElementById("love-done").addEventListener("click", () => loveModal.close());
  loveModal.addEventListener("click", (event) => {
    if (event.target === loveModal) loveModal.close();
  });
  loveModal.addEventListener("close", () => letterTrigger.focus());
  document.getElementById("close-no-choice").addEventListener("click", () => noChoiceModal.close());
  noChoiceModal.addEventListener("click", (event) => {
    if (event.target === noChoiceModal) noChoiceModal.close();
  });
  noChoiceModal.addEventListener("close", () => letterTrigger.focus());
  document.getElementById("love-yes").addEventListener("click", () => {
    loveResponse.textContent = "Awww, you made my heart melt! 🥰💖";
    loveActions.hidden = true;
    loveDone.hidden = false;
    loveDone.focus();
  });
  document.getElementById("love-no").addEventListener("click", () => {
    noChoiceCopy.textContent = "Just teasing—you can close this anytime. If you feel like saying yes, tap below. 💖";
    noChoiceYes.hidden = false;
    noChoiceDone.hidden = true;
    loveModal.close();
    noChoiceModal.showModal();
    noChoiceYes.focus();
  });
  noChoiceYes.addEventListener("click", () => {
    noChoiceCopy.textContent = "Awww, you made my heart melt! 🥰💖";
    noChoiceYes.hidden = true;
    noChoiceDone.hidden = false;
    noChoiceDone.focus();
  });
  noChoiceDone.addEventListener("click", () => noChoiceModal.close());

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function startConfetti() {
    const stage = document.querySelector(".cake-stage");
    const colors = ["#d7b478", "#e98d9b", "#f5d6b7", "#bd4963", "#f2c7ca"];
    for (let i = 0; i < 42; i += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--drift", `${Math.round(Math.random() * 150 - 75)}px`);
      piece.style.animationDelay = `${Math.random() * 0.8}s`;
      stage.appendChild(piece);
      window.setTimeout(() => piece.remove(), 3500);
    }
  }

  document.getElementById("blow-candles").addEventListener("click", (event) => {
    const flames = document.querySelector(".candles");
    const message = document.getElementById("candle-message");
    if (flames.classList.contains("blown")) {
      message.textContent = "Your wish is already on its way. ♥";
      return;
    }
    flames.classList.add("blown");
    event.currentTarget.disabled = true;
    event.currentTarget.innerHTML = "Wish sent, birthday boy <span aria-hidden=\"true\">♥</span>";
    message.textContent = "Make this your happiest year yet. ♥";
    startConfetti();
  });

  const letterParagraphs = [
    "I wish I could wrap up all the little things I feel for you and place them in your hands today. Since I can't, here's my best attempt: I care about you more than I always know how to say.",
    "Thank you for the laughter, the patience, the thoughtful little things, and for being someone I can be completely myself around. You make my days softer and my world brighter.",
    "I hope I get to cheer you on, celebrate your wins, and stand beside you through all the ordinary days still waiting for us. You matter to me, Nannu. So very much."
  ];

  function startLetter() {
    window.clearInterval(typingTimer);
    const body = document.getElementById("letter-body");
    body.replaceChildren();
    if (reducedMotion) {
      letterParagraphs.forEach((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        body.appendChild(paragraph);
      });
      return;
    }
    let paragraphIndex = 0;
    let characterIndex = 0;
    let paragraph = document.createElement("p");
    paragraph.classList.add("typing-cursor");
    body.appendChild(paragraph);
    typingTimer = window.setInterval(() => {
      const text = letterParagraphs[paragraphIndex];
      paragraph.textContent = text.slice(0, characterIndex + 1);
      characterIndex += 1;
      if (characterIndex >= text.length) {
        paragraph.classList.remove("typing-cursor");
        paragraphIndex += 1;
        characterIndex = 0;
        if (paragraphIndex >= letterParagraphs.length) {
          window.clearInterval(typingTimer);
          typingTimer = null;
          return;
        }
        paragraph = document.createElement("p");
        paragraph.classList.add("typing-cursor");
        body.appendChild(paragraph);
      }
    }, 22);
  }

  document.getElementById("replay-letter").addEventListener("click", startLetter);

  document.querySelectorAll(".photo-input").forEach((input) => {
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        showToast("Please choose an image file.");
        input.value = "";
        return;
      }
      if (input.dataset.photoUrl) {
        URL.revokeObjectURL(input.dataset.photoUrl);
        photoUrls = photoUrls.filter((url) => url !== input.dataset.photoUrl);
      }
      const url = URL.createObjectURL(file);
      input.dataset.photoUrl = url;
      photoUrls.push(url);
      const art = input.closest(".photo-frame").querySelector(".photo-art");
      art.querySelector(".memory-photo").src = url;
      art.querySelector(".memory-photo").alt = "Your uploaded memory photo";
      showToast("Your memory has been added.");
    });
  });

  function celebrateHearts() {
    const container = document.getElementById("heart-celebration");
    for (let i = 0; i < 36; i += 1) {
      const heart = document.createElement("span");
      heart.className = "celebration-heart";
      heart.textContent = i % 4 === 0 ? "✦" : "♥";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${12 + Math.random() * 22}px`;
      heart.style.animationDelay = `${Math.random() * 1.3}s`;
      container.appendChild(heart);
      window.setTimeout(() => heart.remove(), 3600);
    }
  }

  document.getElementById("answer-yes").addEventListener("click", () => {
    document.getElementById("proposal-response").textContent = "You just made my whole heart smile. ♥";
    celebrateHearts();
    document.getElementById("answer-yes").disabled = true;
  });
  document.getElementById("answer-time").addEventListener("click", () => {
    document.getElementById("proposal-response").textContent = "Of course. Take all the time you need—there's no pressure, only care. ♥";
  });

  function noteParticle() {
    if (reducedMotion || document.hidden) return;
    const particle = document.createElement("span");
    particle.className = "float-particle";
    particle.textContent = Math.random() > 0.76 ? "✦" : "♥";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${8 + Math.random() * 12}px`;
    particle.style.animationDuration = `${9 + Math.random() * 9}s`;
    decor.appendChild(particle);
    window.setTimeout(() => particle.remove(), 19000);
  }
  window.setInterval(noteParticle, 1700);
  for (let i = 0; i < 7; i += 1) window.setTimeout(noteParticle, i * 250);

  function playNote(frequency, startAt, duration, volume) {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.03);
  }

  function playMusicPhrase() {
    if (!musicPlaying || !audioContext) return;
    const now = audioContext.currentTime;
    const chords = [
      [261.63, 329.63, 392.00],
      [220.00, 261.63, 329.63],
      [174.61, 220.00, 261.63],
      [196.00, 246.94, 293.66]
    ];
    const chord = chords[Math.floor((Date.now() / 7500) % chords.length)];
    chord.forEach((frequency) => playNote(frequency, now, 6.8, 0.017));
    [0, 2, 1, 2].forEach((offset, index) => {
      playNote(chord[offset] * 2, now + 0.35 + index * 1.65, 1.45, 0.012);
    });
  }

  const musicToggle = document.getElementById("music-toggle");
  musicToggle.addEventListener("click", async () => {
    if (!audioContext) {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) {
        showToast("This browser does not support background music.");
        return;
      }
      audioContext = new AudioContextConstructor();
    }
    if (musicPlaying) {
      musicPlaying = false;
      window.clearInterval(musicTimer);
      await audioContext.suspend();
      musicToggle.setAttribute("aria-pressed", "false");
      document.getElementById("music-label").textContent = "Play music";
      return;
    }
    await audioContext.resume();
    musicPlaying = true;
    playMusicPhrase();
    musicTimer = window.setInterval(playMusicPhrase, 7500);
    musicToggle.setAttribute("aria-pressed", "true");
    document.getElementById("music-label").textContent = "Pause music";
  });

  window.addEventListener("beforeunload", () => {
    photoUrls.forEach((url) => URL.revokeObjectURL(url));
  });

  const hashPage = Number(window.location.hash.match(/^#page-(\d)$/)?.[1]);
  if (hashPage >= 1 && hashPage <= pages.length) {
    pages[0].classList.remove("active");
    pages[0].setAttribute("aria-hidden", "true");
    currentPage = hashPage - 1;
    pages[currentPage].classList.add("active");
    pages[currentPage].setAttribute("aria-hidden", "false");
    currentPageLabel.textContent = String(hashPage).padStart(2, "0");
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentPage);
      if (index === currentPage) dot.setAttribute("aria-current", "page");
      else dot.removeAttribute("aria-current");
    });
    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;
    if (currentPage === 3) startLetter();
  }
})();
