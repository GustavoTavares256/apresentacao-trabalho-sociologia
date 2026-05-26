const slides = document.querySelectorAll(".slide");
const progress = document.getElementById("progress");
const counter = document.getElementById("counter");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const scoreElement = document.getElementById("score");
const presenterNote = document.getElementById("presenterNote");
const noteText = document.getElementById("noteText");

const glowOne = document.querySelector(".glow-one");
const glowTwo = document.querySelector(".glow-two");

let currentSlide = 0;
let score = 0;

function updateSlide() {
  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  slides[currentSlide].classList.add("active");

  progress.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
  counter.textContent = `${currentSlide + 1} / ${slides.length}`;

  updatePresenterNote();
  restartTitleAnimation();
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    updateSlide();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlide();
  }
}

function goToSlide(index) {
  if (index >= 0 && index < slides.length) {
    currentSlide = index;
    updateSlide();
  }
}

function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add("show");
}

function closeModal() {
  modal.classList.remove("show");
}

function rightAnswer(button) {
  clearQuiz(button);
  button.classList.add("correct");

  score++;
  updateScore();

  openModal(
    "Resposta correta!",
    "Questionar preconceitos, apoiar quem sofre discriminação e comunicar responsáveis são atitudes importantes para combater a homofobia."
  );
}

function wrongAnswer(button) {
  clearQuiz(button);
  button.classList.add("wrong");

  openModal(
    "Quase!",
    "Ignorar, rir junto ou normalizar atitudes preconceituosas contribui para que a homofobia continue acontecendo."
  );
}

function clearQuiz(clickedButton) {
  const quiz = clickedButton.closest(".quiz");

  if (!quiz) return;

  quiz.querySelectorAll("button").forEach((button) => {
    button.classList.remove("correct", "wrong");
  });
}

function updateScore() {
  if (scoreElement) {
    scoreElement.textContent = score;
  }
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

function togglePresenter() {
  document.body.classList.toggle("presenter-mode");
  updatePresenterNote();
}

function updatePresenterNote() {
  const currentNote = slides[currentSlide].dataset.note;

  if (noteText) {
    noteText.textContent = currentNote || "Sem observações para este slide.";
  }
}

function copyReferences() {
  const references = `Referências:
STF — Criminalização da homofobia e transfobia, 2019.
Gov.br — Disque 100: denúncia de violações de direitos humanos.`;

  navigator.clipboard.writeText(references);

  openModal(
    "Referências copiadas!",
    "As referências foram copiadas para a área de transferência."
  );
}

function setupTitleAnimation() {
  const titles = document.querySelectorAll("h1, h2");

  titles.forEach((title) => {
    if (title.dataset.animated === "true") return;

    title.dataset.originalText = title.textContent;
    title.dataset.animated = "true";

    title.innerHTML = title.textContent
      .split("")
      .map((letter, index) => {
        if (letter === " ") {
          return `<span style="animation-delay:${index * 0.018}s">&nbsp;</span>`;
        }

        return `<span style="animation-delay:${index * 0.018}s">${letter}</span>`;
      })
      .join("");

    title.classList.add("reveal-text");
  });
}

function restartTitleAnimation() {
  const activeTitle = slides[currentSlide].querySelectorAll(".reveal-text span");

  activeTitle.forEach((span) => {
    span.style.animation = "none";
    span.offsetHeight;
    span.style.animation = "";
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === " ") {
    nextSlide();
  }

  if (event.key === "ArrowLeft") {
    prevSlide();
  }

  if (event.key === "Escape") {
    closeModal();
  }

  if (event.key.toLowerCase() === "f") {
    toggleFullscreen();
  }

  if (event.key.toLowerCase() === "t") {
    toggleTheme();
  }

  if (event.key.toLowerCase() === "p") {
    togglePresenter();
  }
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

window.addEventListener("mousemove", (event) => {
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;

  if (glowOne) {
    glowOne.style.transform = `translate(${x * 40}px, ${y * 40}px)`;
  }

  if (glowTwo) {
    glowTwo.style.transform = `translate(-${x * 40}px, -${y * 40}px)`;
  }
});

setupTitleAnimation();
updateSlide();