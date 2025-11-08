const nameContainer = document.getElementById("nameContainer");
const questionContainer = document.getElementById("questionContainer");
const finalContainer = document.getElementById("finalContainer");

const nameInput = document.getElementById("nameInput");
const startBtn = document.getElementById("startBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const finalText = document.getElementById("finalText");

startBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") {
    alert("Please enter your name first 😆");
    return;
  }
  nameContainer.classList.add("hidden");
  questionContainer.classList.remove("hidden");
});

noBtn.addEventListener("mouseover", () => {
  const randomX = Math.random() * (window.innerWidth - 100);
  const randomY = Math.random() * (window.innerHeight - 50);
  noBtn.style.position = "absolute";
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
});

yesBtn.addEventListener("click", () => {
  document.body.style.background = "linear-gradient(135deg, #ffb6c1, #ffe4e1)";
  questionContainer.classList.add("hidden");
  finalContainer.classList.remove("hidden");
  const name = nameInput.value.trim();
  finalText.innerHTML = `${name}, you just made my day 💕<br>and maybe my life 💞`;
  createHearts();
});

function createHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }
  setInterval(createHearts, 4000);
}
