/* =====================
   SNOW (HOME PAGE ONLY)
===================== */
if (document.body.classList.contains("home")) {
  for (let i = 0; i < 40; i++) {
    const snow = document.createElement("div");
    snow.className = "snowflake";
    snow.textContent = "❄";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.animationDuration = 3 + Math.random() * 5 + "s";
    snow.style.fontSize = 10 + Math.random() * 20 + "px";
    document.body.appendChild(snow);
  }
}

/* =====================
   ROSES (STORY PAGE)
===================== */
if (document.body.classList.contains("story")) {
  for (let i = 0; i < 20; i++) {
    const rose = document.createElement("div");
    rose.className = "rose";  // Updated class name to "rose"
    rose.textContent = "🌹";  // Use roses instead of hearts
    rose.style.left = Math.random() * 100 + "vw";  // Random position horizontally
    rose.style.animationDuration = 6 + Math.random() * 6 + "s";  // Random animation duration
    rose.style.fontSize = 18 + Math.random() * 12 + "px";  // Random font size for more variety
    document.body.appendChild(rose);
  }
}

/* =====================
   SURPRISE HEARTS (MESSAGE PAGE)
===================== */
if (document.body.classList.contains("message")) {
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 12 + Math.random() * 20 + "px";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    document.body.appendChild(heart);
  }
}

/* =====================
   COUNTDOWN (HOME ONLY)
===================== */
const countdownEl = document.getElementById("countdown");

if (countdownEl) {
  const christmas = new Date(new Date().getFullYear(), 11, 25);

  function updateCountdown() {
    const now = new Date();
    const diff = christmas - now;

    if (diff <= 0) {
      countdownEl.textContent = "🎄 It's Christmas! 🎄";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownEl.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* =====================
   FADE-IN AND FADE-OUT ANIMATION (Updated)
===================== */
window.addEventListener('load', function() {
  // Reapply fade-in animation after page load
  document.body.classList.remove('fade-in');
  setTimeout(() => {
    document.body.classList.add('fade-in');
  }, 10);
});

/* =====================
   FADE-OUT NAVIGATION
===================== */
document.querySelectorAll('.button').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    document.body.classList.add('fade-out');  // Add fade-out effect to the body
    const href = btn.getAttribute('href');
    setTimeout(() => { window.location.href = href }, 500);  // Navigate after fade-out
  });
});

/* =====================
   CLEANUP ON PAGE UNLOAD
===================== */
window.addEventListener('beforeunload', () => {
  document.querySelectorAll('.heart, .snowflake, .rose').forEach(el => el.remove());  // Also remove roses
});
