/* =====================================================================
   ✦ EDIT THIS SECTION TO PERSONALIZE THE SITE ✦
   ===================================================================== */

// Your anniversary date — the visitor must type this exact date to get in.
const ANNIVERSARY = { day: 27, month: 3, year: 2025 };

// Photos: replace these with your own image filenames (place the image
// files in the same folder as index.html), plus a little caption.
// If "src" is left empty, a placeholder heart tile is shown instead.
const photoList = [
  { src: "una.png", caption: "Tanda mo nung unang dagat natin?" },
  { src: "dalwa.png", caption: "Ehh itong sa paitan?" },
  { src: "tatlo.png", caption: "Sa bh mo pa to eh haha" },
  { src: "apat.png", caption: "astig natin oh" },
  { src: "lima.png", caption: "Sa tabon tabon to ah" },
  { src: "anim.png", caption: "Ano to para kyut?haha" },
  {src: "pito.png", caption: "picture natin sa booth haha"},
  {src: "walo.png", caption: "baliktad pa haha"},
  {src: "siyam.png", caption: "mahalmahalan "},
  {src: "sampo.png", caption: "tamisan"},
  {src: "labingisa.png", caption: "pakyut hahah"},
  {src: "labingdalwa.png", caption: "laging may kiss haha"},
  {src: "labingtatlo.png", caption: "mcdo"},
  {src: "labingapat.png", caption: "jabi"},
  {src: "labinglima.png", caption: "pailaw mo hahah"},
  {src: "labinganim.png", caption: "sa ebike to ni jhai eh haha"},
  {src: "labingpito.png", caption: "dilaan "},
  {src: "labingwalo.png", caption: "ooopss ahahah"},
];

// Favorites: edit freely — add, remove, or rename any list or item.
const favoritesData = [
  { icon: "🎨", title: "Hobbies", items: ["trashtalkan", "sleepcall", "picturan", "away"] },
  { icon: "🎮", title: "Games", items: ["Mobile legends", "burgeran", "jak n poy", "hamagan"] },
  { icon: "🍜", title: "Foods", items: ["bigmc/angels", "dinuguan", "Milk tea", "ihaw ihaw"] },
  { icon: "💫", title: "Little things", items: ["Your laugh", "your iloveyou", "your smile", "tiktokan "] },
];

/* =====================================================================
   ✦ NO NEED TO EDIT BELOW THIS LINE ✦
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  buildSky();
  wireGate();
  wireTabs();
  buildGallery();
  buildFavorites();
  wireMusic();
  wireHeartBurstOnAllButtons();
});

/* ---------------------------------------------------------------------
   Ambient sky: twinkling stars + slow drifting hearts
--------------------------------------------------------------------- */
function buildSky() {
  const sky = document.getElementById("sky");
  const starCount = 60;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = (Math.random() * 3.5) + "s";
    sky.appendChild(star);
  }

  const heartCount = 14;
  for (let i = 0; i < heartCount; i++) {
    const h = document.createElement("div");
    h.className = "drift-heart";
    h.textContent = Math.random() > 0.5 ? "♥" : "♡";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 10 + Math.random() * 16 + "px";
    const duration = 10 + Math.random() * 12;
    h.style.animationDuration = duration + "s";
    h.style.animationDelay = (Math.random() * duration) + "s";
    sky.appendChild(h);
  }
}

/* ---------------------------------------------------------------------
   Screen 1: the anniversary gate
--------------------------------------------------------------------- */
function wireGate() {
  const form = document.getElementById("gateForm");
  const message = document.getElementById("gateMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dd = parseInt(document.getElementById("dd").value, 10);
    const mm = parseInt(document.getElementById("mm").value, 10);
    const yyyy = parseInt(document.getElementById("yyyy").value, 10);

    const correct =
      dd === ANNIVERSARY.day &&
      mm === ANNIVERSARY.month &&
      yyyy === ANNIVERSARY.year;

    if (correct) {
      message.textContent = "That's the one. Welcome in. 💜";
      message.classList.remove("shake");
      setTimeout(() => {
        document.getElementById("gate").style.display = "none";
        const main = document.getElementById("mainScreen");
        main.classList.add("visible");
        // gently start the music once they're in, if the browser allows it
        const audio = document.getElementById("bgMusic");
        audio.play().then(() => {
          document.getElementById("musicToggle").classList.add("playing");
        }).catch(() => { /* autoplay blocked, they can tap the note icon */ });
      }, 700);
    } else {
      message.textContent = "Hmm, try again — think harder ♡";
      message.classList.remove("shake");
      // restart animation
      requestAnimationFrame(() => message.classList.add("shake"));
    }
  });
}

/* ---------------------------------------------------------------------
   Screen 2: tab switching
--------------------------------------------------------------------- */
function wireTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));

      tab.classList.add("active");
      document.getElementById(tab.dataset.target).classList.add("active");
    });
  });
}

/* ---------------------------------------------------------------------
   Gallery + Favorites rendering
--------------------------------------------------------------------- */
function buildGallery() {
  const gallery = document.getElementById("gallery");
  photoList.forEach((photo) => {
    const card = document.createElement("div");
    card.className = "photo-card";

    if (photo.src) {
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption || "our photo";
      card.appendChild(img);
    } else {
      card.textContent = "🤍";
    }

    if (photo.caption) {
      const cap = document.createElement("div");
      cap.className = "photo-caption";
      cap.textContent = photo.caption;
      card.appendChild(cap);
    }

    gallery.appendChild(card);
  });
}

function buildFavorites() {
  const grid = document.getElementById("favGrid");
  favoritesData.forEach((group) => {
    const card = document.createElement("div");
    card.className = "fav-card";

    const h3 = document.createElement("h3");
    h3.innerHTML = `<span>${group.icon}</span> ${group.title}`;
    card.appendChild(h3);

    const ul = document.createElement("ul");
    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    card.appendChild(ul);

    grid.appendChild(card);
  });
}

/* ---------------------------------------------------------------------
   Music toggle — visitor's own uploaded song (song.mp3)
--------------------------------------------------------------------- */
function wireMusic() {
  const btn = document.getElementById("musicToggle");
  const audio = document.getElementById("bgMusic");

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => btn.classList.add("playing")).catch(() => {
        alert("Add your song file as \"song.mp3\" next to index.html to enable music.");
      });
    } else {
      audio.pause();
      btn.classList.remove("playing");
    }
  });
}

/* ---------------------------------------------------------------------
   Heart-burst effect on every button click
--------------------------------------------------------------------- */
function wireHeartBurstOnAllButtons() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button, .photo-card");
    if (!target) return;
    spawnHearts(e.clientX, e.clientY);
  });
}

function spawnHearts(x, y) {
  const count = 6;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    const dx = (Math.random() - 0.5) * 90;
    const rot = (Math.random() - 0.5) * 60;
    heart.style.setProperty("--dx", dx + "px");
    heart.style.setProperty("--rot", rot + "deg");
    heart.style.animationDelay = (i * 30) + "ms";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
}
