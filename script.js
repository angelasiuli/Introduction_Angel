const W = 2016, H = 864;
const $ = (s) => document.querySelector(s);
const stage = $("#stage"), scroller = $("#scroller"), pop = $("#pop"), song = $("#song"), musicBtn = $("#music");

/* where every piece sits in the room: [x, y, width, height] on a 2016 x 864 canvas */
const P = {
  window: [264, 155, 201, 323], mirror: [99, 305, 132, 126], laptop: [1500, 423, 80, 61], chandelier: [551, 0, 235, 285],
  polaroid1: [540, 268, 126, 145], polaroid2: [662, 278, 124, 144],
  circe: [1420, 123, 71, 108], cosmos: [1505, 123, 71, 108], cruel: [1590, 123, 72, 108], sunrise: [1676, 123, 72, 108],
  plush2: [1418, 252, 50, 62], cd: [1538, 247, 84, 64], plush1: [1680, 249, 105, 66],
  telescope: [292, 513, 198, 235], headphones: [70, 438, 67, 84], lightstick: [146, 448, 81, 112], apple: [392, 422, 39, 44],
  skates: [1640, 343, 95, 82], mic: [1436, 382, 44, 88], controller: [1590, 426, 69, 44], sketch: [800, 458, 68, 62],
  mannequin: [1045, 445, 96, 320], palette: [1864, 404, 62, 70], bouquet: [912, 362, 126, 116], chibi: [715, 420, 107, 82],
  letter: [585, 430, 76, 59], map: [30, 728, 230, 128], angel: [1147, 236, 298, 613], title: [865, 26, 511, 140],
};

const fig = (file, caption) => `<figure><img src="assets/${file}.webp" alt=""><figcaption>${caption}</figcaption></figure>`;
const shot = (file, caption) => `<figure><img src="assets/${file}.webp" alt="${caption}"><figcaption>${caption}</figcaption></figure>`;
const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const IG = link("https://www.instagram.com/angelasiuli", "Instagram");
const IN = link("https://www.linkedin.com/in/beh-siu-li", "LinkedIn");
const SPOTIFY = link("https://open.spotify.com/user/7a5bouipt01go0jhnrobn4ihn", "Spotify");

/* what each thing says when clicked */
const POPS = {
  about: ["hi, i'm Angel", `<div class="tabs">
      <button type="button" data-tab="me" aria-pressed="true">me</button><button type="button" data-tab="values" aria-pressed="false">values</button><button type="button" data-tab="likes" aria-pressed="false">likes</button><button type="button" data-tab="dislikes" aria-pressed="false">dislikes</button></div>
    <section data-panel="me"><p>I'm a 7th semester (turning 8th soon) Information Systems student at Institut Teknologi Sepuluh Nopember, Surabaya.</p>
      <p>INFJ / ENFJ, depending on the day.</p>
      <p>I love meeting new people, so yes, please reach out. I wanna get to know you, we might be besties.</p>
      <p><b>Academics?</b> Check my LinkedIn.</p><div class="links">${IG}${IN}</div></section>
    <section data-panel="values" hidden><ul>
      <li>I love abstract convos as much as I love normal convos. Wanna talk about metaphysics?</li>
      <li>I'm an empath. Be kind to others.</li>
      <li>Lowkey a try hard (I give up on being nonchalant haha). I want to put effort and love in everything I do.</li>
      <li>I love healthy competition. I'm quite a competitive person, but sportsmanship is no. 1.</li>
      <li>I don't gatekeep, besides my fav underground artists lol. Let's grow together!!</li></ul></section>
    <section data-panel="likes" hidden><ul><li>COFFEE, samyang and soto</li><li>Cats</li><li>Meeting new people</li><li>Learning new things (I love learning)</li></ul></section>
    <section data-panel="dislikes" hidden><ul><li>Ppl who judge others too much (we're all just living and trying our best)</li><li>Ppl</li><li>Worms</li></ul></section>`],
  names: ["i have two names", `<p>Hehe. <b>Beh Siu Li</b> and <b>Angelina Stephanie</b>.</p><p>Both are me.</p>`],
  window: ["out the window", `<p>I love learning languages. Right now it's Mandarin and Japanese.</p>`],
  telescope: ["look up", `<p>I love astronomy and physics, and I'm always open for conversations about them. Yesss.</p><p>Let's nerd out together.</p>`],
  makeup: ["makeup desk", `<img class="big" src="assets/makeup.webp" alt="A pink makeup palette"><p>I love makeup and I'll give you good tips and recs, girliess.</p>`],
  sewing: ["sewing corner", `<p>I'm learning how to sew right now. I love fashion.</p>`],
  books: ["my fav books", `<p>I love reading fiction and fantasy.</p><div class="grid" style="--cols:2">${fig("circe", "Circe, Madeline Miller")}${fig("cosmos", "Cosmos, Carl Sagan")}${fig("cruel", "The Cruel Prince")}${fig("sunrise", "Sunrise on the Reaping")}</div>`],
  music: ["music and movies", `<p>Current song: <b>Gnossienne No. 1</b></p>
    <p>I love classical music, but also a ton of other genres. Fun fact: I have over 480 playlists on Spotify.</p>
    <p>Let's be moots! Want my Spotify code? Ask me lol.</p><div class="links">${SPOTIFY}</div>
    <p><b>movies and shows i like</b></p><div class="grid">${fig("alice", "Alice in Borderland")}${fig("blade", "Blade Runner")}${fig("interstellar", "Interstellar")}${fig("dune", "Dune")}${fig("demon", "Demon Slayer")}</div>`],
  games: ["player 2 wanted", `<p>I love playing games.</p><div class="grid contain">${fig("minecraft", "Minecraft")}${fig("genshin", "Genshin")}${fig("resident", "Resident Evil")}</div><p>I love horror even though I'm scared of it.</p>`],
  laptop: ["on my laptop", `<p>Work side of me:</p><div class="links">${IN}</div><p>Play side of me:</p><div class="grid contain">${fig("minecraft", "Minecraft")}${fig("genshin", "Genshin")}${fig("resident", "Resident Evil")}</div>`],
  sketch: ["sketchbook", `<p>I love painting and designing.</p>`],
  skates: ["on ice", `<p>I love ice skating.</p>`],
  photos: ["hello hello", `<p>I love meeting new people. Yes, that includes you.</p>`],
  letter: ["ask me anything", `<p>Here are a few ideas, maybe? hehe</p><ul><li>"what's on repeat for you right now?"</li><li>"which horror game scared you most?"</li><li>"how was your China exchange?"</li><li>"what are you sewing?"</li><li>"wanna nerd out about space?"</li><li>"how do you keep breaking headphones??"</li></ul><div class="links">${IG}${IN}${SPOTIFY}</div>`],
  /* the five secrets */
  lightstick: ["secret found", `<p>I used to be a K-pop fan.</p>`, true],
  headphones: ["secret found", `<p>I've broken 8 headphones and earphones. Always the right side. Why??</p>`, true],
  apple: ["secret found", `<p>I have a genuine fear of worms.</p>`, true],
  mic: ["secret found", `<p>I sing a lot. Like, a lot a lot.</p><div class="shots">${shot("sing_win", "choir competition")}${shot("sing_friends", "choir friends")}${shot("sing_mirror", "backstage")}</div>`, true],
  years: ["case file: college", `<p>Mini college years in photos</p><ol class="case">
    <li><h3>Year 1</h3><p>Choir and singing jobs</p><div class="shots">${shot("sing_win", "competition day")}${shot("sing_friends", "choir friends")}</div></li>
    <li><h3>Year 2</h3><p>Volunteering and committee</p><div class="shots">${shot("volunteer", "eco brick project")}${shot("committee", "committee days")}</div></li>
    <li><h3>Year 3</h3><p>Joining organizations, China exchange</p><div class="shots">${shot("china", "China")}${shot("consulting", "consulting")}</div></li>
    <li><h3>Year 4</h3><p>Now!! XL FFL and thesis</p><div class="shots">${shot("ffl", "XL FFL")}${shot("college", "thesis era")}</div></li></ol>`],
  gift: ["secret found", `<img class="big" src="assets/gift.webp" alt="A handmade blue and white flower bouquet"><p>I love making handmade gifts.</p>`, true],
  all: ["you know too much", `<p>Okay, you found all five. Now you have to DM me.</p><div class="links">${IG}</div>`],
};

/* [piece, pop-up, small label on hover] */
const CLICK = [
  ["window", "window", "window"], ["mirror", "names", "mirror"], ["laptop", "laptop", "laptop"],
  ["polaroid1", "photos", "photos"], ["polaroid2", "photos", "photos"],
  ["circe", "books", "bookshelf"], ["cosmos", "books", "bookshelf"], ["cruel", "books", "bookshelf"], ["sunrise", "books", "bookshelf"],
  ["cd", "music", "music and movies"], ["telescope", "telescope", "telescope"], ["headphones", "headphones", "???"],
  ["lightstick", "lightstick", "???"], ["apple", "apple", "???"], ["mic", "mic", "???"], ["bouquet", "gift", "???"],
  ["skates", "skates", "ice skates"], ["controller", "games", "games"], ["sketch", "sketch", "sketchbook"],
  ["mannequin", "sewing", "sewing"], ["palette", "makeup", "makeup desk"], ["letter", "letter", "ask me anything"],
  ["map", "years", "my college map"],
  ["angel", "about", "about me"],
];
const SECRETS = 5;

function place(el, name) {
  const [x, y, w, h] = P[name];
  Object.assign(el.style, { left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` });
}
function add(tag, name, cls) {
  const el = document.createElement(tag);
  el.className = `sprite ${cls}`;
  el.innerHTML = `<img src="assets/${name}.webp" alt="">`;
  place(el, name);
  stage.append(el);
  return el;
}

/* decorations first, then clickable things on top */
add("div", "chandelier", "chandelier");
add("div", "title", "title").querySelector("img").alt = "Angel's Room";
add("div", "plush1", "plush");
add("div", "plush2", "plush");
add("div", "chibi", "chibi");
stage.insertAdjacentHTML("beforeend", `
  <span class="zzz" aria-hidden="true">z z</span>
  <div class="note welcome"><div class="paper"><h2>Welcome</h2><p class="quote">Stay a little, the tea is still warm.</p><p>Everything here is hiding something about me. Go on, touch things.</p></div></div>`);

stage.insertAdjacentHTML("beforeend", `<svg class="hanger" viewBox="0 0 76 60" aria-hidden="true"><path d="M38 8L14 58M38 8l22 50" stroke="#9e2a5c" stroke-width="3" fill="none"/><path d="M38 10L20 0l-2 18zM38 10L56 0l2 18z" fill="#aedbff" stroke="#5c78aa" stroke-width="2"/><circle cx="38" cy="10" r="5" fill="#96c8f5" stroke="#5c78aa" stroke-width="2"/></svg>`);

for (const [piece, id, label] of CLICK) {
  const el = add("button", piece, `item ${piece}${label === "???" ? " secret" : ""}`);
  el.type = "button";
  el.setAttribute("aria-label", label === "???" ? "a secret" : label);
  el.insertAdjacentHTML("beforeend", `<span class="tag" aria-hidden="true">${label}</span>`);
  el.addEventListener("click", (e) => { sparkle(e, el); open(id); });
}
stage.insertAdjacentHTML("beforeend", `<div class="note hello"><div class="paper">hi, it's Angel</div></div>`);

/* pop-ups and the secret counter */
const found = new Set();
let celebrate = false;
function open(id) {
  const [title, body, secret] = POPS[id];
  $("#popTitle").textContent = title;
  $("#popBody").innerHTML = body;
  pop.classList.toggle("wide", id === "years" || id === "mic" || id === "about");
  if (secret && !found.has(id)) {
    found.add(id);
    $("#found").textContent = found.size;
    celebrate = found.size === SECRETS;
  }
  if (!pop.open) pop.showModal();
  $("#popBody").scrollTop = 0;
}
$("#popBody").addEventListener("click", (e) => {
  const tab = e.target.closest("[data-tab]");
  if (!tab) return;
  for (const t of pop.querySelectorAll("[data-tab]")) t.setAttribute("aria-pressed", t === tab);
  for (const s of pop.querySelectorAll("[data-panel]")) s.hidden = s.dataset.panel !== tab.dataset.tab;
});
$("#popX").addEventListener("click", () => pop.close());
pop.addEventListener("click", (e) => { if (e.target === pop) pop.close(); });
pop.addEventListener("close", () => {
  if (celebrate) { celebrate = false; setTimeout(() => open("all"), 250); }
});

function sparkle(e, el) {
  const r = el.getBoundingClientRect();
  const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
  for (let i = 0; i < 8; i++) {
    const s = document.createElement("i");
    s.className = "spark";
    s.style.cssText = `left:${x - 7}px;top:${y - 7}px;--dx:${Math.cos(i * 0.785) * 48}px;--dy:${Math.sin(i * 0.785) * 48}px`;
    document.body.append(s);
    setTimeout(() => s.remove(), 750);
  }
}

/* changing quotes, the first two show up most */
const QUOTES = [
  ["Stay a little, the tea is still warm.", 3],
  ["Some of the best friends start as strangers who said hi.", 3],
  ["I hope something here makes you smile.", 1],
  ["You're just in time. I saved you a seat.", 1],
  ["May your day be as soft as this room.", 1],
];
const quoteEl = $(".quote");
setInterval(() => {
  const pool = QUOTES.filter(([q]) => q !== quoteEl.textContent).flatMap(([q, n]) => Array(n).fill(q));
  quoteEl.style.opacity = 0;
  setTimeout(() => { quoteEl.textContent = pool[Math.floor(Math.random() * pool.length)]; quoteEl.style.opacity = 1; }, 500);
}, 7000);

/* music: browsers only allow sound after a click, so it starts with the first one */
let muted = false;
song.volume = 0.45;
function playSong() { song.play().catch(() => {}); }
song.addEventListener("play", () => { musicBtn.setAttribute("aria-pressed", "true"); musicBtn.setAttribute("aria-label", "Turn music off"); });
song.addEventListener("pause", () => { musicBtn.setAttribute("aria-pressed", "false"); musicBtn.setAttribute("aria-label", "Play music"); });
musicBtn.addEventListener("click", () => { muted = !song.paused; muted ? song.pause() : playSong(); });
document.addEventListener("click", (e) => {
  if (!muted && song.paused && !e.target.closest("#music, [data-close-intro]")) playSong();
});

/* welcome pop-up: okay, close, or wait */
const intro = $("#intro");
const timer = setTimeout(closeIntro, 10000);
function closeIntro() {
  if (intro.classList.contains("gone")) return;
  clearTimeout(timer);
  intro.classList.add("gone");
  scroller.inert = false;
  scroller.focus({ preventScroll: true });
}
scroller.inert = true;
$("#okay").addEventListener("click", closeIntro);
$("[data-close-intro]").addEventListener("click", closeIntro);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeIntro(); });
$("#okay").focus();

/* sideways looking around: wheel, drag, swipe, arrow keys */
function centre() { scroller.scrollLeft = stage.offsetWidth * (1100 / W) - scroller.clientWidth / 2; }
centre();
scroller.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { scroller.scrollLeft += e.deltaY; e.preventDefault(); }
}, { passive: false });
let drag = null, dragged = false;
scroller.addEventListener("pointerdown", (e) => {
  dragged = false;
  if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, left: scroller.scrollLeft };
});
window.addEventListener("pointermove", (e) => {
  if (!drag) return;
  if (Math.abs(e.clientX - drag.x) > 6) { dragged = true; scroller.classList.add("dragging"); }
  scroller.scrollLeft = drag.left - (e.clientX - drag.x);
});
window.addEventListener("pointerup", () => { drag = null; scroller.classList.remove("dragging"); });
scroller.addEventListener("click", (e) => { if (dragged) { e.stopPropagation(); dragged = false; } }, true);

/* a little press sound on every button and link */
const press = new Audio("assets/click.mp3");
press.preload = "auto";
document.addEventListener("click", (e) => {
  if (!e.target.closest("button, a")) return;
  press.currentTime = 0;
  press.play().catch(() => {});
}, true);

/* look around: the room glides gently when the mouse is near the left or right side */
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
let pan = 0, panAt = 0, panning = false;
function glide() {
  const busy = !pan || pop.open || drag || scroller.inert;
  if (busy) { panning = false; return; }
  panAt = Math.max(0, Math.min(scroller.scrollWidth - scroller.clientWidth, panAt + pan));
  scroller.scrollLeft = panAt;
  requestAnimationFrame(glide);
}
window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || calm.matches) return;
  const x = e.clientX / window.innerWidth, edge = 0.22;
  const depth = x < edge ? -(edge - x) / edge : x > 1 - edge ? (x - 1 + edge) / edge : 0;
  /* stay still over things, so they are easy to click */
  pan = e.target.closest("#scroller") && !e.target.closest(".item") ? depth * 4 : 0;
  if (pan && !panning) { panning = true; panAt = scroller.scrollLeft; requestAnimationFrame(glide); }
});
document.documentElement.addEventListener("pointerleave", () => { pan = 0; });
