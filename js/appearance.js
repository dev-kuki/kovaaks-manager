// Settings > Appearance: five tabs (Glass, Type, Color, Background, Layout), all wired the same way.
(() => {
  const root = document.getElementById("appearance-root"); if (!root) return
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]))
  const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button type="button" data-theme-opt="${key}:${v}">${l}</button>`).join("")}</div>`
  const range = (key, min, max, step, label, unit = "", hint = "") => `<div class="ap-range"><label for="ap-${key}">${label}${hint ? `<small>${hint}</small>` : ""}</label><input type="range" id="ap-${key}" data-range="${key}" min="${min}" max="${max}" step="${step}"><span class="ap-val" data-range-val="${key}" data-unit="${unit}"></span></div>`
  const row = (label, body, hint = "") => `<div class="ap-row"><div class="ap-label">${label}${hint ? `<small>${hint}</small>` : ""}</div><div class="ap-ctl">${body}</div></div>`
  const GROUPS = [["display", "Display"], ["sans", "Sans"], ["serif", "Serif"], ["mono", "Mono"], ["pixel", "Pixel"], ["system", "System"]]
  const fontSelect = (key, label, hint) => {
    const opts = GROUPS.map(([k, name]) => {
      const fs = Fonts.LIST.filter(f => (k === "system" ? f.kind === "system" || f.kind === "systemmono" : f.kind === k))
      return fs.length ? `<optgroup label="${name}">${fs.map(f => `<option value="${f.id}">${f.label}</option>`).join("")}</optgroup>` : ""
    }).join("")
    return row(label, `<div class="select-wrap"><select data-select="${key}" id="ap-${key}">${opts}</select></div>`, hint)
  }

  const TABS = [["glass", "Glass"], ["type", "Type"], ["color", "Color"], ["bg", "Background"], ["layout", "Layout"]]
  root.innerHTML = `
    <div class="theme-card-hdr"><h2>Appearance</h2><button class="btn-ghost btn-sm" id="btn-theme-reset">Reset to default</button></div>
    <div class="seg ap-tabs" role="tablist">${TABS.map(([k, l], i) => `<button type="button" role="tab" data-ap-tab="${k}"${i ? "" : ' class="active"'}>${l}</button>`).join("")}</div>

    <div class="ap-pane" data-ap-pane="glass">
      ${row("Surface", seg("surface", [["liquid", "Liquid glass"], ["frost", "Frosted"], ["matte", "Matte"], ["pixel", "Pixel"]]), "What panels are made of")}
      ${row("Quick looks", `<div class="seg">${Object.keys(Theme.GLASS).map(k => `<button type="button" data-glass-preset="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>`, "Sets the sliders below")}
      ${range("blur", 0, 48, 2, "Blur", "px")}
      ${range("refract", 0, 100, 5, "Refraction", "", Theme.chromium ? "Bends what is behind the glass" : "Only Chromium browsers draw this")}
      ${range("sat", 80, 260, 10, "Color boost", "%", "Saturation behind the glass")}
      ${range("transparency", 0, 100, 2, "Opacity", "", "Higher is more solid")}
      ${range("edge", 0, 100, 5, "Edge light", "", "The bright rim on panels")}
      ${range("radius", 0, 32, 2, "Corner radius", "px")}
      ${row("Tint with accent", seg("glasstint", [["off", "Off"], ["on", "On"]]), "Colors the glass itself")}
      ${row("Light follows cursor", seg("shine", [["off", "Off"], ["on", "On"]]), "A soft highlight tracks your mouse")}
    </div>

    <div class="ap-pane" data-ap-pane="type" hidden>
      <div class="ap-specimen" id="ap-specimen" aria-hidden="true">
        <div class="ap-spec-head">Gridshot Ultimate</div>
        <p class="ap-spec-body">Warm up for five minutes, then run the benchmark playlist.</p>
        <div class="ap-spec-mono">KovaaKs1A2B3C4D &nbsp; 34.2 cm/360 &nbsp; 1600 eDPI</div>
      </div>
      ${row("Font pack", `<div class="seg ap-packs">${Fonts.PACKS.map(p => `<button type="button" data-pack="${p.id}">${p.name}</button>`).join("")}</div>`, "Sets all three fonts")}
      ${fontSelect("headFont", "Headings", "Titles, timer and big numbers")}
      ${fontSelect("bodyFont", "Interface", "Buttons, lists and text")}
      ${fontSelect("monoFont", "Codes and numbers", "Share codes, sens and counts")}
      ${range("headWeight", 400, 800, 100, "Heading weight")}
    </div>

    <div class="ap-pane" data-ap-pane="color" hidden>
      ${row("Mode", seg("mode", [["dark", "Dark"], ["light", "Light"], ["auto", "Auto"]]), "Auto follows your system")}
      ${row("Accent", `<div class="theme-swatches" id="theme-swatches"></div>`)}
      ${row("Custom colors", `<div class="ap-colors"><label>Accent <input type="color" id="ap-c1"></label><label>Accent 2 <input type="color" id="ap-c2"></label></div>`, "Pick your own pair")}
      ${row("Saved themes", `<div class="ap-save"><input type="text" id="ap-tname" maxlength="32" placeholder="Name this theme"><button class="btn-ghost btn-sm" id="ap-tsave">Save</button></div><div class="ap-chips" id="ap-themes"></div>`)}
      ${row("Share", `<div class="ap-save"><input type="text" id="ap-tcode" placeholder="Paste a theme code" class="mono"><button class="btn-ghost btn-sm" id="ap-timport">Apply</button><button class="btn-ghost btn-sm" id="ap-tcopy">Copy mine</button></div>`, "Wallpaper images are not included")}
    </div>

    <div class="ap-pane" data-ap-pane="bg" hidden>
      ${row("Effect", seg("bg", [["targets", "Targets"], ["reticles", "Reticles"], ["blocks", "Blocks"], ["stars", "Stars"], ["embers", "Embers"], ["snow", "Snow"], ["rain", "Rain"], ["pulse", "Pulse"], ["aurora", "Aurora"], ["grid", "Grid"], ["off", "Off"]]), "Glass shows this through it")}
      ${range("intensity", 0, 100, 5, "Intensity")}
      ${range("speed", 25, 300, 25, "Speed", "%")}
      ${range("particles", 30, 200, 10, "Amount", "%")}
      ${row("Animations", seg("motion", [["normal", "Normal"], ["calm", "Calm"], ["off", "Off"]]))}
      ${row("Mouse parallax", seg("parallax", [["off", "Off"], ["on", "On"]]), "Background shifts with the cursor")}
      ${row("Wallpaper", `<div class="seg"><button type="button" data-theme-opt="wp:off">Off</button><button type="button" data-theme-opt="wp:on">On</button></div>
        <div class="ap-save" style="margin-top:10px"><input type="text" id="ap-wp-url" class="mono" placeholder="Image link (https://...)"><button class="btn-ghost btn-sm" id="ap-wp-use">Use link</button></div>
        <div class="ap-save"><label class="btn-ghost btn-sm ap-file">Upload image<input type="file" id="ap-wp-file" accept="image/*" hidden></label><button class="btn-ghost btn-sm" id="ap-wp-clear">Remove</button><span class="ap-note" id="ap-wp-note"></span></div>`, "Stays in this browser")}
      ${range("wpDim", 0, 90, 5, "Wallpaper dimming", "%")}
      ${range("wpBlur", 0, 30, 2, "Wallpaper blur", "px")}
    </div>

    <div class="ap-pane" data-ap-pane="layout" hidden>
      ${row("Navigation", seg("nav", [["rail", "Side rail"], ["top", "Top bar"]]), "Phones always use a bottom bar")}
      ${row("Density", seg("density", [["comfy", "Comfy"], ["compact", "Compact"]]))}
      ${row("Content width", seg("width", [["narrow", "Narrow"], ["wide", "Wide"], ["full", "Full"]]))}
      ${row("Row buttons", seg("actions", [["always", "Always"], ["hover", "On hover"]]), "Edit, delete, copy")}
      ${row("Folder tint", seg("tint", [["on", "On"], ["off", "Off"]]), "Colored folders and rows")}
      ${range("scale", 85, 125, 5, "UI scale", "%")}
    </div>`

  const $ = id => document.getElementById(id), toast = m => (typeof UI !== "undefined" && UI.toast) ? UI.toast(m) : console.log(m)
  function sync() {
    const st = Theme.load()
    $("theme-swatches").innerHTML = Theme.PRESETS.map(p => `<button type="button" class="theme-swatch${p.id === st.preset ? " active" : ""}" data-preset="${p.id}" title="${p.name}" aria-label="${p.name}" style="--sw-a:${p.accent};--sw-b:${p.accent2}"></button>`).join("") +
      `<button type="button" class="theme-swatch custom${st.preset === "custom" ? " active" : ""}" data-preset="custom" title="Custom" aria-label="Custom" style="--sw-a:${st.custom.accent};--sw-b:${st.custom.accent2}"></button>`
    $("ap-c1").value = st.custom.accent; $("ap-c2").value = st.custom.accent2
    root.querySelectorAll("[data-range]").forEach(r => { r.value = st[r.dataset.range]; const v = root.querySelector(`[data-range-val="${r.dataset.range}"]`); v.textContent = r.value + v.dataset.unit })
    root.querySelectorAll("[data-select]").forEach(s => { s.value = st[s.dataset.select] })
    root.querySelectorAll("[data-pack]").forEach(b => { const p = Fonts.PACKS.find(x => x.id === b.dataset.pack); b.classList.toggle("active", p.head === st.headFont && p.body === st.bodyFont && p.mono === st.monoFont) })
    $("ap-themes").innerHTML = Theme.listThemes().map(t => `<span class="ap-chip"><button type="button" data-apply="${esc(t.name)}">${esc(t.name)}</button><button type="button" class="x" data-del="${esc(t.name)}" title="Delete" aria-label="Delete ${esc(t.name)}">&times;</button></span>`).join("") || `<span class="ap-none">None saved yet</span>`
    $("ap-wp-note").textContent = Wallpaper.get() ? "Image set" : "No image yet"
    syncThemeOpts()
  }
  root.addEventListener("click", async e => {
    const t = e.target
    const tab = t.closest("[data-ap-tab]"); if (tab) {
      root.querySelectorAll("[data-ap-tab]").forEach(b => b.classList.toggle("active", b === tab))
      root.querySelectorAll("[data-ap-pane]").forEach(p => { p.hidden = p.dataset.apPane !== tab.dataset.apTab }); return
    }
    if (t.closest("#btn-theme-reset")) { Theme.reset(); toast("Appearance reset"); return }
    const gp = t.closest("[data-glass-preset]"); if (gp) return void Theme.set(Theme.GLASS[gp.dataset.glassPreset])
    const pk = t.closest("[data-pack]"); if (pk) { const p = Fonts.PACKS.find(x => x.id === pk.dataset.pack); return void Theme.set({ pack: p.id, headFont: p.head, bodyFont: p.body, monoFont: p.mono }) }
    const sw = t.closest("[data-preset]"); if (sw) return void Theme.set({ preset: sw.dataset.preset })
    const ap = t.closest("[data-apply]"); if (ap) return void Theme.applyTheme(ap.dataset.apply)
    const del = t.closest("[data-del]"); if (del) return void Theme.deleteTheme(del.dataset.del)
    if (t.closest("#ap-tsave")) { if (Theme.saveTheme($("ap-tname").value)) { $("ap-tname").value = ""; toast("Theme saved") } else toast("Give it a name first"); return }
    if (t.closest("#ap-tcopy")) { navigator.clipboard.writeText(Theme.exportCode()).then(() => toast("Theme code copied"), () => toast("Couldn't copy")); return }
    if (t.closest("#ap-timport")) { try { Theme.importCode($("ap-tcode").value); $("ap-tcode").value = ""; toast("Theme applied") } catch { toast("That isn't a valid theme code") } return }
    if (t.closest("#ap-wp-use")) { const u = $("ap-wp-url").value.trim(); if (!/^https?:\/\//i.test(u)) return void toast("Paste a link that starts with https://"); Wallpaper.put(u); $("ap-wp-url").value = ""; Theme.set({ wp: "on" }); toast("Wallpaper set"); return }
    if (t.closest("#ap-wp-clear")) { Wallpaper.put(""); Theme.set({ wp: "off" }); toast("Wallpaper removed"); return }
  })
  root.addEventListener("input", e => {
    const r = e.target.closest("[data-range]"); if (r) return void Theme.set({ [r.dataset.range]: Number(r.value) })
    if (e.target.id === "ap-c1" || e.target.id === "ap-c2") Theme.set({ preset: "custom", custom: { accent: $("ap-c1").value, accent2: $("ap-c2").value } })
  })
  root.addEventListener("change", async e => {
    const s = e.target.closest("[data-select]"); if (s) return void Theme.set({ [s.dataset.select]: s.value })
    if (e.target.id === "ap-wp-file" && e.target.files[0]) {
      try { await Wallpaper.fromFile(e.target.files[0]); Theme.set({ wp: "on" }); toast("Wallpaper set") } catch (err) { toast(err.message) }
      e.target.value = ""
    }
  })
  document.addEventListener("theme-change", sync)
  sync()
})()
