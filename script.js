const phrases = [
  "Full Stack Web Developer",
  "Frontend Developer",
  "Responsive UI Designer",
  "Problem Solver"
];

const typingEl = document.getElementById("typing");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const phrase = phrases[phraseIndex];

  if (!deleting) {
    charIndex++;
    typingEl.innerHTML = `${phrase.slice(0, charIndex)}<span class="cursor">|</span>`;

    if (charIndex === phrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1200);
      return;
    }
  } else {
    charIndex--;
    typingEl.innerHTML = `${phrase.slice(0, charIndex)}<span class="cursor">|</span>`;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, deleting ? 40 : 70);
}

typeLoop();