// SVG drawing: petal rings, the seed centre, gradients and shadows.
const rnd = (x) => {
  x = Math.sin(x * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function ring(fi, n, anim, d0) {
  const f = FL[fi];
  let g = "";
  for (let i = 0; i < n; i++) {
    const j = rnd(fi * 100 + i),
      j2 = rnd(fi * 100 + i + 50);
    const ang = fi * 37 + (360 / n) * i + (j - 0.5) * 6,
      L = f.L * (0.94 + j2 * 0.1),
      w = f.w * (0.92 + j * 0.16);
    const d = f.d(L, w);
    let veins = `M0 ${-L * 0.08}V${-L * 0.84}`;
    for (const sd of [-1, 1])
      for (let q = 1; q <= f.vn; q++)
        veins += `M0 ${-L * 0.1}Q${sd * w * 0.2} ${-L * 0.45} ${sd * w * (0.12 + (0.5 * q) / f.vn)} ${-L * 0.82}`;
    let extra = f.x ? f.x(L, w) : "";
    if (f.sp)
      for (let t = 0; t < 7; t++)
        extra += `<circle cx="${((rnd(fi * 9 + i * 13 + t) - 0.5) * w * 0.55).toFixed(1)}" cy="${(-L * (0.1 + 0.055 * t + rnd(i * 5 + t) * 0.04)).toFixed(1)}" r=".9" fill="${f.v}" opacity=".5"/>`;
    g += `<g transform="rotate(${ang.toFixed(1)})"><g class="${anim ? "grow" : ""}" style="animation-delay:${(d0 + i * 0.09).toFixed(2)}s">
<path d="${d}" fill="url(#g${fi})" stroke="rgba(70,30,45,.15)" stroke-width=".8"/>
<path d="${d}" fill="url(#sg)"/>
<path d="${d}" transform="scale(.5 .86)" fill="#fff" opacity=".16"/>
<path d="${veins}" stroke="${f.v}" stroke-width=".8" fill="none" opacity="${f.vo || 0.2}"/>${extra}
</g></g>`;
  }
  return `<g filter="url(#sh)">${g}</g>`;
}
function centre() {
  let s = "";
  for (let i = 1; i < 25; i++) {
    const r = 4.3 * Math.sqrt(i),
      a = (i * 137.5 * Math.PI) / 180;
    s += `<circle cx="${(r * Math.cos(a)).toFixed(1)}" cy="${(r * Math.sin(a)).toFixed(1)}" r="${(0.8 + i / 30).toFixed(2)}" fill="#4a2b08" opacity=".45"/>`;
  }
  return `<g filter="url(#sh)"><circle r="24" fill="url(#ctr)" stroke="rgba(80,45,10,.35)" stroke-width=".8"/>${s}</g>`;
}
const DEFS = `<defs><filter id="sh" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#3a2a30" flood-opacity=".22"/></filter>
<radialGradient id="ctr" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#f3cf6a"/><stop offset=".6" stop-color="#c78a1c"/><stop offset="1" stop-color="#7a4a10"/></radialGradient>
<linearGradient id="sg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".15"/><stop offset=".28" stop-color="#000" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient>
${FL.map((f, i) => `<linearGradient id="g${i}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${f.c[0]}"/><stop offset=".55" stop-color="${f.c[1]}"/><stop offset="1" stop-color="${f.c[2]}"/></linearGradient>`).join("")}</defs>`;
