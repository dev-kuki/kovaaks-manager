// Theme engine: surface (liquid glass), fonts, colours, wallpaper, layout and the animated background.
// Everything is applied through CSS variables / data-attributes on <html>, so css/app.css stays static.

// ── fonts ─────────────────────────────────────────────────────────────────────
// Each font loads from Google Fonts only when something selects it, so unused fonts cost nothing.
const Fonts = (() => {
  const S = (id, label, fam, spec, kind, extra = {}) => ({ id, label, fam, spec, kind, ...extra })
  const LIST = [
    S("archivo-x", "Archivo Expanded", "Archivo", "Archivo:wdth,wght@62..125,400..800", "display", { stretch: 125 }),
    S("archivo-c", "Archivo Condensed", "Archivo", "Archivo:wdth,wght@62..125,400..800", "display", { stretch: 70 }),
    S("archivo", "Archivo", "Archivo", "Archivo:wdth,wght@62..125,400..800", "sans"),
    S("big-shoulders", "Big Shoulders Display", "Big Shoulders Display", "Big+Shoulders+Display:wght@400..800", "display"),
    S("barlow-c", "Barlow Condensed", "Barlow Condensed", "Barlow+Condensed:wght@400;500;600;700", "display"),
    S("chakra", "Chakra Petch", "Chakra Petch", "Chakra+Petch:wght@400;500;600;700", "display"),
    S("rajdhani", "Rajdhani", "Rajdhani", "Rajdhani:wght@400;500;600;700", "display"),
    S("oxanium", "Oxanium", "Oxanium", "Oxanium:wght@400..700", "display"),
    S("unbounded", "Unbounded", "Unbounded", "Unbounded:wght@400..700", "display"),
    S("syne", "Syne", "Syne", "Syne:wght@400..800", "display"),
    S("anybody", "Anybody", "Anybody", "Anybody:wght@400..700", "display"),
    S("bricolage", "Bricolage Grotesque", "Bricolage Grotesque", "Bricolage+Grotesque:wght@400..800", "display"),
    S("sora", "Sora", "Sora", "Sora:wght@400..700", "sans"),
    S("hanken", "Hanken Grotesk", "Hanken Grotesk", "Hanken+Grotesk:wght@400..700", "sans"),
    S("onest", "Onest", "Onest", "Onest:wght@400..700", "sans"),
    S("figtree", "Figtree", "Figtree", "Figtree:wght@400..700", "sans"),
    S("manrope", "Manrope", "Manrope", "Manrope:wght@400..700", "sans"),
    S("schibsted", "Schibsted Grotesk", "Schibsted Grotesk", "Schibsted+Grotesk:wght@400..700", "sans"),
    S("dmsans", "DM Sans", "DM Sans", "DM+Sans:wght@400..700", "sans"),
    S("outfit", "Outfit", "Outfit", "Outfit:wght@400..700", "sans"),
    S("redhat", "Red Hat Display", "Red Hat Display", "Red+Hat+Display:wght@400..700", "sans"),
    S("barlow", "Barlow", "Barlow", "Barlow:wght@400;500;600;700", "sans"),
    S("exo2", "Exo 2", "Exo 2", "Exo+2:wght@400..700", "sans"),
    S("plexsans", "IBM Plex Sans", "IBM Plex Sans", "IBM+Plex+Sans:wght@400;500;600;700", "sans"),
    S("geist", "Geist", "Geist", "Geist:wght@400..700", "sans"),
    S("spacegrotesk", "Space Grotesk", "Space Grotesk", "Space+Grotesk:wght@400..700", "sans"),
    S("fraunces", "Fraunces", "Fraunces", "Fraunces:wght@400..700", "serif"),
    S("newsreader", "Newsreader", "Newsreader", "Newsreader:wght@400..700", "serif"),
    S("instrument-serif", "Instrument Serif", "Instrument Serif", "Instrument+Serif", "serif"),
    S("martian", "Martian Mono", "Martian Mono", "Martian+Mono:wght@400..600", "mono"),
    S("jetbrains", "JetBrains Mono", "JetBrains Mono", "JetBrains+Mono:wght@400..700", "mono"),
    S("plexmono", "IBM Plex Mono", "IBM Plex Mono", "IBM+Plex+Mono:wght@400;500;600", "mono"),
    S("dmmono", "DM Mono", "DM Mono", "DM+Mono:wght@400;500", "mono"),
    S("spacemono", "Space Mono", "Space Mono", "Space+Mono:wght@400;700", "mono"),
    S("fragment", "Fragment Mono", "Fragment Mono", "Fragment+Mono", "mono"),
    S("azeret", "Azeret Mono", "Azeret Mono", "Azeret+Mono:wght@400..700", "mono"),
    S("geistmono", "Geist Mono", "Geist Mono", "Geist+Mono:wght@400..700", "mono"),
    S("monocraft", "Monocraft", "Monocraft", null, "pixel"),
    S("pressstart", "Press Start 2P", "Press Start 2P", "Press+Start+2P", "pixel"),
    S("silkscreen", "Silkscreen", "Silkscreen", "Silkscreen:wght@400;700", "pixel"),
    S("vt323", "VT323", "VT323", "VT323", "pixel"),
    S("system", "System UI", null, null, "system"),
    S("system-mono", "System mono", null, null, "systemmono"),
  ]
  const BY = Object.fromEntries(LIST.map(f => [f.id, f]))
  const FALLBACK = { display: "system-ui, sans-serif", sans: "system-ui, sans-serif", serif: "Georgia, serif", mono: "ui-monospace, Menlo, Consolas, monospace", pixel: "ui-monospace, monospace", system: "system-ui, -apple-system, 'Segoe UI', sans-serif", systemmono: "ui-monospace, Menlo, Consolas, monospace" }
  const PACKS = [
    { id: "scoreboard", name: "Scoreboard", head: "archivo-x", body: "hanken", mono: "martian" },
    { id: "hud", name: "HUD", head: "oxanium", body: "exo2", mono: "jetbrains" },
    { id: "pit", name: "Pit crew", head: "big-shoulders", body: "barlow", mono: "azeret" },
    { id: "terminal", name: "Terminal", head: "plexmono", body: "plexsans", mono: "plexmono" },
    { id: "editorial", name: "Editorial", head: "fraunces", body: "schibsted", mono: "dmmono" },
    { id: "soft", name: "Soft", head: "outfit", body: "figtree", mono: "dmmono" },
    { id: "loud", name: "Loud", head: "unbounded", body: "dmsans", mono: "spacemono" },
    { id: "pixel", name: "Pixel", head: "monocraft", body: "monocraft", mono: "monocraft" },
    { id: "system", name: "System", head: "system", body: "system", mono: "system-mono" },
  ]
  const loaded = new Set()
  function ensure(id) {
    const f = BY[id]; if (!f || !f.spec || loaded.has(id)) return
    loaded.add(id)
    const l = document.createElement("link"); l.rel = "stylesheet"; l.dataset.font = id
    l.href = `https://fonts.googleapis.com/css2?family=${f.spec}&display=swap`
    document.head.appendChild(l)
  }
  function stack(id) {
    const f = BY[id] || BY.system
    return (f.fam ? `"${f.fam}", ` : "") + FALLBACK[f.kind]
  }
  return { LIST, BY, PACKS, ensure, stack }
})()

// ── wallpaper: an optional image behind everything, stored locally ───────────
const Wallpaper = (() => {
  const KEY = "km-wallpaper"
  const get = () => { try { return localStorage.getItem(KEY) || "" } catch { return "" } }
  function put(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY) } catch { return false } return true }
  // Big photos would blow the localStorage quota, so uploads are scaled down and re-encoded first.
  function fromFile(file, max = 1920) {
    return new Promise((res, rej) => {
      const img = new Image(), url = URL.createObjectURL(file)
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas")
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url)
        const data = c.toDataURL("image/jpeg", .82)
        put(data) ? res(data) : rej(new Error("image too large for browser storage"))
      }
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("couldn't read that image")) }
      img.src = url
    })
  }
  return { get, put, fromFile }
})()

// ── animated background: one fixed canvas behind the app ─────────────────────
const Background = (() => {
  let cv, ctx, raf = 0, last = 0, mode = "off", o = { speed: 1, intensity: .7, density: 1, parallax: false }
  let items = [], cells = [], mx = 0, my = 0, px = 0, py = 0, nextPop = 0
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches
  const CANVAS_MODES = ["targets", "reticles", "blocks", "stars", "embers", "snow", "rain", "pulse"]
  const BASE = { targets: 0, reticles: 0, blocks: 34000, stars: 16000, embers: 26000, snow: 15000, rain: 11000, pulse: 0 }
  const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim()
  const light = () => document.documentElement.dataset.mode === "light"
  const pick = a => a[Math.floor(Math.random() * a.length)]
  const hexA = (h, a) => { h = (h || "#888888").replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); const n = parseInt(h, 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})` }
  function size() { cv.width = innerWidth; cv.height = innerHeight; seed() }

  // targets: shaded spheres drifting at different depths; every few seconds one is "hit" and respawns
  function mkTarget(fresh) {
    const z = .25 + Math.random() * .75, big = Math.min(cv.width, cv.height)
    return { x: Math.random() * cv.width, y: Math.random() * cv.height, z, r: (.05 + z * .1) * big * (.6 + Math.random() * .7),
      vx: (Math.random() - .5) * .22 * z, vy: (Math.random() - .5) * .16 * z, c: pick([0, 0, 1, 2]), born: fresh ? performance.now() : -9e9, pop: 0, p: Math.random() * 6.28 }
  }
  function mkReticle() {
    const z = .3 + Math.random() * .7
    return { x: Math.random() * cv.width, y: Math.random() * cv.height, z, r: 14 + z * 34, kind: Math.floor(Math.random() * 3), life: Math.random() * 600, max: 500 + Math.random() * 500, vy: -.05 - z * .1 }
  }
  function mk() {
    const r = Math.random(), p = { x: Math.random() * cv.width, y: Math.random() * cv.height, p: Math.random() * 6.28 }
    if (mode === "blocks") Object.assign(p, { s: pick([8, 8, 12, 16, 24]), v: .12 + r * .4, a: .14 + Math.random() * .2 })
    else if (mode === "stars") Object.assign(p, { s: 4, v: .12 + r * .3, a: .25 + Math.random() * .5 })
    else if (mode === "embers") Object.assign(p, { s: pick([4, 4, 8]), v: .35 + r * .9, a: .3 + Math.random() * .5, c: r < .5 })
    else if (mode === "snow") Object.assign(p, { s: pick([4, 4, 8]), v: .4 + r * .9, a: .25 + Math.random() * .5 })
    else if (mode === "rain") Object.assign(p, { s: 2, l: 14 + r * 18, v: 6 + Math.random() * 5, a: .16 + Math.random() * .3 })
    return p
  }
  function seed() {
    cells = []
    if (mode === "targets") { items = Array.from({ length: Math.max(5, Math.round(11 * o.density)) }, () => mkTarget(false)); return }
    if (mode === "reticles") { items = Array.from({ length: Math.max(4, Math.round(9 * o.density)) }, mkReticle); return }
    const n = BASE[mode] ? Math.max(10, Math.round(cv.width * cv.height / BASE[mode] * o.density)) : 0
    items = Array.from({ length: n }, mk)
  }
  function drawTargets(t, dt, sp, k, cols) {
    const W = cv.width, H = cv.height
    if (t > nextPop) {
      nextPop = t + 3500 + Math.random() * 3500
      const v = items.filter(i => !i.pop && t - i.born > 1500); if (v.length) { const h = pick(v); h.pop = t }
    }
    items.sort((a, b) => a.z - b.z)
    for (let i = 0; i < items.length; i++) {
      const s = items[i], age = Math.min(1, (t - s.born) / 900)
      if (s.pop) {
        const q = (t - s.pop) / 700
        if (q >= 1) { items[i] = mkTarget(true); continue }
        ctx.globalAlpha = (1 - q) * .55 * k; ctx.strokeStyle = cols[s.c]; ctx.lineWidth = 2
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * (1 + q * .9), 0, 6.283); ctx.stroke()
        continue
      }
      s.x += s.vx * sp; s.y += s.vy * sp + Math.sin(t / 2600 + s.p) * .05 * s.z * sp
      if (s.x < -s.r) s.x = W + s.r; if (s.x > W + s.r) s.x = -s.r; if (s.y < -s.r) s.y = H + s.r; if (s.y > H + s.r) s.y = -s.r
      const r = s.r * (.82 + .18 * age), c = cols[s.c], a = (.22 + s.z * .6) * k * age
      const g = ctx.createRadialGradient(s.x - r * .34, s.y - r * .38, r * .04, s.x, s.y, r)
      g.addColorStop(0, hexA("#ffffff", .85)); g.addColorStop(.18, hexA(c, 1)); g.addColorStop(.78, hexA(c, .55)); g.addColorStop(1, hexA(c, .05))
      ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 6.283); ctx.fill()
    }
  }
  function drawReticles(t, dt, sp, k, cols) {
    for (const s of items) {
      s.life += sp; s.y += s.vy * sp
      const q = s.life / s.max, a = Math.sin(Math.PI * Math.min(1, q)) * (.2 + s.z * .5) * k
      if (q >= 1 || s.y < -60) { Object.assign(s, mkReticle(), { life: 0 }); continue }
      ctx.globalAlpha = a; ctx.strokeStyle = cols[s.kind === 1 ? 1 : 0]; ctx.lineWidth = 1.5
      const r = s.r, g = r * .4
      ctx.beginPath()
      if (s.kind === 0) { ctx.moveTo(s.x - r, s.y); ctx.lineTo(s.x - g, s.y); ctx.moveTo(s.x + g, s.y); ctx.lineTo(s.x + r, s.y); ctx.moveTo(s.x, s.y - r); ctx.lineTo(s.x, s.y - g); ctx.moveTo(s.x, s.y + g); ctx.lineTo(s.x, s.y + r) }
      else if (s.kind === 1) { ctx.arc(s.x, s.y, r * .7, 0, 6.283); ctx.moveTo(s.x - r, s.y); ctx.lineTo(s.x + r, s.y); ctx.moveTo(s.x, s.y - r); ctx.lineTo(s.x, s.y + r) }
      else { const d = r * .8; for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.moveTo(s.x + sx * d, s.y + sy * d * .4); ctx.lineTo(s.x + sx * d, s.y + sy * d); ctx.lineTo(s.x + sx * d * .4, s.y + sy * d) } }
      ctx.stroke()
    }
  }
  function frame(t) {
    const dt = Math.min(3, (t - last) / 16.7 || 1); last = t
    const W = cv.width, H = cv.height, sp = o.speed * dt, k = o.intensity * 1.4
    ctx.clearRect(0, 0, W, H)
    const a1 = cssv("--accent") || "#ffcf4a", a2 = cssv("--accent-2") || a1, white = light() ? a1 : "#fff"
    if (mode === "targets") drawTargets(t, dt, sp, k, [a1, a2, light() ? "#5b6b85" : "#dfe7f5"])
    else if (mode === "reticles") drawReticles(t, dt, sp, k, [a1, a2])
    else for (const it of items) {
      const x = Math.round(it.x / 4) * 4, y = Math.round(it.y / 4) * 4, s = it.s
      if (mode === "blocks") {
        ctx.globalAlpha = it.a * k; ctx.fillStyle = a1; ctx.fillRect(x, y, s, s)
        ctx.globalAlpha = it.a * k * .7; ctx.fillStyle = "#fff"; ctx.fillRect(x, y, s, 2); ctx.fillRect(x, y, 2, s)
        ctx.globalAlpha = it.a * k * .8; ctx.fillStyle = "#000"; ctx.fillRect(x, y + s - 2, s, 2); ctx.fillRect(x + s - 2, y, 2, s)
        it.y -= it.v * sp; it.x += Math.sin(it.y / 120 + it.p) * .12 * sp
      } else if (mode === "stars") {
        ctx.globalAlpha = it.a * k * (.55 + .45 * Math.sin(t / 900 + it.p)); ctx.fillStyle = white; ctx.fillRect(x, y, s, s); it.y -= it.v * sp
      } else if (mode === "embers") {
        ctx.fillStyle = it.c ? a1 : a2; ctx.globalAlpha = it.a * k * (.6 + .4 * Math.sin(t / 200 + it.p)); ctx.fillRect(x, y, s, s)
        ctx.globalAlpha *= .22; ctx.fillRect(x - s, y - s, s * 3, s * 3)
        it.y -= it.v * sp; it.x += Math.sin(it.y / 60 + it.p) * .4 * sp
      } else if (mode === "snow") {
        ctx.globalAlpha = it.a * k; ctx.fillStyle = white; ctx.fillRect(x, y, s, s)
        it.y += it.v * sp; it.x += Math.sin(it.y / 80 + it.p) * .3 * sp
      } else if (mode === "rain") {
        ctx.globalAlpha = it.a * k; ctx.fillStyle = a1; ctx.fillRect(x, y, 2, it.l); it.y += it.v * sp
      }
      if (it.y < -40 || it.y > H + 40) { it.x = Math.random() * W; it.y = (mode === "snow" || mode === "rain") ? -30 : H + 20 }
    }
    if (mode === "pulse") {
      if (cells.length < 70 * o.density && Math.random() < .09 * o.density * dt) cells.push({ cx: Math.floor(Math.random() * W / 32), cy: Math.floor(Math.random() * H / 32), life: 0, max: 120 + Math.random() * 140, c: Math.random() < .3 })
      cells = cells.filter(c => (c.life += sp) < c.max)
      for (const c of cells) {
        const a = Math.sin(Math.PI * c.life / c.max) * .24 * k, x = c.cx * 32 + 2, y = c.cy * 32 + 2
        ctx.globalAlpha = a; ctx.fillStyle = c.c ? a2 : a1; ctx.fillRect(x, y, 28, 28)
        ctx.globalAlpha = a * .8; ctx.fillStyle = "#fff"; ctx.fillRect(x, y, 28, 2); ctx.fillRect(x, y, 2, 28)
        ctx.fillStyle = "#000"; ctx.fillRect(x, y + 26, 28, 2); ctx.fillRect(x + 26, y, 2, 28)
      }
    }
    ctx.globalAlpha = 1
    if (o.parallax) { px += (mx - px) * .06; py += (my - py) * .06; cv.style.transform = `translate3d(${(-px * 26).toFixed(1)}px,${(-py * 26).toFixed(1)}px,0) scale(1.05)` }
    else if (px || py) { px = py = 0; cv.style.transform = "" }
    raf = requestAnimationFrame(frame)
  }
  function set(m, motion, opts) {
    if (!cv) {
      cv = document.createElement("canvas"); cv.id = "bg-canvas"; ctx = cv.getContext("2d")
      document.body.prepend(cv)
      addEventListener("resize", () => mode !== "off" && size())
      addEventListener("mousemove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5 })
      document.addEventListener("visibilitychange", () => { cancelAnimationFrame(raf); if (!document.hidden && mode !== "off") frame(performance.now()) })
    }
    cancelAnimationFrame(raf)
    o = Object.assign(o, opts || {})
    mode = (reduce || motion === "off" || !CANVAS_MODES.includes(m)) ? "off" : m
    o.speed = (opts ? opts.speed : o.speed) * (motion === "calm" ? .5 : 1)
    cv.style.display = mode === "off" ? "none" : ""
    if (mode !== "off") { size(); frame(performance.now()) }
  }
  return { set }
})()

const Theme = (() => {
  const PRESETS = [
    { id: "hit",     name: "Hitmarker", accent: "#ffcf4a", accent2: "#58c7ff" },
    { id: "cyan",    name: "Cyan",      accent: "#5ad1ff", accent2: "#3ee6b8" },
    { id: "ocean",   name: "Ocean",     accent: "#4f8cff", accent2: "#2ee6c1" },
    { id: "violet",  name: "Violet",    accent: "#a78bfa", accent2: "#f472b6" },
    { id: "sakura",  name: "Sakura",    accent: "#ff8fb8", accent2: "#c9a7ff" },
    { id: "rose",    name: "Rose",      accent: "#fb7185", accent2: "#f472b6" },
    { id: "ember",   name: "Ember",     accent: "#ff7a45", accent2: "#ffc24b" },
    { id: "amber",   name: "Amber",     accent: "#fbbf24", accent2: "#fb923c" },
    { id: "lime",    name: "Lime",      accent: "#a3e635", accent2: "#22d3ee" },
    { id: "emerald", name: "Emerald",   accent: "#34d399", accent2: "#22d3ee" },
    { id: "mono",    name: "Mono",      accent: "#e5e9f0", accent2: "#9aa5b8" },
  ]
  // Quick glass looks: each sets several sliders at once.
  const GLASS = {
    clear:  { blur: 10, refract: 55, sat: 180, transparency: 12, edge: 85 },
    smoked: { blur: 24, refract: 30, sat: 140, transparency: 45, edge: 55 },
    milky:  { blur: 34, refract: 18, sat: 120, transparency: 70, edge: 40 },
    solid:  { blur: 0,  refract: 0,  sat: 100, transparency: 96, edge: 18 },
  }
  const KEY = "km-theme", TKEY = "km-themes"
  const DEFAULTS = { fv: 3, preset: "hit", custom: { accent: "#ffcf4a", accent2: "#58c7ff" }, mode: "dark",
    surface: "liquid", blur: 22, refract: 30, sat: 160, transparency: 30, edge: 60, radius: 16, glasstint: "off", shine: "off",
    pack: "scoreboard", headFont: "archivo-x", bodyFont: "hanken", monoFont: "martian", headWeight: 700,
    nav: "rail", bg: "targets", wp: "off", wpDim: 35, wpBlur: 0, motion: "normal", density: "comfy",
    intensity: 70, speed: 100, particles: 100, parallax: "off", width: "wide", scale: 100, actions: "always", tint: "on" }
  const HEX = /^#[0-9a-f]{6}$/i
  const chromium = /Chrome\/|Chromium\/|Edg\//.test(navigator.userAgent) && !/OPR\//.test(navigator.userAgent) || false

  const rgb = hex => hex.replace("#", "").match(/.{2}/g).map(h => parseInt(h, 16))
  const hex = c => "#" + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")
  const mix = (h, t, a) => { const x = rgb(h), y = rgb(t); return hex(x.map((v, i) => v + (y[i] - v) * a)) }
  const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }); return .2126 * r + .7152 * g + .0722 * b }
  const rgba = (h, a) => { const [r, g, b] = rgb(h); return `rgba(${r},${g},${b},${a})` }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, Number(v) || 0))

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}")
      if ((saved.fv || 0) < 3) {   // v3 is a full redesign: keep colours, mode and sizing, adopt the new look for everything else
        const keep = {}; for (const k of ["preset", "custom", "mode", "scale", "density", "width", "actions", "tint", "motion"]) if (k in saved) keep[k] = saved[k]
        if (keep.preset === "cyan" && !saved.custom) keep.preset = "hit"
        return Object.assign({}, DEFAULTS, keep)
      }
      return Object.assign({}, DEFAULTS, saved)
    } catch { return Object.assign({}, DEFAULTS) }
  }
  const save = st => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch {} }
  const resolveMode = st => st.mode === "auto" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : (st.mode === "light" ? "light" : "dark")

  function apply(st) {
    const root = document.documentElement, d = root.dataset, mode = resolveMode(st), isLight = mode === "light"
    // fonts
    const hf = Fonts.BY[st.headFont] ? st.headFont : DEFAULTS.headFont, bf = Fonts.BY[st.bodyFont] ? st.bodyFont : DEFAULTS.bodyFont, mf = Fonts.BY[st.monoFont] ? st.monoFont : DEFAULTS.monoFont
    ;[hf, bf, mf].forEach(Fonts.ensure)
    const s = root.style
    s.setProperty("--font-head", Fonts.stack(hf)); s.setProperty("--font-body", Fonts.stack(bf)); s.setProperty("--font-mono", Fonts.stack(mf))
    s.setProperty("--head-stretch", (Fonts.BY[hf].stretch || 100) + "%"); s.setProperty("--head-weight", clamp(st.headWeight, 400, 800))
    const pix = [hf, bf, mf].some(id => Fonts.BY[id].kind === "pixel")
    // surface (what the panels are made of)
    const surf = ["liquid", "frost", "matte", "pixel"].includes(st.surface) ? st.surface : "liquid"
    let blur = clamp(st.blur, 0, 48), refract = clamp(st.refract, 0, 100), sat = clamp(st.sat, 80, 260), alpha = clamp(st.transparency, 0, 100) / 100, edge = clamp(st.edge, 0, 100) / 100, radius = clamp(st.radius, 0, 32)
    if (surf === "frost") refract = 0
    if (surf === "matte") { blur = 0; refract = 0; sat = 100; alpha = Math.max(.9, alpha); edge = Math.min(edge, .25) }
    if (surf === "pixel") { blur = 0; refract = 0; sat = 100; alpha = Math.max(.9, alpha); radius = 0 }
    Object.assign(d, { mode, surface: surf, pixel: pix ? "1" : "0", motion: st.motion, density: st.density, bg: st.bg, width: st.width, actions: st.actions, tint: st.tint, nav: st.nav, shine: st.shine, wp: st.wp, glasstint: st.glasstint, chromium: chromium ? "1" : "0" })
    root.style.colorScheme = mode
    // colour
    const p = PRESETS.find(x => x.id === st.preset)
    let a1 = p ? p.accent : (HEX.test(st.custom.accent) ? st.custom.accent : "#ffcf4a"), a2 = p ? p.accent2 : (HEX.test(st.custom.accent2) ? st.custom.accent2 : a1)
    if (isLight) { for (const k of [0, 1]) { let c = k ? a2 : a1; c = lum(c) > .6 ? "#2a3446" : mix(c, "#000000", .3); k ? a2 = c : a1 = c } }
    else if (lum(a1) < .12) a1 = mix(a1, "#ffffff", .4)
    const on = lum(a1) > .42 ? "#0a0f18" : "#ffffff"
    s.setProperty("--accent", a1); s.setProperty("--accent-2", a2); s.setProperty("--on-accent", on)
    s.setProperty("--accent-dim", rgba(a1, isLight ? .14 : .16)); s.setProperty("--accent-glow", rgba(a1, .35))
    // glass: fill colour + blur recipe + edge light + corner radius
    let base = isLight ? "255,255,255" : "12,16,26"
    if (st.glasstint === "on") { const b = isLight ? mix("#ffffff", a1, .22) : mix("#0c101a", a1, .22); base = rgb(b).join(",") }
    const fillA = isLight ? .22 + alpha * .7 : .14 + alpha * .78
    s.setProperty("--glass-rgb", base); s.setProperty("--glass-a", fillA.toFixed(3))
    const bfBase = `blur(${blur}px) saturate(${sat}%)`
    s.setProperty("--bf", blur || sat !== 100 ? bfBase : "none")
    s.setProperty("--bf-lg", chromium && refract > 0 ? `url(#lg-warp) ${bfBase}` : (blur || sat !== 100 ? bfBase : "none"))
    const warp = document.getElementById("lg-warp-map"); if (warp) warp.setAttribute("scale", String(Math.round(refract * .9)))
    s.setProperty("--edge", edge.toFixed(3))
    s.setProperty("--r", radius + "px"); s.setProperty("--r-sm", Math.max(0, Math.round(radius * .6)) + "px"); s.setProperty("--r-lg", Math.round(radius * 1.35) + "px")
    s.setProperty("--wp-dim", (clamp(st.wpDim, 0, 90) / 100).toFixed(2)); s.setProperty("--wp-blur", clamp(st.wpBlur, 0, 30) + "px")
    s.setProperty("--bg-i", String(clamp(st.intensity, 0, 100) / 100))
    s.setProperty("--ui-scale", String((Number(st.scale) || 100) / 100))
    applyWallpaper(st)
    if (typeof Background !== "undefined") Background.set(st.bg, st.motion, { speed: (Number(st.speed) || 100) / 100, intensity: (Number(st.intensity) || 0) / 100, density: (Number(st.particles) || 100) / 100, parallax: st.parallax === "on" })
  }

  function applyWallpaper(st) {
    let el = document.getElementById("wallpaper")
    if (!el) { el = document.createElement("div"); el.id = "wallpaper"; document.body.prepend(el) }
    const src = Wallpaper.get()
    if (st.wp === "on" && src) { el.style.backgroundImage = `url("${src.replace(/"/g, "%22")}")`; el.hidden = false }
    else { el.style.backgroundImage = ""; el.hidden = true }
  }

  function emit() { document.dispatchEvent(new CustomEvent("theme-change")) }
  function init() { const s = load(); apply(s); return s }
  function set(partial) { const st = Object.assign(load(), partial); apply(st); save(st); emit(); return st }
  function reset() { localStorage.removeItem(KEY); const s = Object.assign({}, DEFAULTS); apply(s); emit(); return s }
  matchMedia("(prefers-color-scheme: light)").addEventListener?.("change", () => { if (load().mode === "auto") apply(load()) })

  // saved themes + share codes (wallpaper images stay local and are never part of a code)
  const listThemes = () => { try { return JSON.parse(localStorage.getItem(TKEY) || "[]") } catch { return [] } }
  const putThemes = l => { try { localStorage.setItem(TKEY, JSON.stringify(l)) } catch {} }
  function saveTheme(name) { name = name.trim().slice(0, 32); if (!name) return false; putThemes(listThemes().filter(t => t.name !== name).concat({ name, state: load() })); emit(); return true }
  function applyTheme(name) { const t = listThemes().find(x => x.name === name); return t ? set(Object.assign({}, t.state, { fv: 3 })) : null }
  function deleteTheme(name) { putThemes(listThemes().filter(t => t.name !== name)); emit() }
  const exportCode = () => "AIMTHEME:" + btoa(unescape(encodeURIComponent(JSON.stringify(load()))))
  function importCode(code) {
    const raw = JSON.parse(decodeURIComponent(escape(atob(code.trim().replace(/^AIMTHEME:/, ""))))), clean = {}
    for (const k of Object.keys(DEFAULTS)) if (k in raw && k !== "fv") clean[k] = raw[k]
    if (clean.custom) clean.custom = { accent: HEX.test(clean.custom.accent) ? clean.custom.accent : DEFAULTS.custom.accent, accent2: HEX.test(clean.custom.accent2) ? clean.custom.accent2 : DEFAULTS.custom.accent2 }
    return set(clean)
  }
  return { PRESETS, GLASS, DEFAULTS, chromium, load, apply, init, set, reset, listThemes, saveTheme, applyTheme, deleteTheme, exportCode, importCode }
})()

// Option buttons wire themselves (data-theme-opt="key:value").
function syncThemeOpts() {
  const st = Theme.load()
  document.querySelectorAll("[data-theme-opt]").forEach(b => { const [k, v] = b.dataset.themeOpt.split(":"); b.classList.toggle("active", String(st[k]) === v) })
}
document.addEventListener("click", e => { const b = e.target.closest("[data-theme-opt]"); if (b) { const [k, v] = b.dataset.themeOpt.split(":"); Theme.set({ [k]: v }); syncThemeOpts() } })
document.addEventListener("DOMContentLoaded", syncThemeOpts)
document.addEventListener("theme-change", syncThemeOpts)

// Glass highlight that follows the pointer (off unless Settings → Glass → Light follows cursor is on)
;(() => {
  let raf = 0, x = 0, y = 0
  addEventListener("pointermove", e => {
    if (document.documentElement.dataset.shine !== "on") return
    x = e.clientX; y = e.clientY
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; const s = document.documentElement.style; s.setProperty("--mx", x + "px"); s.setProperty("--my", y + "px") })
  }, { passive: true })
})()

Theme.init() // applied before app.js so there's no flash of un-themed content

// nav tabs collapse to icons on small screens, so give them tooltips
document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".nav-btn").forEach(b => { b.title = b.textContent.trim() }))
