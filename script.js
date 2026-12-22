
const PROJECTS = [
  { title: "TastyBite", kind: "shop", tag: "Full-stack", image: "images/tastybite.jpg",
    desc: "Full-stack responsive web application for mobile, tablet, and desktop.",
    part: "Full-stack: React front end, Node.js and Express API, JWT authentication.",
    proof: "Live on Vercel and Render, with a cloud MySQL (TiDB) database.",
    points: ["React front end with Node.js and Express API and JWT authentication.", "Database moved to the cloud with MySQL (TiDB Cloud).", "Deployed on Vercel and Render; debugged API errors during redeployment."],
    stack: "React, Node.js, Express, MySQL, JWT, Vercel, Render",
    live: "https://tasty-bite-five-rho.vercel.app/", repo: "#" /* PLACEHOLDER: GitHub repo link */ },
  { title: "Tripto", kind: "travel", tag: "Full-stack", image: "images/tripto.jpg",
    desc: "Graduation project: a travel platform for accommodations, restaurant reservations, and local activities.",
    part: "Graduation project, built full-stack: booking flows, admin dashboard and voice assistant.",
    proof: "QR-code booking verification and an NLP-powered voice assistant.",
    points: ["Admin dashboard with role-based access and secure authentication.", "QR-code booking verification, password recovery, and automated email authentication.", "NLP-powered voice assistant and RESTful APIs."],
    stack: "React, Node.js, Express.js, MySQL, REST APIs",
    live: "" /* add the Tripto link here when you have one */, repo: "#" },
  { title: "Ishtirak", kind: "meter", tag: "Next.js and AI", image: "images/Ishtirak.jpg",
    desc: "Smarter electricity management for Lebanon: customers track consumption and bills, staff verify meter readings. Built at TechTalks as team leader.",
    part: "Team leader: coordinated the team, migrated the database and built the AI meter reading.",
    proof: "Gemini AI reads the meters, with a worker step to review and confirm any error.",
    points: ["Built with Next.js and React.", "AI meter reading with Gemini AI.", "Worker verification step to review and confirm readings.", "Migrated MySQL to PostgreSQL and Prisma to Drizzle ORM."],
    stack: "Next.js, React, PostgreSQL, Drizzle ORM, Gemini AI",
    live: "https://techtalks-ishtirak.vercel.app/", repo: "" },
  { title: "Glow4LifeBeauty", kind: "beauty", tag: "WordPress", image: "images/glow4life.jpg",
    desc: "WordPress e-commerce website for a beauty and cosmetics brand.",
    part: "WordPress development, page layouts and content presentation.",
    proof: "Live e-commerce website for a beauty and cosmetics brand.",
    points: ["Improved content presentation and page layouts.", "Handled WordPress development tasks."],
    stack: "WordPress, CSS, JavaScript",
    live: "https://glow4lifebeauty.com/", repo: "" },
  { title: "Encoding Innovations", kind: "corp", tag: "Client website", image: "images/encoding.jpg",
    desc: "Corporate website for a technology and digital services company.",
    part: "Front-end interface improvements and responsive page layouts.",
    proof: "Live corporate website for a technology and digital services company.",
    points: ["Front-end interface improvements and page layouts.", "Responsive presentation across devices."],
    stack: "HTML, CSS, JavaScript",
    live: "https://encodinginnovations.com/", repo: "" },
  { title: "InternGrub Control System", kind: "admin", tag: "Internal system", image: "images/interngrub.jpg",
    desc: "Online control management system used internally at InternGrub.",
    part: "Front-end development, basic PHP back-end tasks and testing.",
    proof: "Internal management system used at InternGrub.",
    points: ["Front-end development and interface improvements.", "Basic PHP back-end tasks, functionality testing, and revisions."],
    stack: "HTML, CSS, JavaScript, PHP",
    live: "", repo: "" }
];

/* ---------- 2. Helpers + generated cover art ---------- */
document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;

const COVERS = {
  shop: '<i class="b1"></i><i class="b2"></i><i class="b2"></i><i class="b2"></i>',
  travel: '<i class="dot"></i><i class="b1"></i><i class="b2"></i><i class="b2"></i>',
  meter: '<i class="gauge"></i><i class="ln"></i><i class="ln s"></i><i class="ln m"></i>',
  beauty: '<i class="b1"></i><i class="b2 r"></i><i class="b2 r"></i><i class="b1"></i>',
  corp: '<i class="b1"></i><i class="ln"></i><i class="ln s"></i><i class="ln m"></i>',
  admin: '<i class="side"></i><i class="ln"></i><i class="ln s"></i><i class="ln"></i><i class="ln m"></i>'
};
const cover = p => `<div class="cover k-${p.kind}"><div class="win"><div class="bar"><u></u><u></u><u></u></div><div class="scr">${COVERS[p.kind] || ""}</div></div></div>`;
const chips = s => s.split(", ").map(t => `<span>${esc(t)}</span>`).join("");
const thumb = p => `<div class="thumb">${cover(p)}<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.remove()"><span class="tag">${esc(p.tag)}</span></div>`;

/* ---------- 3. Modal (project details + certificates) ---------- */
const modal = $("#modal"); let lastFocus;
function openModal(i) {
  const p = PROJECTS[i]; lastFocus = document.activeElement; $("#m-img").classList.remove("cert");
  $("#m-img").innerHTML = thumb(p);
  $("#m-title").textContent = p.title; $("#m-desc").textContent = p.desc;
  $("#m-list").innerHTML = p.points.map(t => `<li>${esc(t)}</li>`).join("");
  $("#m-stack").className = "chips"; $("#m-stack").innerHTML = chips(p.stack);
  const link = (u, t, cls) => u && u !== "#" ? `<a class="btn ${cls}" href="${esc(u)}" target="_blank" rel="noopener">${t}<span class="arr">↗</span></a>` : "";
  $("#m-links").innerHTML = link(p.live, "Live site", "primary") + link(p.repo, "Code", "");
  modal.hidden = false; document.body.style.overflow = "hidden"; $("#m-close").focus();
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
$("#m-close").onclick = closeModal;
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* ---------- 4. Nav: solid on scroll, mobile menu, active link, sliding underline ---------- */
const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
const onScroll = () => nav.classList.toggle("solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

const links = [...menu.querySelectorAll("a")];
const pill = document.createElement("i"); pill.className = "pill"; menu.appendChild(pill);
let cur, hov = false;
function place(a) {
  if (!a) { pill.style.opacity = 0; return; }
  pill.style.opacity = 1; pill.style.transform = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth / 100})`;
}
links.forEach(a => a.addEventListener("pointerenter", () => { hov = true; place(a); }));
menu.addEventListener("pointerleave", () => { hov = false; place(cur); });
addEventListener("resize", () => place(cur));
const spy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) {
    links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    cur = links.find(a => a.classList.contains("on")); if (!hov) place(cur);
  }
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

/* ---------- 5. Scroll reveal ---------- */
const io = new IntersectionObserver(es => {
  es.filter(en => en.isIntersecting)
    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
    .forEach((en, k) => { en.target.style.transitionDelay = Math.min(k, 6) * 110 + "ms"; en.target.classList.add("in"); io.unobserve(en.target); });
}, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- 6. Projects: editorial rows ---------- */
const btnLink = (u, t) => u && u !== "#" ? `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${t}<span class="arr">↗</span></a>` : "";
const grid = $("#grid");
grid.className = "projects";
grid.innerHTML = PROJECTS.map((p, i) => `
  <article class="proj" data-i="${i}">
    <button class="proj-media" type="button" data-open="${i}" aria-label="Open details for ${esc(p.title)}">
      ${cover(p)}<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.remove()">
      <span class="proj-pill">View details <i>→</i></span>
    </button>
    <div class="proj-info">
      <p class="proj-no">${String(i + 1).padStart(2, "0")} — ${esc(p.tag)}</p>
      <h3 class="proj-title"><span>${esc(p.title)}</span></h3>
      <p class="proj-desc">${esc(p.desc)}</p>
      <dl class="proj-meta">
        <div><dt>My part</dt><dd>${esc(p.part)}</dd></div>
        <div><dt>Proof</dt><dd>${esc(p.proof)}</dd></div>
      </dl>
      <p class="proj-stack">${esc(p.stack.split(", ").join(" · "))}</p>
      <div class="actions">
        <button class="btn primary" type="button" data-open="${i}">View details<span class="arr">→</span></button>
        ${btnLink(p.live, "Live site")}${btnLink(p.repo, "Code")}
      </div>
    </div>
  </article>`).join("");
grid.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) openModal(+b.dataset.open); });
grid.querySelectorAll(".proj").forEach(el => io.observe(el));

/* ---------- 7. Contact tools: copy to clipboard, card spotlight, footer year ---------- */
const toast = $("#toast");
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); toast.textContent = b.dataset.label || "Copied"; }
  catch { toast.textContent = "Press Ctrl+C to copy: " + b.dataset.copy; }
  toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2200);
}));
if (matchMedia("(hover:hover)").matches) addEventListener("pointermove", e => {
  const el = e.target.closest && e.target.closest(".card,.skills>div"); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", e.clientX - r.left + "px"); el.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });
$("#yr").textContent = new Date().getFullYear();

/* ---------- 8. Motion: headline masks, preloader, progress, parallax, magnetic buttons, ticker ---------- */
const curtain = $("#curtain");
document.querySelectorAll("h1,h2").forEach(h => {
  const t = h.textContent.trim(); h.setAttribute("aria-label", t); h.classList.add("split");
  h.innerHTML = t.split(/\s+/).map((w, i) => `<span class="mask" aria-hidden="true"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
});
const ready = () => document.body.classList.add("ready");
if (reduce || !curtain) { curtain && curtain.remove(); ready(); }
else {
  const start = () => setTimeout(() => {
    curtain.classList.add("done"); setTimeout(ready, 500); setTimeout(() => curtain.remove(), 1700);
  }, Math.max(0, 1900 - performance.now()));
  document.readyState === "complete" ? start() : addEventListener("load", start);
}
const bar = $("#progress");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
}, { passive: true });

if (!reduce) {
  const aura = $("#aura"), orbs = [...document.querySelectorAll(".orb")], portrait = $(".portrait");
  let tx = innerWidth / 2, ty = innerHeight / 2, ax = tx, ay = ty, mx = 0, my = 0;
  addEventListener("pointermove", e => {
    if (!fine) return;
    tx = e.clientX; ty = e.clientY; mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; aura.classList.add("on");
  }, { passive: true });
  (function loop() {
    ax += (tx - ax) * .12; ay += (ty - ay) * .12;
    aura.style.transform = `translate3d(${ax}px,${ay}px,0)`;
    const s = Math.min(scrollY, 2500);
    orbs.forEach((o, i) => { const d = 30 + i * 20; o.style.translate = `${-mx * d}px ${-s * [.05, .09, .03][i] - my * d}px`; });
    if (portrait && innerWidth > 860) portrait.style.translate = `${-mx * 14}px ${-Math.min(scrollY, 900) * .06 - my * 10}px`;
    requestAnimationFrame(loop);
  })();
  if (fine) {
    let mag = null;
    addEventListener("pointermove", e => {
      const el = e.target.closest && e.target.closest(".btn,.copy");
      if (mag && mag !== el) mag.style.translate = "";
      mag = el; if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * .28}px ${(e.clientY - r.top - r.height / 2) * .4}px`;
    }, { passive: true });
  }
}
const tick = ["React", "Next.js", "Node.js", "Express", "WordPress", "JavaScript", "PostgreSQL", "MySQL", "Drizzle ORM", "PHP", "Gemini AI", "REST APIs", "Git"];
const mq = $("#marquee");
if (mq) mq.innerHTML = '<div class="track">' + [0, 1].map(() => tick.map(t => `<span>${t}</span>`).join("")).join("") + "</div>";

/* ---------- 9. Certificates: put the files in /images with these names, or edit the paths ---------- */
const CERTS = [
  { org: "TechTalks", role: "Software Engineering Intern (Team Leader)", date: "Nov 2026", image: "images/cert-techtalks.jpg" },
  { org: "InternGrub", role: "Front-End and WordPress Developer Intern", date: "Aug – Nov 2026", image: "images/cert-interngrub.jpg" }
];
$("#certs").innerHTML = CERTS.map((c, i) => `
  <article class="cert reveal" data-cert="${i}" tabindex="0" role="button" aria-label="View ${esc(c.org)} certificate">
    <div class="cthumb"><i class="seal">✦</i><img src="${esc(c.image)}" alt="" loading="lazy" onerror="this.remove()"></div>
    <div class="cbody"><h3>${esc(c.org)}</h3><p>${esc(c.role)}</p><span class="cdate">${esc(c.date)}</span></div>
  </article>`).join("");
function openCert(i) {
  const c = CERTS[i]; lastFocus = document.activeElement;
  const box = $("#m-img"); box.classList.add("cert");
  box.innerHTML = `<img src="${esc(c.image)}" alt="${esc(c.org)} certificate">`;
  box.firstChild.onerror = function () { this.replaceWith(Object.assign(document.createElement("p"), { textContent: "Certificate image coming soon." })); };
  $("#m-title").textContent = c.org + " certificate"; $("#m-desc").textContent = c.role + ", " + c.date;
  $("#m-list").innerHTML = ""; $("#m-stack").className = "chips"; $("#m-stack").innerHTML = "";
  $("#m-links").innerHTML = `<a class="btn sm primary" href="${esc(c.image)}" target="_blank" rel="noopener">Open full size<span class="arr">↗</span></a>`;
  modal.hidden = false; document.body.style.overflow = "hidden"; $("#m-close").focus();
}
document.addEventListener("click", e => { const t = e.target.closest("[data-cert]"); if (t) openCert(+t.dataset.cert); });
document.addEventListener("keydown", e => {
  const t = e.target.closest && e.target.closest(".cert");
  if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCert(+t.dataset.cert); }
});
document.querySelectorAll(".cert.reveal").forEach(el => {
  io.observe(el);
  /* once revealed, drop the reveal class so the hover lift works */
  el.addEventListener("transitionend", function h(e) {
    if (e.propertyName === "transform" && el.classList.contains("in")) { el.classList.remove("reveal"); el.style.transitionDelay = ""; el.removeEventListener("transitionend", h); }
  });
});

/* ---------- 10. Count-up numbers ---------- */
document.querySelectorAll("[data-count]").forEach(el => {
  const end = +el.dataset.count;
  if (reduce) return;
  el.textContent = "0";
  const o = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; o.disconnect();
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  });
  o.observe(el);
});

/* ---------- 11. Code section: types a short snippet about how I work ---------- */
(() => {
  const box = $("#codebox"); if (!box) return;
  const pre = $("#codePre"), gutter = $("#codeGutter"), replay = $("#replay");
  const CODE = [
    'const maya = {',
    '  role: "Junior Full-Stack & WordPress Developer",',
    '  based: "Akkar, Lebanon",',
    '  education: "B.S. Computer Science, LIU (2026)",',
    '  frontEnd: ["HTML", "CSS", "JavaScript", "React", "Next.js"],',
    '  backEnd: ["Node.js", "Express", "PHP", "PostgreSQL"],',
    '  cms: "WordPress",',
    '  leading: "Ishtirak at TechTalks",',
    '};',
    '',
    'function build(idea) {',
    '  const design = makeResponsive(idea);',
    '  const app = connect(design, maya.backEnd);',
    '  return deploy(app, ["Vercel", "Render"]);',
    '}',
    '',
    'build("your next project"); // live and tested'
  ].join("\n");
  const lines = CODE.split("\n").length;
  pre.style.setProperty("--lines", lines);
  gutter.innerHTML = Array.from({ length: lines }, (_, i) => `<span>${i + 1}</span>`).join("");

  /* tiny highlighter: comment | string | keyword | function call | property */
  const TOK = /(\/\/.*$)|("(?:[^"\\]|\\.)*"?)|\b(const|function|return)\b|\b([A-Za-z_]\w*)(?=\()|\b([A-Za-z_]\w*)(?=:)/g;
  const hlLine = line => {
    let out = "", last = 0, m; TOK.lastIndex = 0;
    while ((m = TOK.exec(line))) {
      out += esc(line.slice(last, m.index));
      out += `<i class="${m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "f" : "p"}">${esc(m[0])}</i>`;
      last = TOK.lastIndex;
    }
    return out + esc(line.slice(last));
  };
  const paint = n => { pre.innerHTML = CODE.slice(0, n).split("\n").map(hlLine).join("\n") + '<span class="caret"></span>'; };

  let raf = 0;
  const run = () => {
    cancelAnimationFrame(raf); box.classList.remove("is-done");
    if (reduce) { paint(CODE.length); box.classList.add("is-done"); return; }
    const t0 = performance.now();
    const step = t => {
      const n = Math.min(CODE.length, Math.floor((t - t0) / 9));
      paint(n);
      if (n < CODE.length) raf = requestAnimationFrame(step); else box.classList.add("is-done");
    };
    raf = requestAnimationFrame(step);
  };
  replay.addEventListener("click", run);
  paint(0);
  if ("IntersectionObserver" in window) {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { o.disconnect(); run(); } }, { threshold: .4 });
    o.observe(box);
  } else run();
})();