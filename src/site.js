const $ = (s) => document.querySelector(s);
function clock() {
  $("time").textContent = new Date().toLocaleTimeString("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
}
clock();
setInterval(clock, 10000);
function menu(open) {
  $("#links").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").onclick = () => menu(!$("#links").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
const canvas = $("canvas"),
  ctx = canvas.getContext("2d"),
  root = document.documentElement;
let w,
  h,
  t = 0,
  last = 0,
  paused = matchMedia("(prefers-reduced-motion:reduce)").matches,
  visible = true;
if (localStorage.theme === "dark") root.classList.add("dark");
$("#theme").onclick = () => {
  localStorage.theme = root.classList.toggle("dark") ? "dark" : "light";
  paint();
};
function resize() {
  const d = Math.min(devicePixelRatio, 2);
  w = canvas.offsetWidth;
  h = canvas.offsetHeight;
  canvas.width = w * d;
  canvas.height = h * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  paint();
}
function paint() {
  ctx.clearRect(0, 0, w, h);
  const mobile = innerWidth <= 760,
    cols = Math.round(w / (mobile ? 5 : 7)),
    rows = mobile ? 46 : 68;
  ctx.fillStyle = getComputedStyle(root).getPropertyValue("--art");
  for (let i = 0; i <= cols; i++) {
    let x = i / cols,
      u = mobile ? x : (x - 0.27) / 0.73;
    if (u < 0) continue;
    ctx.globalAlpha = Math.min(1, u * 2.15) ** 1.7 * 0.91;
    ctx.beginPath();
    for (let j = 0; j <= rows; j++) {
      let v = j / rows,
        a = u * 7.9 - v * 3.9 + 0.32 * Math.sin(t + v * 4);
      let y =
        0.51 +
        (v - 0.5) * 0.43 +
        (0.24 * Math.sin(a - 0.9) +
          0.072 * Math.sin(a * 1.72 + 0.4 + t * 0.35)) *
          Math.min(1, u * 2.1) +
        0.05 * Math.sin(u * 12 + v * 4 + t);
      let r = (mobile ? 1.1 : 1.52) * (0.55 + 0.7 * v) * (0.65 + 0.4 * u);
      let px = x * w,
        py = (0.5 + (y - 0.51) * 0.75) * h;
      ctx.moveTo(px + r, py);
      ctx.arc(px, py, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }
}
function frame(now) {
  if (!paused && visible && now - last > 48) {
    t += Math.min(80, now - last) * 0.00042;
    last = now;
    paint();
  }
  requestAnimationFrame(frame);
}
function controls() {
  $("#pause").setAttribute(
    "aria-label",
    paused ? "Play animation" : "Pause animation",
  );
  $("#pause").innerHTML =
    '<svg viewBox="0 0 20 20">' +
    (paused
      ? '<path d="M6 4l10 6-10 6Z"/>'
      : '<path d="M7 5v10m6-10v10" style="stroke-width:2.6"/>') +
    "</svg>";
}
$("#pause").onclick = () => {
  paused = !paused;
  controls();
};
new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
resize();
addEventListener("resize", resize);
controls();
requestAnimationFrame(frame);

for (const card of document.querySelectorAll(".card")) {
  const dialog = document.getElementById(card.getAttribute("aria-controls"));
  card.onclick = () => dialog.showModal();
  dialog.onclick = (e) => {
    const r = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom)
    )
      dialog.close();
  };
}
