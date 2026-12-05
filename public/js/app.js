// App state, footer controls, name field and screen flow.
const st = { i: 0, cnt: FL.map(() => 0), mode: "build", name: "" };
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const ic = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const CH_L = ic("M15 5l-7 7 7 7"),
  CH_R = ic("M9 5l7 7-7 7"),
  RE = ic("M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5");
function showName(fade, delay) {
  const e = $("nm");
  e.textContent = st.name;
  e.className = "";
  e.style.animationDelay = "";
  if (fade && st.name) {
    void e.offsetWidth;
    e.className = "fade";
    e.style.animationDelay = delay + 0.4 + "s";
  }
}
function draw(animCur) {
  const items = [];
  let d = 0;
  FL.forEach((f, i) => {
    const n = st.cnt[i];
    if (!n) return;
    if (st.mode === "final") {
      items.push({ i, n, anim: 1, d });
      d += n * 0.09 + 0.6;
    } else if (i <= st.i)
      items.push({ i, n, anim: i === st.i && animCur, d: 0 });
  });
  items.sort((a, b) => FL[b.i].L - FL[a.i].L);
  $("art").innerHTML =
    DEFS + items.map((x) => ring(x.i, x.n, x.anim, x.d)).join("") + centre();
  showName(st.mode === "final", d);
}
function controls() {
  const f = FL[st.i],
    last = st.i === FL.length - 1,
    any = st.cnt.some(Boolean);
  if (st.mode === "final") {
    $("ctl").innerHTML =
      `<div class="row"><button class="pill" data-a="replay">${RE} Replay</button><button class="pill ghost" data-a="reset">Start over</button></div>`;
    return;
  }
  $("ctl").innerHTML =
    `<div class="meta"><svg class="pv" viewBox="-32 -60 64 66" aria-hidden="true"><path d="${f.d(54, (f.w * 54) / f.L)}" fill="url(#g${st.i})" stroke="rgba(70,30,45,.2)" stroke-width="1"/></svg>${f.n} <span>· ${st.i + 1} of ${FL.length}</span></div><div class="q">How many petals?</div>
<div class="row"><button class="circ" data-a="prev" ${st.i ? "" : "disabled"} aria-label="Previous flower">${CH_L}</button>
<div class="pills">${Array.from({ length: 10 }, (_, k) => `<button data-n="${k + 1}" class="${st.cnt[st.i] === k + 1 ? "on" : ""}">${k + 1}</button>`).join("")}</div>
${last ? `<button class="pill" data-a="finish" ${st.cnt[st.i] ? "" : "disabled"}>Finish ${CH_R}</button>` : `<button class="circ" data-a="next" ${st.cnt[st.i] ? "" : "disabled"} aria-label="Next flower">${CH_R}</button>`}</div>
${any && !last ? `<button class="link" data-a="finish">Finish now</button>` : ""}${last ? `<input id="nameIn" maxlength="24" placeholder="Write your name" value="${esc(st.name)}" autocomplete="off" spellcheck="false" aria-label="Your name">` : ""}`;
  if ($("nameIn"))
    $("nameIn").addEventListener("input", (e) => {
      st.name = e.target.value.trim();
      $("nm").textContent = st.name;
    });
}
function go(i) {
  st.i = i;
  controls();
  draw(true);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.n) {
    st.cnt[st.i] = +b.dataset.n;
    controls();
    draw(true);
    return;
  }
  const a = b.dataset.a;
  if (a === "next") go(st.i + 1);
  else if (a === "prev") go(st.i - 1);
  else if (a === "finish") {
    st.mode = "final";
    controls();
    draw();
  } else if (a === "replay") draw();
  else if (a === "reset") {
    st.mode = "build";
    st.cnt = FL.map(() => 0);
    st.name = "";
    go(0);
  }
});
controls();
draw();
