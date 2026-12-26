// HATickerSec — settings panel for Home Assistant (the HATickerSec PC app's Settings window, 2.8.10).
// Every change is saved automatically and applied live on every screen.
(() => {
const STYLE = `:host {
  --bg: #0b1020;
  --glass: rgba(255,255,255,.06);
  --glass-2: rgba(255,255,255,.10);
  --line: rgba(255,255,255,.12);
  --text: #eef2ff;
  --muted: rgba(226,232,255,.62);
  --accent: #5b8cff;
  --accent-2: #a46bff;
  --ok: #34d399;
  --bad: #ff6b6b;
  --r: 16px;
}

* { box-sizing: border-box; }
:host { display: block; position: relative; height: 100%; overflow: hidden; overflow: clip;
  background: radial-gradient(1200px 700px at 10% -10%, #1b2550 0%, transparent 60%), var(--bg);
  color: var(--text);
  font: 14px/1.45 "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif;
  overflow: hidden;
}

.blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .45; pointer-events: none; z-index: 0; }
.b1 { width: 520px; height: 520px; background: #3b5bff; top: -160px; right: -120px; }
.b2 { width: 420px; height: 420px; background: #9b4dff; bottom: -160px; left: 18%; opacity: .32; }
.b3 { width: 300px; height: 300px; background: #ff4d6d; top: 40%; right: 20%; opacity: .16; }

.glass {
  background: linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.035));
  border: 1px solid var(--line);
  border-radius: var(--r);
  backdrop-filter: blur(22px) saturate(140%);
  box-shadow: 0 10px 40px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.12);
}

.shell { position: relative; z-index: 1; display: flex; height: 100%; gap: 18px; padding: 18px; }

/* Sidebar */
.side { width: 240px; flex: 0 0 240px; display: flex; flex-direction: column; padding: 18px 12px; }
.brand { display: flex; gap: 12px; align-items: center; padding: 0 8px 18px; }
.brand img { width: 42px; height: 42px; border-radius: 10px; }
.brand-name { font-weight: 700; font-size: 16px; }
.brand-sub { color: var(--muted); font-size: 12px; }
nav { display: flex; flex-direction: column; gap: 4px; }
.nav {
  all: unset; display: flex; gap: 10px; align-items: center; cursor: pointer;
  padding: 10px 12px; border-radius: 10px; color: var(--muted); font-weight: 600;
}
.nav:hover { background: var(--glass); color: var(--text); }
.nav.active { background: linear-gradient(90deg, rgba(91,140,255,.28), rgba(164,107,255,.12)); color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); }
.side-foot { margin-top: auto; padding: 8px; }
.save-state { font-size: 12px; color: var(--ok); margin-bottom: 10px; }
.save-state.dirty { color: #fbbf24; }
.hint { font-size: 12px; color: var(--muted); }

/* Main */
main { flex: 1; overflow-y: auto; padding: 4px 8px 40px 2px; }
main::-webkit-scrollbar { width: 10px; }
main::-webkit-scrollbar-thumb { background: rgba(255,255,255,.12); border-radius: 10px; border: 3px solid transparent; background-clip: content-box; }
.tab { display: none; }
.tab.active { display: block; animation: fade .25s ease; }
@keyframes fade { from { opacity: 0; transform: translateY(6px); } }
header h1 { margin: 6px 0 4px; font-size: 26px; letter-spacing: -.01em; }
header p { margin: 0 0 18px; color: var(--muted); }
h2 { margin: 0; font-size: 15px; }
.card { padding: 18px; margin-bottom: 16px; }
.card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.muted { color: var(--muted); margin: 0 0 12px; }
.small { font-size: 12px; }
.pill { font-size: 12px; padding: 3px 10px; border-radius: 99px; background: var(--glass-2); color: var(--muted); }
.empty { color: var(--muted); padding: 10px 2px; }
.row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }

/* Inputs */
input, select {
  font: inherit; color: var(--text);
  background: rgba(0,0,0,.28); border: 1px solid var(--line); border-radius: 10px;
  padding: 8px 10px; outline: none; width: 100%;
}
input:focus, select:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(91,140,255,.25); }
select option { background: #151b33; }
input[type=color] { padding: 2px; height: 36px; width: 46px; cursor: pointer; }
.search { max-width: 280px; }

.btn {
  font: inherit; font-weight: 600; cursor: pointer; border-radius: 10px; padding: 8px 14px;
  border: 1px solid var(--line); color: var(--text); background: var(--glass-2);
}
.btn:hover { background: rgba(255,255,255,.16); }
.btn.primary { border: 0; background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; box-shadow: 0 6px 20px rgba(91,140,255,.35); }
.btn.primary:hover { filter: brightness(1.1); }
.btn.small { padding: 4px 10px; font-size: 12px; }
.icon-btn { all: unset; cursor: pointer; padding: 4px 7px; border-radius: 8px; color: var(--muted); }
.icon-btn:hover { background: var(--glass-2); color: #fff; }

.test-result { font-size: 13px; color: var(--muted); }
.test-result.ok { color: var(--ok); }
.test-result.bad { color: var(--bad); }

/* Enabled list */
.enabled-list { list-style: none; margin: 0; padding: 0 4px 0 0; display: flex; flex-direction: column; gap: 6px;
  max-height: 330px; overflow-y: auto; }   /* about 6 groups, then it scrolls */
.enabled-list li.grp { display: block; padding: 0; background: rgba(0,0,0,.18); border: 1px solid var(--line); border-radius: 12px; }
.grp-head { display: flex; align-items: center; gap: 10px; padding: 9px 12px; cursor: pointer; user-select: none; border-radius: 12px; }
.grp-head:hover { background: rgba(255,255,255,.05); }
.grp-caret { width: 12px; color: var(--muted); }
.grp-icon { font-size: 16px; }
.grp-name { font-weight: 600; }
.grp-count { color: var(--muted); font-size: 12px; }
.grp-bad { color: var(--bad); font-size: 12px; }
.grp-tools { margin-left: auto; display: flex; gap: 4px; }
.grp-items { list-style: none; margin: 0; padding: 0 10px 10px; display: flex; flex-direction: column; gap: 6px; }
.enabled-list .grp-items li {
  display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 12px;
  background: rgba(0,0,0,.22); border: 1px solid var(--line);
}
.enabled-list .grp-items li.dragging { opacity: .4; }
.enabled-list .grp-items li.over { border-color: var(--accent); }
.grip { cursor: grab; color: var(--muted); padding: 0 4px; font-size: 16px; }
.swatch { width: 30px !important; height: 30px; flex: 0 0 30px; border-radius: 8px; }
.enabled-list .lbl { flex: 1; max-width: 300px; }
.enabled-list .meta { flex: 1; color: var(--muted); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.status { width: 9px; height: 9px; border-radius: 50%; background: #64748b; flex: 0 0 9px; }
.status.ok { background: var(--ok); box-shadow: 0 0 8px var(--ok); }
.status.bad { background: var(--bad); box-shadow: 0 0 8px var(--bad); }

/* Catalog */
.region { margin-bottom: 16px; }
.region-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.region-head h3 { margin: 0 !important; }
.region-note { font-size: 11px; font-weight: 600; color: #22d3ee; border: 1px solid rgba(34,211,238,.45); border-radius: 999px; padding: 2px 9px; }
.region-count { font-size: 12px; color: var(--muted); margin-right: auto; }
.btn:disabled { opacity: .35; cursor: default; }
.region h3 { margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
.agency {
  position: relative; display: flex; align-items: center; gap: 10px; padding: 10px 12px;
  border-radius: 12px; background: rgba(0,0,0,.2); border: 1px solid var(--line); cursor: pointer;
  transition: border-color .15s, background .15s;
}
.agency:hover { background: rgba(255,255,255,.06); }
.agency.on { border-color: color-mix(in srgb, var(--c) 70%, transparent); background: color-mix(in srgb, var(--c) 12%, rgba(0,0,0,.2)); }
.agency .chip { width: 10px; height: 28px; border-radius: 4px; background: var(--c); box-shadow: 0 0 10px color-mix(in srgb, var(--c) 60%, transparent); }
.agency .nm { flex: 1; font-weight: 600; }
.agency .lang { font-size: 11px; padding: 1px 6px; border-radius: 6px; background: var(--glass-2); color: var(--muted); }
.agency .check { width: 22px; height: 22px; border-radius: 7px; border: 1px solid var(--line); display: grid; place-items: center; font-size: 13px; }
.agency.on .check { background: var(--c); border-color: transparent; color: #000; font-weight: 800; }

/* Custom form */
.custom-form { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; }
.custom-form label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--muted); min-width: 140px; }
.custom-form label.grow { flex: 1; min-width: 260px; }

/* Display / fields */
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px 26px; }
.field { display: flex; flex-direction: column; gap: 8px; }
.flabel { color: var(--muted); font-size: 13px; }
.flabel b { color: var(--text); margin-left: 4px; }
.seg { display: flex; background: rgba(0,0,0,.28); border: 1px solid var(--line); border-radius: 10px; padding: 3px; }
.seg button { all: unset; flex: 1; text-align: center; padding: 6px 8px; border-radius: 8px; cursor: pointer; color: var(--muted); font-weight: 600; }
.seg button.on { background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; }

input[type=range] { -webkit-appearance: none; appearance: none; height: 6px; padding: 0; border: 0; background: rgba(255,255,255,.12); border-radius: 6px; }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgba(91,140,255,.45); cursor: pointer; }

.toggles { display: flex; flex-direction: column; gap: 12px; }
.tgl { display: flex; align-items: center; gap: 12px; cursor: pointer; color: var(--muted); }
.tgl b { color: var(--text); font-weight: 600; }
.tgl input { display: none; }
.tgl i { position: relative; width: 40px; height: 22px; flex: 0 0 40px; border-radius: 99px; background: rgba(255,255,255,.15); transition: background .2s; }
.tgl i::after { content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .2s; }
.tgl input:checked + i { background: linear-gradient(135deg, var(--accent), var(--accent-2)); }
.tgl input:checked + i::after { transform: translateX(18px); }

.prov { display: none; }
.prov.show { display: flex; }

textarea {
  font: inherit; color: var(--text); width: 100%; resize: vertical;
  background: rgba(0,0,0,.28); border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px; outline: none;
}
textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(91,140,255,.25); }
input[type=time] { color-scheme: dark; }
.agency.test-ok   { box-shadow: inset 0 0 0 2px rgba(52,211,153,.7); }
.agency.test-bad  { box-shadow: inset 0 0 0 2px rgba(255,107,107,.8); }
.agency.testing   { opacity: .6; }

.demo-grid { display: flex; flex-direction: column; gap: 14px; }
.demo-grid .flabel { margin-bottom: 6px; }

.credit { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); font-size: 12px; color: var(--muted); line-height: 1.5; }
.credit b { color: var(--text); font-weight: 600; }

a.credit { display: block; text-decoration: none; cursor: pointer; border-radius: 0 0 8px 8px; transition: color .15s; }
a.credit:hover, a.credit:hover b { color: #fff; }
a.credit .yt { color: #ff4e45; font-weight: 600; }

/* Master on/off switch */
.master { display: flex; align-items: center; gap: 12px; margin: 0 4px 16px; padding: 12px 12px; border-radius: 14px; cursor: pointer;
  background: linear-gradient(135deg, rgba(34,197,94,.20), rgba(34,197,94,.06)); border: 1px solid rgba(34,197,94,.45); transition: all .2s; }
.master input { display: none; }
.master i { position: relative; width: 46px; height: 26px; flex: 0 0 46px; border-radius: 99px; background: rgba(255,255,255,.18); transition: background .2s; }
.master i::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .2s; box-shadow: 0 2px 6px rgba(0,0,0,.4); }
.master input:checked + i { background: linear-gradient(135deg, #22c55e, #16a34a); box-shadow: 0 0 14px rgba(34,197,94,.55); }
.master input:checked + i::after { transform: translateX(20px); }
.master b { display: block; font-size: 13.5px; }
.master small { display: block; font-size: 11px; color: var(--muted); }
.master.off { background: rgba(255,255,255,.04); border-color: var(--line); }
.master.off b { color: var(--muted); }

/* Settings that don't apply right now (e.g. Monitor when tickers are in a window). */
.dimmed { opacity: .38; pointer-events: none; filter: grayscale(.6); transition: opacity .2s; }


/* Dark, slim scrollbars to match the glass look */
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: rgba(0,0,0,.2); border-radius: 6px; }
::-webkit-scrollbar-thumb { background: rgba(140,170,255,.4); border-radius: 6px; border: 2px solid transparent; background-clip: padding-box; }
::-webkit-scrollbar-thumb:hover { background: rgba(170,195,255,.7); background-clip: padding-box; }

/* A source that can't be reached stands out in Your tickers */
.enabled-list .grp-items li.bad { border-color: rgba(239,68,68,.6); background: rgba(239,68,68,.08); }

/* Feedback button in the sidebar */
.feedback { display: flex; flex-direction: column; gap: 4px; margin: 10px 0 12px; }
.feedback .btn { width: 100%; justify-content: center; }
.fb-note { font-size: 11px; color: var(--muted); text-align: center; }
.fb-addr { user-select: text; color: #9ec0ff; }

/* ── Status page (test build) ── */
.status-hero { --c: #22c55e; display: flex; align-items: center; gap: 20px;
  background: linear-gradient(120deg, color-mix(in srgb, var(--c) 20%, transparent), rgba(255,255,255,.03) 60%); }
.status-hero[data-state="warn"] { --c: #f59e0b; } .status-hero[data-state="off"], .status-hero[data-state="hidden"], .status-hero[data-state="wait"] { --c: #64748b; }
.st-ring { width: 62px; height: 62px; border-radius: 50%; flex: none; display: grid; place-items: center;
  background: radial-gradient(circle, color-mix(in srgb, var(--c) 30%, transparent), transparent 70%); box-shadow: 0 0 34px color-mix(in srgb, var(--c) 45%, transparent); }
.st-ring i { width: 20px; height: 20px; border-radius: 50%; background: var(--c); box-shadow: 0 0 16px var(--c); animation: stpulse 2.6s ease-in-out infinite; }
@keyframes stpulse { 50% { transform: scale(.8); opacity: .75; } }
.st-text { flex: 1; min-width: 0; } .st-text h2 { font-size: 22px; margin: 0 0 4px; }
.st-kpis { display: flex; gap: 10px; flex-wrap: wrap; }
.kpi { min-width: 92px; padding: 9px 12px; border-radius: 12px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.08); text-align: center; }
.kpi b { display: block; font-size: 19px; } .kpi small { opacity: .7; font-size: 11.5px; } .kpi.warn b { color: #fbbf24; }
.row.wrap { flex-wrap: wrap; gap: 8px; }
.feed-filter { margin: 4px 0 10px; }
.feed-health { list-style: none; padding: 0; margin: 0; max-height: 320px; overflow-y: auto; }
.feed-health li { display: grid; grid-template-columns: 14px minmax(140px, 220px) 1fr; align-items: center; gap: 10px; padding: 7px 6px; border-bottom: 1px solid rgba(255,255,255,.06); }
.feed-health li.none { display: block; opacity: .75; }
.feed-health .hdot { width: 10px; height: 10px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px #22c55e; }
.feed-health li.bad .hdot { background: #ef4444; box-shadow: 0 0 8px #ef4444; } .feed-health li.backup .hdot { background: #f59e0b; box-shadow: 0 0 8px #f59e0b; }
.feed-health li.wait .hdot { background: #64748b; box-shadow: none; }
.feed-health b { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600; }
.feed-health .hmsg { opacity: .75; font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .feed-health li.bad .hmsg { color: #fca5a5; opacity: 1; }
/* ── Live preview ── */
.preview-card { padding-bottom: 14px; }
iframe.preview { width: 100%; height: 84px; border: 0; border-radius: 10px; background: rgba(0,0,0,.25); display: block; }

/* Local TV */
.lt-tools { margin-bottom: 12px; }
.lt-tools .search { flex: 1; max-width: none; }
.lt-warn { margin: 0 0 12px; padding: 8px 12px; border-radius: 10px; background: rgba(251,191,36,.12); border: 1px solid rgba(251,191,36,.35); color: #fcd34d; font-size: 13px; }
.lt-wrap { display: grid; grid-template-columns: 240px 1fr; gap: 14px; min-height: 360px; }
.lt-states, .lt-stations { list-style: none; margin: 0; padding: 0; overflow-y: auto; max-height: 420px; }
.lt-states { border-right: 1px solid var(--line); padding-right: 8px; }
.lt-states li { display: flex; align-items: center; gap: 10px; padding: 7px 8px; border-radius: 9px; cursor: pointer; }
.lt-states li:hover { background: var(--glass); }
.lt-states li.cur { background: linear-gradient(90deg, rgba(91,140,255,.25), rgba(164,107,255,.08)); }
.lt-states li .nm { flex: 1; }
.lt-states li small { color: var(--muted); }
.lt-box { width: 18px; height: 18px; flex: 0 0 18px; border-radius: 5px; border: 1px solid rgba(255,255,255,.3); display: grid; place-items: center; font-size: 12px; font-weight: 800; color: #04211d; cursor: pointer; }
.lt-box.on { background: #14b8a6; border-color: transparent; }
.lt-box.on::after { content: '✓'; }
.lt-box.some { background: rgba(20,184,166,.45); border-color: transparent; }
.lt-box.some::after { content: '–'; color: #fff; }
.lt-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.lt-head h3 { margin: 0; font-size: 15px; }
.lt-stations li { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 9px; cursor: pointer; }
.lt-stations li:hover { background: var(--glass); }
.lt-stations li .nm { flex: 1; min-width: 0; }
.lt-stations li .nm b { display: block; }
.lt-stations li .nm small { color: var(--muted); }
.lt-stations li .st-state { font-size: 11px; color: var(--muted); padding: 1px 6px; border: 1px solid var(--line); border-radius: 6px; }
.lt-dot { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,.25); flex: 0 0 9px; }
.lt-dot.ok { background: var(--ok); box-shadow: 0 0 6px var(--ok); }
.lt-dot.backup { background: #fbbf24; }
.lt-dot.bad { background: var(--bad); }
.lt-dot.testing { background: #60a5fa; animation: ltpulse 1s infinite; }
@keyframes ltpulse { 50% { opacity: .3; } }

.lt-chips { display: flex; gap: 4px; padding: 3px; border-radius: 10px; background: rgba(0,0,0,.2); border: 1px solid var(--line); }
.lt-chip { all: unset; cursor: pointer; padding: 5px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; color: var(--muted); }
.lt-chip.on { background: rgba(20,184,166,.25); color: #fff; }
.lt-chip[hidden] { display: none; }
.lt-picked { margin: -4px 0 12px; }
.lt-stations li.lt-mk { margin-top: 6px; background: rgba(255,255,255,.04); }
.lt-stations li.lt-mk .nm b { font-size: 13.5px; }
.lt-stations li.lt-st { padding-left: 30px; }
.lt-stations li.lt-sec { cursor: default; margin-top: 14px; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
.lt-stations li.lt-sec:hover { background: none; }

/* Industries & Watchlist */
.wl-add { margin: 10px 0; }
.wl-add .search { flex: 1; max-width: none; }
.wl-chips { display: flex; flex-wrap: wrap; gap: 6px; min-height: 30px; margin-bottom: 14px; }
.wl-chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 6px 4px 11px; border-radius: 999px; font-size: 12.5px; background: rgba(34,211,238,.13); border: 1px solid rgba(34,211,238,.4); }
.wl-chip button { all: unset; cursor: pointer; width: 18px; height: 18px; border-radius: 50%; display: grid; place-items: center; font-size: 12px; color: var(--muted); }
.wl-chip button:hover { background: rgba(255,255,255,.15); color: #fff; }
.wl-empty { color: var(--muted); font-size: 13px; padding: 4px 0; }
.wl-h { margin: 4px 0 8px; font-size: 13px; color: var(--muted); text-transform: uppercase; letter-spacing: .06em; }
.wl-packs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.wl-pack { all: unset; cursor: pointer; padding: 7px 12px; border-radius: 10px; font-size: 12.5px; font-weight: 600; border: 1px solid var(--line); background: var(--glass); }
.wl-pack:hover { border-color: rgba(34,211,238,.5); }
.wl-pack.on { background: rgba(34,211,238,.18); border-color: rgba(34,211,238,.55); }
.wl-pack small { color: var(--muted); font-weight: 500; margin-left: 4px; }
.ind-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 10px; }
.ind-card { display: flex; gap: 12px; align-items: flex-start; padding: 12px; border-radius: 12px; border: 1px solid var(--line); background: var(--glass); cursor: pointer; }
.ind-card:hover { border-color: rgba(255,255,255,.25); }
.ind-card.on { border-color: var(--ic); background: color-mix(in srgb, var(--ic) 14%, transparent); }
.ind-card .ic { font-size: 22px; line-height: 1; }
.ind-card .nm { flex: 1; }
.ind-card .nm b { display: block; margin-bottom: 2px; }
.ind-card .nm small { color: var(--muted); line-height: 1.35; display: block; }
.ind-card .res { font-size: 11.5px; margin-top: 5px; color: var(--muted); }
.ind-card .res.ok { color: var(--ok); }
.ind-card .res.bad { color: var(--bad); }

/* International */
.in-lang { font-size: 10.5px; font-weight: 700; letter-spacing: .04em; padding: 1px 6px; border-radius: 5px; border: 1px solid var(--line); color: var(--muted); }
#inRegionDesc { display: block; margin-top: 2px; }

/* Shared page controls */
.test-row { margin: 4px 0 10px; gap: 8px; }
.btn.armed { background: rgba(239,68,68,.25); border-color: rgba(239,68,68,.6); color: #fff; }
.undo-btn { all: unset; cursor: pointer; margin-left: 10px; padding: 2px 10px; border-radius: 7px; font-weight: 700; background: rgba(255,255,255,.14); }
.undo-btn:hover { background: rgba(255,255,255,.24); }

/* Updates: channel + previous versions */
.upd-chan { display: inline-flex; }
.upd-held { margin-top: 12px; padding: 9px 12px; border-radius: 10px; background: rgba(251,191,36,.12); border: 1px solid rgba(251,191,36,.35); color: #fcd34d; font-size: 13px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.upd-held[hidden] { display: none; }
.ver-list { list-style: none; margin: 10px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px; max-height: 360px; overflow-y: auto; }
.ver-list li { display: flex; align-items: center; gap: 12px; padding: 9px 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--glass); }
.ver-list li.cur { border-color: rgba(34,197,94,.5); background: rgba(34,197,94,.08); }
.ver-list .v { font-weight: 800; min-width: 92px; }
.ver-list .meta { flex: 1; min-width: 0; color: var(--muted); font-size: 12.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ver-tag { font-size: 10.5px; font-weight: 800; letter-spacing: .05em; padding: 2px 7px; border-radius: 5px; }
.ver-tag.beta { background: rgba(251,191,36,.18); color: #fcd34d; border: 1px solid rgba(251,191,36,.4); }
.ver-tag.cur { background: rgba(34,197,94,.18); color: #86efac; border: 1px solid rgba(34,197,94,.4); }
.upd-chan { max-width: max-content; }

.lt-pin { all: unset; cursor: pointer; width: 26px; height: 26px; border-radius: 7px; display: grid; place-items: center; font-size: 13px; opacity: .28; filter: grayscale(1); }
.lt-pin:hover { opacity: .8; filter: none; background: rgba(255,255,255,.08); }
.lt-pin.on { opacity: 1; filter: none; background: rgba(20,184,166,.22); }
.lt-own { margin-left: 8px; font-size: 10px; font-weight: 800; letter-spacing: .05em; padding: 1px 6px; border-radius: 5px; background: rgba(20,184,166,.2); color: #5eead4; border: 1px solid rgba(20,184,166,.45); vertical-align: 1px; }

/* Weather alerts */
.wa-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 6px; max-height: 430px; overflow-y: auto; }
.wa-st { display: flex; align-items: center; gap: 9px; padding: 7px 10px; border-radius: 9px; border: 1px solid var(--line); background: var(--glass); cursor: pointer; font-size: 13px; }
.wa-st:hover { border-color: rgba(255,255,255,.25); }
.wa-st.on { border-color: rgba(245,158,11,.55); background: rgba(245,158,11,.12); }
.wa-st .nm { flex: 1; }
.wa-st .lt-box.on { background: #f59e0b; }

.rel-notes { white-space: pre-wrap; font-size: 12.5px; line-height: 1.55; color: var(--text); max-height: 320px; overflow-y: auto; padding: 10px 12px; border-radius: 10px; background: rgba(0,0,0,.18); border: 1px solid var(--line); }
.ver-list li { flex-wrap: wrap; }
.ver-list .rel-notes { flex-basis: 100%; margin-top: 8px; max-height: 240px; }
.ver-notes-btn { all: unset; cursor: pointer; font-size: 12px; color: #93c5fd; }
.ver-notes-btn:hover { text-decoration: underline; }

/* Home Assistant panel */
:host { box-sizing: border-box; padding-top: var(--safe-area-inset-top, 0px); padding-bottom: var(--safe-area-inset-bottom, 0px); }
.topbar { display: none; align-items: center; gap: 6px; height: 48px; padding: 0 8px; position: relative; z-index: 2; color: var(--text); }
.topbar .t { font-weight: 700; font-size: 18px; }
:host([narrow]) .topbar { display: flex; }
:host([narrow]) .shell { flex-direction: column; height: calc(100% - 48px); padding: 8px; gap: 10px; overflow-y: auto; }
:host([narrow]) .side { width: auto; flex: 0 0 auto; }
:host([narrow]) .side nav { flex-direction: row; flex-wrap: wrap; }
:host([narrow]) .side-foot .hint, :host([narrow]) .credit, :host([narrow]) .feedback { display: none; }
:host([narrow]) main { overflow: visible; }
:host([narrow]) .grid2 { grid-template-columns: 1fr; }
:host([narrow]) .enabled-list .meta { display: none; }
:host([narrow]) .lt-wrap { flex-direction: column; }
:host([narrow]) .lt-states { max-height: 220px; width: auto; }
:host([narrow]) .status-hero { flex-wrap: wrap; }
:host([narrow]) .st-text { flex: 1 1 calc(100% - 90px); }
:host([narrow]) .st-kpis { flex: 1 1 100%; }
:host([narrow]) .kpi { flex: 1 1 40%; }
input[type=color] { min-width: 46px; }
`;
const BODY = `
  <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>

  <div class="shell">
    <aside class="side glass">
      <div class="brand">
        <img src="/hatickersec_static/icon.svg" alt="">
        <div>
          <div class="brand-name">HATickerSec</div>
          <div class="brand-sub">Home Assistant</div>
        </div>
      </div>
      <label class="master" id="masterWrap" title="Turn HATickerSec on or off (also the HATickerSec switch entity)">
        <input type="checkbox" id="master"><i></i>
        <span><b id="masterText">HATickerSec is ON</b><small id="masterSub">Tickers, headlines and alerts are running</small></span>
      </label>
      <nav>
        <button class="nav active" data-tab="status"><span>🟢</span>Status</button>
        <button class="nav" data-tab="agencies"><span>📰</span>News agencies</button>
        <button class="nav" data-tab="intl"><span>🗺️</span>International</button>
        <button class="nav" data-tab="localtv"><span>📺</span>Local TV</button>
        <button class="nav" data-tab="weather"><span>⚠️</span>Weather alerts</button>
        <button class="nav" data-tab="industries"><span>🏢</span>Industries &amp; Watchlist</button>
        <button class="nav" data-tab="headlines"><span>🗞️</span>Headlines</button>
        <button class="nav" data-tab="display"><span>🖥️</span>Display</button>
        <button class="nav" data-tab="alerts"><span>🔔</span>Alerts</button>
        <button class="nav" data-tab="updates"><span>🔄</span>Updates</button>
        <button class="nav" data-tab="translation"><span>🌐</span>Translation</button>
      </nav>
      <div class="side-foot">
        <div id="saveState" class="save-state">All changes saved</div>
        <div class="hint">Right-click any ticker to open these settings.<br>The tickers show on the <b>Breaking News</b> dashboard, or in any HATickerSec card.</div>
        <div class="feedback">
          <button class="btn ghost small" id="feedbackBtn" title="Opens the HATickerSec issues page on GitHub">💬 Feedback or a problem?</button>
          <div class="fb-note">Opens <span class="fb-addr">GitHub Issues</span></div>
        </div>
        <a class="credit" id="creditLink" href="https://www.youtube.com/@epomd" target="_blank" rel="noopener" title="EPOMD Training Labs, EZ Tools and More — YouTube">Created by <b>Jay Appell</b><br>11/2026 · <span class="yt">▶ YouTube</span></a>
      </div>
    </aside>

    <main>
      <!-- ── Agencies ─────────────────────────────────────────── -->
      <section class="tab active" id="tab-status">
        <header>
          <h1>Status</h1>
          <p>Everything HATickerSec is doing right now, at a glance.</p>
        </header>
        <div class="glass card status-hero" id="stHero">
          <div class="st-ring"><i></i></div>
          <div class="st-text"><h2 id="stTitle">Checking…</h2><p id="stSub" class="muted"></p></div>
          <div class="st-kpis" id="stKpis"></div>
        </div>
        <div class="glass card">
          <div class="card-head"><h2>Quick actions</h2></div>
          <div class="row wrap">
            <button class="btn ghost" id="qaRefresh">⟳ Refresh headlines</button>
            <button class="btn ghost" id="qaHide" hidden style="display:none">Hide docked tickers</button>
            <button class="btn ghost" id="qaDash">Open the Breaking News dashboard</button>
            <button class="btn ghost" id="qaRebuild" title="Draws the tickers again from scratch on every open screen">↻ Refresh the tickers</button>
          </div>
          <span id="qaResult" class="test-result"></span>
        </div>
        <div class="glass card">
          <div class="card-head"><h2>Your feeds</h2><span id="stFeedCount" class="pill"></span></div>
          <div class="feed-filter seg small" id="stFilter">
            <button data-v="all" class="on">All</button><button data-v="bad">Problems</button><button data-v="ok">Working</button>
          </div>
          <ul id="stFeeds" class="feed-health"></ul>
        </div>
        <div class="glass card">
          <div class="card-head"><h2>Version</h2><span id="stVersion" class="pill"></span></div>
          <div class="row"><span id="stUpd" class="muted"></span><button class="btn ghost small" id="stUpdGo">Go to Updates</button></div>
        </div>
      </section>

      <section class="tab" id="tab-agencies">
        <header>
          <h1>News agencies</h1>
          <p>Each agency you add gets its own scrolling bar. Your tickers are grouped — click a group to see its sources; use ▲▼ to change the order (the top group is the top bar).</p>
        </header>

        <div class="glass card">
          <div class="card-head">
            <h2>Your tickers</h2>
            <span id="enabledCount" class="pill"></span>
          </div>
          <ul id="enabledList" class="enabled-list"></ul>
          <div id="enabledEmpty" class="empty">No agencies yet — add some from the list below.</div>
        </div>

        <div class="glass card">
          <div class="card-head">
            <h2>Add agencies</h2>
            <span id="agSummary" class="pill"></span>
          </div>
          <div class="row lt-tools">
            <input id="search" class="search" type="search" placeholder="Search agencies or categories…">
            <button id="agClearAll" class="btn ghost small">Clear all</button>
          </div>
          <div class="row test-row">
            <button id="agTestSel" class="btn ghost small">Test selected</button>
            <button id="testAll" class="btn ghost small">Test all</button>
            <button id="agExport" class="btn ghost small" disabled>Save results…</button>
          </div>
          <div id="testAllResult" class="test-result" style="margin:0 0 12px"></div>
          <div id="catalog"></div>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>Add a custom feed</h2></div>
          <p class="muted">Paste any RSS or Atom feed address — most news sites have one (look for “RSS” at the bottom of their page).</p>
          <div class="custom-form">
            <label>Name<input id="cName" placeholder="My local paper"></label>
            <label class="grow">Feed address<input id="cUrl" placeholder="https://example.com/rss.xml"></label>
            <label>Language<select id="cLang" class="lang-select"></select></label>
            <label>Color<input id="cColor" type="color" value="#4fa3ff"></label>
          </div>
          <div class="row">
            <button id="cTest" class="btn ghost">Test feed</button>
            <button id="cAdd" class="btn primary">Add feed</button>
            <span id="cResult" class="test-result"></span>
          </div>
        </div>
      </section>

      <!-- ── Display ──────────────────────────────────────────── -->
      <section class="tab" id="tab-display">
        <header>
          <h1>Display</h1>
          <p>Changes show on the tickers right away — and in the preview below.</p>
        </header>
        <div class="glass card preview-card"><div class="card-head"><h2>Preview</h2><span class="pill">sample headlines</span></div><iframe class="preview" src="/hatickersec_static/preview.html?v=1.1.3" title="Ticker preview"></iframe></div>
        <div class="glass card grid2">
          <div class="field range"><div class="flabel">On phones and tablets, tickers may use up to <b id="maxHeightPctMobileV"></b></div><input id="maxHeightPctMobile" type="range" min="5" max="100" step="5"><div class="muted small">of the screen height, for HATickerSec cards on your other dashboards. HATickerSec tells phones and tablets (iPhone, iPad, Android, the Home Assistant app) from computers by itself. More tickers than fit scroll inside the card. The Breaking News dashboard always shows every ticker.</div></div>
          <div class="field range"><div class="flabel">On computers, tickers may use up to <b id="maxHeightPctV"></b></div><input id="maxHeightPct" type="range" min="10" max="100" step="5"><div class="muted small">of the screen height, for HATickerSec cards on your other dashboards. The Breaking News dashboard always shows every ticker, and a card's own “Maximum height” wins.</div></div>
          <div class="field range"><div class="flabel">Bar height <b id="barHeightV"></b></div><input id="barHeight" type="range" min="24" max="80" step="1"></div>
          <div class="field range"><div class="flabel">Text size <b id="fontSizeV"></b></div><input id="fontSize" type="range" min="11" max="40" step="1"></div>
          <div class="field range"><div class="flabel">Scroll speed <b id="speedV"></b></div><input id="speed" type="range" min="20" max="300" step="5"></div>
          <div class="field range"><div class="flabel">Background opacity <b id="opacityV"></b></div><input id="opacity" type="range" min="0.2" max="1" step="0.02"></div>
          <div class="field range"><div class="flabel">Space between bars <b id="gapV"></b></div><input id="gap" type="range" min="0" max="12" step="1"></div>
          <div class="field range"><div class="flabel">“NEW” tag for headlines younger than <b id="newMinutesV"></b></div><input id="newMinutes" type="range" min="0" max="180" step="5"></div>
        </div>
        <div class="glass card toggles">
          <label class="tgl"><input type="checkbox" id="onlyNew"><i></i><span><b>Show only NEW headlines</b> — just the ones younger than the “NEW” time above (also the “Show only NEW headlines” switch)</span></label>
          <label class="tgl"><input type="checkbox" id="showLabel"><i></i><span><b>Show agency name</b> on the left of each bar</span></label>
          <label class="tgl"><input type="checkbox" id="showTime"><i></i><span><b>Show age</b> of each headline (e.g. 12m)</span></label>
          <label class="tgl"><input type="checkbox" id="pauseOnHover"><i></i><span><b>Pause on hover</b> so a headline can be read and clicked</span></label>
          <label class="tgl" hidden style="display:none"><input type="checkbox" id="alwaysOnTop"><i></i><span><b>Keep docked tickers on top</b> of Home Assistant dialogs and menus — turn off to let them appear in front of the tickers</span></label>
          <label class="tgl" hidden style="display:none"><input type="checkbox" id="clickThrough"><i></i><span><b>Click-through</b> — the docked bars ignore the mouse, so you can click what's underneath</span></label>
        </div>
        <div class="glass card">
          <div class="card-head"><h2>This device</h2><span class="pill">Only this browser or tablet</span></div>
          <p class="muted">Alert pop-ups and chimes show on every screen with Home Assistant open. Switch them off for just this device — handy for a phone, or a wall tablet that should stay quiet at night.</p>
          <div class="toggles">
            <label class="tgl" hidden style="display:none"><input type="checkbox" id="devDock"><i></i><span><b>Show docked tickers</b> on this device</span></label>
            <label class="tgl"><input type="checkbox" id="devPopups"><i></i><span><b>Show alert pop-ups</b> on this device</span></label>
            <label class="tgl"><input type="checkbox" id="devSound"><i></i><span><b>Play chimes</b> on this device</span></label>
          </div>
          <p class="muted small" style="margin-top:12px">Browsers only play sound after the page has been tapped once. A wall tablet in kiosk mode plays chimes after its first touch.</p>
        </div>
      </section>

      <!-- ── Alerts ───────────────────────────────────────────── -->
      <section class="tab" id="tab-alerts">
        <header>
          <h1>Alerts</h1>
          <p>Make the headlines that matter to you stand out — and let you know even when the tickers are hidden.</p>
        </header>
        <div class="glass card preview-card"><div class="card-head"><h2>Preview</h2><span class="pill">breaking (red) and keyword (gold) glow</span></div><iframe class="preview" src="/hatickersec_static/preview.html?v=1.1.3" title="Alert preview"></iframe></div>

        <div class="glass card">
          <div class="card-head"><h2>Preview</h2><span class="pill">See what each part looks like</span></div>
          <div class="demo-grid">
            <div>
              <div class="flabel">On the ticker <span class="small">(sample slides into the tickers on your dashboards for a minute)</span></div>
              <div class="row">
                <button class="btn ghost demo" data-k="new">NEW headline</button>
                <button class="btn ghost demo" data-k="keyword">Keyword headline</button>
                <button class="btn ghost demo" data-k="breaking">Breaking headline</button>
                <button class="btn ghost demo" data-k="glow">Glow</button>
              </div>
            </div>
            <div>
              <div class="flabel">Pop-ups &amp; sound</div>
              <div class="row">
                <button class="btn ghost demo" data-k="popup-keyword">Keyword pop-up</button>
                <button class="btn ghost demo" data-k="popup-breaking">Breaking pop-up</button>
                <button class="btn ghost demo" data-k="ha">HA notification</button>
                <button class="btn ghost demo" data-k="chime">Chime</button>
                <button class="btn ghost demo" data-k="chime-breaking">Breaking chime</button>
              </div>
            </div>
            <div>
              <div class="flabel">All together</div>
              <div class="row">
                <button class="btn primary demo" data-k="everything">Simulate a breaking alert</button>
              </div>
            </div>
          </div>
          <div id="demoResult" class="test-result" style="margin-top:10px"></div>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>Keyword alerts</h2></div>
          <p class="muted">One word or phrase per line. Matches whole words, any capitalization. End a word with <b>*</b> to catch variations — <b>hurrican*</b> matches hurricane and hurricanes.</p>
          <textarea id="keywords" rows="5" placeholder="Steelers&#10;Oak Creek&#10;hurrican*&#10;recall&#10;ransomware"></textarea>
          <div class="toggles" style="margin-top:14px">
            <label class="tgl"><input type="checkbox" id="highlight"><i></i><span><b>Highlight</b> matching headlines and mark the keyword in gold</span></label>
            <label class="tgl"><input type="checkbox" id="notifyKeywords"><i></i><span><b>Pop-up alert</b> when a new keyword headline arrives — works even when the tickers are hidden</span></label>
          </div>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>Breaking news</h2></div>
          <div class="toggles">
            <label class="tgl"><input type="checkbox" id="breaking"><i></i><span><b>Detect breaking headlines</b> — shown in red with a BREAKING tag</span></label>
            <label class="tgl"><input type="checkbox" id="breakingFront"><i></i><span><b>Move them to the front</b> of their agency's bar</span></label>
            <label class="tgl"><input type="checkbox" id="notifyBreaking"><i></i><span><b>Pop-up alert</b> for breaking headlines</span></label>
          </div>
          <p class="muted" style="margin-top:14px">A headline is breaking when it starts with one of these (one per line):</p>
          <textarea id="breakingWords" rows="6"></textarea>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>How alerts pop up</h2></div>
          <div class="seg" id="notifyStyle" style="max-width:640px">
            <button data-v="popup">HATickerSec pop-up</button>
            <button data-v="ha">Home Assistant notification</button>
            <button data-v="both">Both</button>
          </div>
          <p class="muted small" style="margin-top:10px">The HATickerSec pop-up slides in at the bottom-right corner of every open Home Assistant screen. A Home Assistant notification lands in the notification list (the bell in the sidebar), and can also go to your phone or a notify service such as HouseCall.</p>
          <div class="field" style="margin:4px 0 12px;max-width:520px"><div class="flabel">Also send Home Assistant notifications to (optional)</div><input id="notifyService" placeholder="notify.mobile_app_my_phone"></div>
          <div class="row"><button id="testNotify" class="btn ghost">Test alert</button><span id="notifyResult" class="test-result"></span></div>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>Glow &amp; sound</h2></div>
          <div class="toggles">
            <label class="tgl"><input type="checkbox" id="chime"><i></i><span><b>Play a chime</b> when a new keyword or breaking headline arrives (breaking news gets a more urgent version)</span></label>
          </div>
          <div class="grid2" style="margin-top:16px">
            <div class="field range"><div class="flabel">Glow new alerts <b id="glowPassesV"></b></div><input id="glowPasses" type="range" min="0" max="10" step="1"><div class="muted small">How many times a brand-new alert headline pulses as it scrolls by</div></div>
            <div class="field"></div>
            <div class="field"><div class="flabel">Chime sound</div><select id="chimeSound">
              <option value="bell">Soft bell</option>
              <option value="glass">Glass ping</option>
              <option value="marimba">Marimba</option>
              <option value="sonar">Sonar blip</option>
              <option value="newsflash">News flash</option>
            </select></div>
            <div class="field range"><div class="flabel">Chime volume <b id="chimeVolumeV"></b></div><input id="chimeVolume" type="range" min="0.05" max="1" step="0.05"></div>
          </div>
          <div class="row" style="margin-top:12px"><button id="testChime" class="btn ghost">Play chime</button><button id="testChimeBreaking" class="btn ghost">Play breaking</button><span id="alertTestResult" class="test-result"></span></div>
          <div class="toggles" style="margin-top:16px">
            <label class="tgl"><input type="checkbox" id="quietHours"><i></i><span><b>Quiet hours</b> — no chime between these times (highlights and notifications still work)</span></label>
          </div>
          <div class="row" style="margin-top:10px">
            <label class="flabel">From <input id="quietFrom" type="time" style="width:130px"></label>
            <label class="flabel">to <input id="quietTo" type="time" style="width:130px"></label>
          </div>
        </div>
      </section>

      <!-- ── International ────────────────────────────────────── -->
      <section class="tab" id="tab-intl">
        <header>
          <h1>International</h1>
          <p>News from around the world, by region — every source here was tested before it was added. Everything starts off: tick a whole region or single sources. Each region gets a title strip and scrolls as one combined bar (click the strip to give each source its own bar). Headlines in other languages can be translated on the Translation page.</p>
        </header>

        <div class="glass card">
          <div class="card-head"><h2>🌐 World Breaking</h2></div>
          <div class="toggles">
            <label class="tgl"><input type="checkbox" id="wbOn"><i></i><span><b>World Breaking ticker</b> — one ticker of breaking incidents anywhere in the world (explosions, earthquakes, attacks, evacuations, major disasters) from <span id="wbSources"></span>, newest first</span></label>
          </div>
        </div>

        <div class="glass card">
          <div class="card-head">
            <h2>Choose sources</h2>
            <span id="inSummary" class="pill"></span>
          </div>
          <div class="row lt-tools">
            <input id="inSearch" class="search" type="search" placeholder="Search regions, countries, outlets or languages…">
            <button id="inClearAll" class="btn ghost small">Clear all</button>
          </div>
          <div class="lt-wrap">
            <ul id="inRegions" class="lt-states"></ul>
            <div class="lt-right">
              <div class="lt-head">
                <div><h3 id="inRegionName"></h3><small id="inRegionDesc" class="muted"></small></div>
                <div class="row">
                  <button id="inAll" class="btn ghost small">Select all</button>
                  <button id="inNone" class="btn ghost small">Clear</button>
                </div>
              </div>
              <ul id="inSources" class="lt-stations"></ul>
            </div>
          </div>
        </div>

        <div class="glass card">
          <div class="card-head">
            <h2>Test the feeds</h2>
            <div class="row">
              <button id="inTestSel" class="btn ghost small">Test selected</button>
              <button id="inTestAll" class="btn ghost small">Test all</button>
              <button id="inExport" class="btn ghost small" disabled>Save results…</button>
            </div>
          </div>
          <div id="inTestResult" class="test-result"></div>
          <p id="inListInfo" class="muted small" style="margin:10px 0 0"></p>
        </div>
      </section>

      <!-- ── Local TV ─────────────────────────────────────────── -->
      <section class="tab" id="tab-localtv">
        <header>
          <h1>Local TV</h1>
          <p>Headlines from local TV news stations across the U.S. Tick a whole state, a TV market (a city and the area it covers, even across state lines) or single stations. They scroll in one 📺 Local TV ticker, newest first — or one ticker per state (see Options). A whole state or market also picks up stations added to it later. Click 📌 on a station to give it a ticker of its own.</p>
        </header>

        <div class="glass card">
          <div class="card-head">
            <h2>Choose stations</h2>
            <span id="ltSummary" class="pill"></span>
          </div>
          <div class="row lt-tools">
            <div class="lt-chips"><button id="ltZone" class="lt-chip"></button><button id="ltAllStates" class="lt-chip">All states</button></div>
            <input id="ltSearch" class="search" type="search" placeholder="Search states, cities or stations…">
            <button id="ltClearAll" class="btn ghost small">Clear all</button>
          </div>
          <p id="ltPicked" class="muted small lt-picked"></p>
          <div id="ltWarn" class="lt-warn" hidden></div>
          <div class="lt-wrap">
            <ul id="ltStates" class="lt-states"></ul>
            <div class="lt-right">
              <div class="lt-head">
                <h3 id="ltStateName"></h3>
                <div class="row">
                  <button id="ltAll" class="btn ghost small"></button>
                  <button id="ltNone" class="btn ghost small">Clear</button>
                </div>
              </div>
              <ul id="ltStations" class="lt-stations"></ul>
            </div>
          </div>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>Options</h2></div>
          <div class="toggles">
            <label class="tgl"><input type="checkbox" id="ltBreaking"><i></i><span><b>Breaking only</b> — show only fires, crashes, severe weather and other incident headlines (the same filter as Breaking Across the U.S.)</span></label>
            <label class="tgl"><input type="checkbox" id="ltPerState"><i></i><span><b>One ticker per state</b> — when your stations come from more than one state, each state gets its own Local TV ticker (📺 Local TV · Massachusetts, 📺 Local TV · Florida…). Stations from a neighbouring market show under the state they're based in.</span></label>
          </div>
        </div>

        <div class="glass card">
          <div class="card-head">
            <h2>Test the feeds</h2>
            <div class="row">
              <button id="ltTestSel" class="btn ghost small">Test selected</button>
              <button id="ltTestAll" class="btn ghost small">Test all</button>
              <button id="ltExport" class="btn ghost small" disabled>Save results…</button>
            </div>
          </div>
          <p class="muted">Checks each station's own feed. Green = working, amber = its feed failed but Google News has its headlines, red = not working.</p>
          <div id="ltTestResult" class="test-result"></div>
          <p id="ltListInfo" class="muted small" style="margin:10px 0 0"></p>
        </div>
      </section>

      <!-- ── Weather alerts ───────────────────────────────────── -->
      <section class="tab" id="tab-weather">
        <header>
          <h1>Weather alerts</h1>
          <p>Official National Weather Service alerts — tornado, severe thunderstorm, flood, winter storm, heat and more — for the states you pick. They scroll together in one ⚠️ Weather Alerts ticker, newest first, each tagged with its state. Every state's feed was tested before it was added.</p>
        </header>

        <div class="glass card">
          <div class="card-head">
            <h2>Choose states</h2>
            <span id="waSummary" class="pill"></span>
          </div>
          <div class="row lt-tools">
            <input id="waSearch" class="search" type="search" placeholder="Search states and territories…">
            <button id="waClearAll" class="btn ghost small">Clear all</button>
          </div>
          <div class="row" style="margin-bottom:10px">
            <button id="waAll" class="btn ghost small">Select all</button>
            <button id="waNone" class="btn ghost small">Clear</button>
          </div>
          <div id="waGrid" class="wa-grid"></div>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>Options</h2></div>
          <div class="toggles">
            <label class="tgl"><input type="checkbox" id="waWarnings"><i></i><span><b>Warnings only</b> — show warnings and emergencies (danger now or imminent) and leave out watches, advisories and statements (recommended)</span></label>
          </div>
        </div>

        <div class="glass card">
          <div class="card-head">
            <h2>Test the feeds</h2>
            <div class="row">
              <button id="waTestSel" class="btn ghost small">Test selected</button>
              <button id="waTestAll" class="btn ghost small">Test all</button>
              <button id="waExport" class="btn ghost small" disabled>Save results…</button>
            </div>
          </div>
          <p class="muted">A state with no alerts in effect right now shows as working but quiet.</p>
          <div id="waTestResult" class="test-result"></div>
        </div>
      </section>

      <!-- ── Industries & Watchlist ───────────────────────────── -->
      <section class="tab" id="tab-industries">
        <header>
          <h1>Industries &amp; Watchlist</h1>
          <p>Follow cyber incidents — breaches, ransomware, hacks and outages — in the industries you care about, and get flagged the moment a company you watch shows up in any ticker.</p>
        </header>

        <div class="glass card">
          <div class="card-head">
            <h2>👁 Watchlist</h2>
            <span id="wlSummary" class="pill"></span>
          </div>
          <p class="muted">Companies and organizations to watch for in <b>every</b> ticker — your bank, your employer, your vendors. A matching headline gets a cyan highlight and a 👁 tag.</p>
          <div class="row wl-add">
            <input id="wlInput" class="search" type="text" placeholder="Add a company or organization — press Enter (or paste a list separated by commas)">
            <button id="wlAddBtn" class="btn small">Add</button>
            <button id="wlClear" class="btn ghost small">Clear all</button>
          </div>
          <div id="wlChips" class="wl-chips"></div>
          <h3 class="wl-h">Starter lists</h3>
          <div id="wlPacks" class="wl-packs"></div>
          <p class="muted small">Tip: a name typed with a capital letter only matches that way (“Delta Air Lines”, not “delta”). If a name is also an everyday word, add more of it (“Target Corp” instead of “Target”).</p>
          <div class="toggles">
            <label class="tgl"><input type="checkbox" id="wlSec"><i></i><span><b>Only security news</b> — flag a watched name only when the headline is about a breach, hack, ransomware, leak, outage or similar (recommended — “Microsoft earnings” won’t count)</span></label>
            <label class="tgl"><input type="checkbox" id="wlNotify"><i></i><span><b>Alert me</b> — show an alert pop-up (Alerts page style) when a new watched headline arrives</span></label>
          </div>
        </div>

        <div class="glass card">
          <div class="card-head">
            <h2>🏢 Industry tickers</h2>
            <span id="indSummary" class="pill"></span>
          </div>
          <p class="muted">Each industry you tick gets its own ticker of cyber incidents in that industry, newest first — from a news search plus the security news sites, sorted by industry.</p>
          <div id="indGrid" class="ind-grid"></div>
          <div class="row" style="margin-top:12px">
            <button id="indAll" class="btn ghost small">Select all</button>
            <button id="indNone" class="btn ghost small">Clear</button>
          </div>
          <div class="row test-row">
            <button id="indTest" class="btn ghost small">Test selected</button>
            <button id="indTestAll" class="btn ghost small">Test all</button>
            <button id="indExport" class="btn ghost small" disabled>Save results…</button>
          </div>
          <div id="indTestResult" class="test-result"></div>
          <p id="indListInfo" class="muted small" style="margin:10px 0 0"></p>
        </div>
      </section>

      <!-- ── Headlines ──────────────────────────────────────── -->
      <section class="tab" id="tab-headlines">
        <header>
          <h1>Headlines</h1>
          <p>How often headlines are fetched and how many are shown.</p>
        </header>
        <div class="glass card grid2">
          <div class="field range"><div class="flabel">Check for news every <b id="refreshMinutesV"></b></div><input id="refreshMinutes" type="range" min="1" max="60" step="1"></div>
          <div class="field range"><div class="flabel">Headlines per agency <b id="maxPerAgencyV"></b></div><input id="maxPerAgency" type="range" min="3" max="50" step="1"></div>
          <div class="field range"><div class="flabel">Skip headlines older than <b id="maxAgeHoursV"></b></div><input id="maxAgeHours" type="range" min="0" max="72" step="1"></div>
          <div class="field"><div class="flabel">&nbsp;</div><button id="refreshNow" class="btn ghost">Refresh now</button></div>
        </div>
        <p class="muted small" id="hlNote"></p>
      </section>

      <!-- ── Updates ──────────────────────────────────────────── -->
      <section class="tab" id="tab-updates">
        <header>
          <h1>Updates</h1>
          <p>Keep HATickerSec up to date.</p>
        </header>

        <div class="glass card">
          <div class="card-head"><h2>App updates</h2><span id="updVersion" class="pill"></span></div>
          <p class="muted">HATickerSec checks GitHub for a newer version by itself and offers to install it. After installing, restart Home Assistant.</p>
          <div class="toggles" style="margin-top:14px">
            <label class="tgl"><input type="checkbox" id="autoCheck"><i></i><span><b>Check for updates automatically</b> when the app starts and every few hours</span></label>
          </div>
          <div class="field" style="margin-top:14px">
            <div class="flabel">Update channel</div>
            <div class="lt-chips upd-chan"><button id="chStable" class="lt-chip">Stable</button><button id="chBeta" class="lt-chip">Beta</button></div>
            <div id="chHint" class="muted small" style="margin-top:6px"></div>
          </div>
          <div class="row" style="margin-top:14px">
            <button id="updCheck" class="btn ghost">Check for updates</button>
            <button id="updInstall" class="btn primary" style="display:none">Install update</button>
            <button id="updReturn" class="btn ghost" style="display:none"></button>
            <span id="updStatus" class="test-result"></span>
          </div>
          <div id="updHeld" class="upd-held" hidden></div>
        </div>

        <div class="glass card" id="wnCard" hidden>
          <div class="card-head"><h2 id="wnTitle">What's new</h2><button id="wnLink" class="btn ghost small" hidden>On GitHub</button></div>
          <div id="wnBody" class="rel-notes"></div>
        </div>

        <div class="glass card">
          <div class="card-head"><h2>Previous versions</h2><button id="verLoad" class="btn ghost small">Refresh list</button></div>
          <p class="muted">If an update causes a problem, go back to an earlier version — or try a beta. Your settings, tickers and lists are kept. Each release zip is checked against its published checksum when GitHub provides one. Restart Home Assistant afterwards.</p>
          <ul id="verList" class="ver-list"></ul>
          <div id="verResult" class="test-result"></div>
        </div>
      </section>

      <!-- ── Translation ──────────────────────────────────────── -->
      <section class="tab" id="tab-translation">
        <header>
          <h1>Translation</h1>
          <p>Headlines from agencies in other languages are translated before they scroll. Hover a translated headline to see the original.</p>
        </header>
        <div class="glass card toggles">
          <label class="tgl"><input type="checkbox" id="trEnabled"><i></i><span><b>Translate headlines</b> that aren't already in my language</span></label>
          <label class="tgl"><input type="checkbox" id="trHover"><i></i><span><b>Show the original</b> when hovering a translated headline</span></label>
        </div>
        <div class="glass card grid2">
          <div class="field"><div class="flabel">Translate into</div><select id="trTarget" class="lang-select no-auto"></select></div>
          <div class="field">
            <div class="flabel">Translation service</div>
            <select id="trProvider">
              <option value="google">Google Translate — free, no key</option>
              <option value="mymemory">MyMemory — free, no key (daily limit)</option>
              <option value="libre">LibreTranslate — your own or hosted server</option>
              <option value="deepl">DeepL — needs a free or paid API key</option>
            </select>
          </div>
          <div class="field prov prov-mymemory"><div class="flabel">Email (optional — raises the free limit to 50,000 characters a day)</div><input id="mymemoryEmail" placeholder="you@example.com"></div>
          <div class="field prov prov-libre"><div class="flabel">LibreTranslate server</div><input id="libreUrl" placeholder="https://libretranslate.com"></div>
          <div class="field prov prov-libre"><div class="flabel">API key (if the server needs one)</div><input id="libreKey" type="password"></div>
          <div class="field prov prov-deepl"><div class="flabel">DeepL API key</div><input id="deeplKey" type="password" placeholder="xxxxxxxx-xxxx-…:fx"></div>
        </div>
        <div class="row">
          <button id="trTest" class="btn ghost">Test translation</button>
          <span id="trResult" class="test-result"></span>
        </div>
        <p class="muted small">The Google option uses Google's free public web endpoint. It needs no account but isn't an official API and may slow down if used very heavily. Translations are cached, so each headline is only translated once.</p>
      </section>
    </main>
  </div>

  `;

async function initSettings(root, bridge) {
let VERSION = '';

const $ = s => root.querySelector(s);
const $$ = s => [...root.querySelectorAll(s)];

const LANGS = {
  auto: 'Detect automatically', en: 'English', es: 'Spanish', fr: 'French', de: 'German', it: 'Italian',
  pt: 'Portuguese', nl: 'Dutch', pl: 'Polish', sv: 'Swedish', ru: 'Russian', uk: 'Ukrainian',
  tr: 'Turkish', ar: 'Arabic', he: 'Hebrew', hi: 'Hindi', ja: 'Japanese', ko: 'Korean', zh: 'Chinese'
};

let S, PRESETS, STATUS = {}, LTV = null, IND = null, INTL = null;
const TESTED = {};   // id -> 'ok' | 'bad' | 'testing' (from Test all agencies)
let saveTimer;

// ── Helpers ─────────────────────────────────────────────────────
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'style') e.style.cssText = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null) e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k !== null && k !== undefined) e.append(k);
  return e;
}

function allAgencies() {
  return [...PRESETS, ...S.custom.map(c => ({ region: 'Custom', ...c }))];
}

// ── Shared page controls ────────────────────────────────────────
// Every source page has the same controls: a count, search, a two-step
// "Clear all" (with Undo), Select all / Clear per group, and Test selected /
// Test all / Save results…
function armedClear(btn, count, label, doClear, outEl) {
  if (!btn.classList.contains('armed')) {
    btn._orig = btn.textContent;
    btn.classList.add('armed');
    btn.textContent = `Turn off ${count} ${label}? Click again`;
    btn._t = setTimeout(() => { btn.classList.remove('armed'); btn.textContent = btn._orig; }, 4000);
    return;
  }
  clearTimeout(btn._t); btn.classList.remove('armed'); btn.textContent = btn._orig;
  const undo = doClear();
  outEl.className = 'test-result ok';
  outEl.replaceChildren(document.createTextNode(`Turned off ${count} ${label}.`),
    el('button', { class: 'undo-btn', onclick: () => { undo(); outEl.className = 'test-result ok'; outEl.textContent = 'Restored.'; } }, 'Undo'));
  setTimeout(() => { if (outEl.querySelector('.undo-btn')) outEl.textContent = ''; }, 12000);
}
async function saveResults(what, header, rows, outEl) {
  const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
  const r = await bridge.exportResults([header, ...rows].map(x => x.map(q).join(',')).join('\r\n'), what);
  if (r && r.ok) { outEl.className = 'test-result ok'; outEl.textContent = `Downloaded ${r.file}`; }
}
// A test call that fails outright still answers, so no dot is left on "testing".
const safeTest = url => bridge.testFeed(url).catch(e => ({ ok: false, error: String((e && e.message) || e) }));
const RESULT_LABEL = { ok: 'Working', backup: 'Backup (Google News)', bad: 'Not working', testing: 'Not finished' };

// Categories whose sources all scroll in a single bar.
const CONSOLIDATED = {
  'Power Related News': 'One ticker · consolidated feed',
  'Internet & Telecom News': 'One ticker · consolidated feed',
  'Service Outages': 'One ticker · consolidated feed',
  'Recalls & Safety': 'One ticker · consolidated feed',
  'Vendor Security Advisories': 'One ticker · consolidated feed',
  'Cyber Breaking News': 'One ticker · consolidated feed',
  'Breaking Across the U.S.': 'One ticker · consolidated feed'
};

function agency(id) {
  const a = allAgencies().find(x => x.id === id) || intlAgency(id) || (LTV && LTV.stations.find(x => x.id === id));
  return a ? { ...a, ...(S.overrides[id] || {}) } : null;
}

function save() {
  $('#saveState').textContent = 'Saving…';
  $('#saveState').classList.add('dirty');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    S = await bridge.saveSettings(S);
    pushPreview(); renderStatus();
    $('#saveState').textContent = 'All changes saved';
    $('#saveState').classList.remove('dirty');
  }, 350);
}

// ── Master on/off switch ────────────────────────────────────────
function showMaster(on) {
  $('#master').checked = on;
  $('#masterWrap').classList.toggle('off', !on);
  $('#masterText').textContent = on ? 'HATickerSec is ON' : 'HATickerSec is OFF';
  $('#masterSub').textContent = on ? 'Tickers, headlines and alerts are running' : 'No tickers, headlines or alerts until you turn it on';
}
$('#master').addEventListener('change', () => { S.active = $('#master').checked; showMaster(S.active); bridge.setActive(S.active); });

// ── Credit link ─────────────────────────────────────────────────

$('#feedbackBtn').addEventListener('click', () => bridge.sendFeedback());

// ── Live preview (Display + Alerts) ─────────────────────────────
function pushPreview() {
  if (!S) return;
  $$('iframe.preview').forEach(f => { try { f.contentWindow.postMessage({ display: S.display, alerts: S.alerts }, '*'); } catch {} });
}
window.addEventListener('message', e => {
  if (!e.data) return;
  if (e.data.previewReady) pushPreview();
  if (e.data.previewHeight) $$('iframe.preview').forEach(f => { if (f.contentWindow === e.source) f.style.height = `${Math.ceil(e.data.previewHeight) + 2}px`; });
});
['input', 'change'].forEach(t => root.addEventListener(t, () => setTimeout(pushPreview, 0)));

// ── Status page ─────────────────────────────────────────────────
let INFO = {}, UPD = {}, feedFilter = 'all';
const agoText = t => { if (!t) return 'not yet'; const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : `${Math.round(m / 60)} h ago`; };
function renderStatus() {
  if (!S || !$('#stFeeds')) return;
  const ids = [...S.enabled, ...localSelected().map(st => st.id)].filter(id => agency(id));
  const rows = ids.map(id => ({ id, a: agency(id), st: STATUS[id] }));
  const bad = rows.filter(r => r.st && !r.st.ok), ok = rows.filter(r => r.st && r.st.ok), waiting = rows.filter(r => !r.st);
  const headlines = ok.reduce((n, r) => n + (r.st.count || 0), 0);
  const last = Math.max(0, ...rows.map(r => (r.st && r.st.updated) || 0));
  const on = S.active !== false;
  const state = !on ? 'off' : INFO.hidden ? 'hidden' : bad.length ? 'warn' : waiting.length === rows.length ? 'wait' : 'ok';
  $('#stHero').dataset.state = state;
  $('#stTitle').textContent = {
    off: 'HATickerSec is turned off', hidden: 'Tickers are hidden', wait: 'Getting the first headlines…',
    warn: `${bad.length} feed${bad.length === 1 ? '' : 's'} need${bad.length === 1 ? 's' : ''} attention`, ok: 'Everything is working'
  }[state];
  $('#stSub').textContent = !on ? 'Turn it on with the switch on the left (or the HATickerSec switch entity).'
    : `${ok.length} of ${rows.length} feeds working · last refresh ${agoText(last)}`;
  const kpi = (v, l, cls = '') => `<div class="kpi ${cls}"><b>${v}</b><small>${l}</small></div>`;
  $('#stKpis').innerHTML = kpi(`${ok.length}/${rows.length}`, 'feeds working', bad.length ? 'warn' : '') + kpi(headlines, 'headlines') +
    kpi(agoText(last).replace(' ago', ''), 'last refresh') + kpi(`${(S.enabled || []).length}`, 'sources on');
  $('#qaHide').textContent = INFO.hidden ? 'Show docked tickers' : 'Hide docked tickers';
  $('#stFeedCount').textContent = `${rows.length} feeds`;
  const show = rows.filter(r => feedFilter === 'all' || (feedFilter === 'bad' ? (r.st && !r.st.ok) : (r.st && r.st.ok)))
    .sort((x, y) => (x.st && !x.st.ok ? 0 : 1) - (y.st && !y.st.ok ? 0 : 1));
  $('#stFeeds').replaceChildren(...(show.length ? show.map(r => {
    const cls = !r.st ? 'wait' : r.st.ok ? (r.st.backup ? 'backup' : 'ok') : 'bad';
    const msg = !r.st ? 'waiting for the first update' : r.st.ok ? `${r.st.count} headlines${r.st.backup ? ' · its own feed failed, using Google News backup' : ''} · ${agoText(r.st.updated)}` : r.st.error;
    return el('li', { class: cls }, el('span', { class: 'hdot' }), el('b', {}, r.a.label || r.a.name), el('span', { class: 'hmsg', title: msg }, msg));
  }) : [el('li', { class: 'none' }, feedFilter === 'bad' ? '✓ No problems — every feed is working.' : 'No feeds here.')]));
  $('#stVersion').textContent = `v${VERSION}`;
  $('#stUpd').textContent = UPD.status === 'available' ? `Version ${UPD.version} is available.` : UPD.status === 'error' ? `Last update check failed: ${UPD.error || ''}` : 'You have the newest version.';
  $('#hlNote').textContent = `Right now: ${headlines} headlines across ${ok.length} working feed${ok.length === 1 ? '' : 's'}.`;
}
async function refreshInfo() { try { INFO = await bridge.statusInfo(); } catch {} renderStatus(); }
function initStatus() {
  $$('#stFilter button').forEach(b => b.addEventListener('click', () => { feedFilter = b.dataset.v; $$('#stFilter button').forEach(x => x.classList.toggle('on', x === b)); renderStatus(); }));
  const res = t => { $('#qaResult').textContent = t; setTimeout(() => { $('#qaResult').textContent = ''; }, 5000); };
  $('#qaRefresh').addEventListener('click', () => { bridge.refresh(); res('Fetching fresh headlines…'); });
  $('#qaHide').addEventListener('click', async () => { await bridge.statusAction('toggleHidden'); refreshInfo(); });
  $('#qaDash').addEventListener('click', () => bridge.openDashboard());
  $('#qaRebuild').addEventListener('click', async () => { await bridge.statusAction('rebuild'); res('Tickers redrawn on every open screen.'); });
  $('#stUpdGo').addEventListener('click', () => $('.nav[data-tab="updates"]').click());
  bridge.getUpdateState().then(st => { UPD = st || {}; renderStatus(); });
  bridge.onUpdateState(st => { UPD = st || {}; renderStatus(); });
  refreshInfo();
  const infoTimer = setInterval(() => { if (!root.host.isConnected) clearInterval(infoTimer); else refreshInfo(); }, 15000);
}

// ── Tabs ────────────────────────────────────────────────────────
$$('.nav').forEach(b => b.addEventListener('click', () => {
  $$('.nav').forEach(n => n.classList.toggle('active', n === b));
  $$('.tab').forEach(t => t.classList.toggle('active', t.id === `tab-${b.dataset.tab}`));
}));

// ── Enabled list (drag to reorder) ──────────────────────────────
let dragId = null;

// "Your tickers" is grouped by region/category, each group folded to one line
// (click to open it). The groups keep the ticker order: the top group is the
// top of the tickers, and sources stay together with their group.
const GROUP_ICON = {
  'United States': '🇺🇸', 'United Kingdom': '🇬🇧', 'Canada & Oceania': '🍁', 'Europe': '🇪🇺',
  'Middle East, Asia & Africa': '🌍', 'Cybersecurity': '🛡️', 'Government Cyber Alerts': '🏛️',
  'Power Related News': '⚡', 'Internet & Telecom News': '📶', 'Service Outages': '⚠️', 'Vendor Security Advisories': '🧩', 'Threat Intelligence': '🔬', 'Data Breaches': '🔓',
  'Cyber Breaking News': '⚡', 'Breaking Across the U.S.': '🚨', 'Technology': '💻',
  'Science & Space': '🔭', 'Health': '🩺', 'Business & Markets': '📈', 'Sports': '🏈',
  'Weather & Disasters': '🌪️', 'Gaming': '🎮', 'Recalls & Safety': '🔔', 'From the developer': '📺', 'Custom': '➕'
};
const GROUP_LABEL = { 'United States': 'U.S. News' };
const openGroups = new Set();          // groups the user has opened this session
const groupOf = id => { const a = agency(id); return a ? (a.region || 'Custom') : 'Custom'; };

// Keep each group's sources next to each other in S.enabled (order of first appearance).
function groupedOrder(list) {
  const groups = [];
  for (const id of list) {
    const g = groupOf(id);
    let grp = groups.find(x => x.name === g);
    if (!grp) groups.push(grp = { name: g, ids: [] });
    grp.ids.push(id);
  }
  return groups;
}

function renderEnabled() {
  const list = $('#enabledList');
  list.replaceChildren();
  S.enabled = S.enabled.filter(id => agency(id));
  const groups = groupedOrder(S.enabled);
  const flat = groups.flatMap(g => g.ids);
  if (flat.join() !== S.enabled.join()) { S.enabled = flat; save(); }
  $('#enabledEmpty').style.display = S.enabled.length ? 'none' : 'block';
  $('#enabledCount').textContent = `${S.enabled.length} bar${S.enabled.length === 1 ? '' : 's'} · ${groups.length} group${groups.length === 1 ? '' : 's'}`;

  const commit = () => { S.enabled = groups.flatMap(g => g.ids); renderEnabled(); save(); };

  groups.forEach((g, gi) => {
    const open = openGroups.has(g.name);
    const badIds = g.ids.filter(id => STATUS[id] && !STATUS[id].ok);
    const bad = badIds.length;
    const badNames = badIds.map(id => (agency(id).label || agency(id).name));
    const badTip = badIds.map(id => `${agency(id).label || agency(id).name}: ${STATUS[id].error}`).join('\n');
    const head = el('div', { class: 'grp-head', title: open ? 'Click to fold' : 'Click to show these sources' },
      el('span', { class: 'grp-caret' }, open ? '▾' : '▸'),
      el('span', { class: 'grp-icon' }, GROUP_ICON[g.name] || (INTL && g.name.startsWith('World · ') && (INTL.regions.find(r => `World · ${r.name}` === g.name) || {}).icon) || '📰'),
      el('span', { class: 'grp-name' }, GROUP_LABEL[g.name] || g.name),
      el('span', { class: 'grp-count' }, `${g.ids.length} on`),
      bad ? el('span', { class: 'grp-bad', title: badTip }, bad <= 2 ? `can't reach ${badNames.join(', ')}` : `${bad} sources can't be reached`) : el('span'),
      el('span', { class: 'grp-tools' },
        el('button', { class: 'icon-btn', title: 'Move group up', onclick: e => { e.stopPropagation(); if (gi > 0) { [groups[gi - 1], groups[gi]] = [groups[gi], groups[gi - 1]]; commit(); } } }, '▲'),
        el('button', { class: 'icon-btn', title: 'Move group down', onclick: e => { e.stopPropagation(); if (gi < groups.length - 1) { [groups[gi + 1], groups[gi]] = [groups[gi], groups[gi + 1]]; commit(); } } }, '▼'))
    );
    head.addEventListener('click', () => { open ? openGroups.delete(g.name) : openGroups.add(g.name); renderEnabled(); });
    const li = el('li', { class: `grp${open ? ' open' : ''}` }, head);

    if (open) {
      const inner = el('ul', { class: 'grp-items' });
      g.ids.forEach((id, i) => {
        const a = agency(id);
        const st = STATUS[id];
        const stCls = st ? (st.ok ? 'ok' : 'bad') : '';
        const stTip = st ? (st.ok ? `${st.count} headlines` : `Error: ${st.error}`) : 'Waiting for first update';
        const color = el('input', { type: 'color', class: 'swatch', value: a.color, title: 'Bar color' });
        color.addEventListener('input', () => { setOverride(id, 'color', color.value); renderCatalog(); });
        const label = el('input', { class: 'lbl', value: a.label || a.name, title: 'Name shown on the bar' });
        label.addEventListener('change', () => setOverride(id, 'label', label.value.trim() || a.name));
        const swap = d => { const j = i + d; if (j < 0 || j >= g.ids.length) return; [g.ids[i], g.ids[j]] = [g.ids[j], g.ids[i]]; commit(); };
        const row = el('li', { draggable: 'true', 'data-id': id, class: stCls === 'bad' ? 'bad' : '', title: stCls === 'bad' ? stTip : '' },
          el('span', { class: 'grip', title: 'Drag to reorder within this group' }, '⋮⋮'),
          el('span', { class: `status ${stCls}`, title: stTip }),
          color, label,
          el('span', { class: 'meta', title: a.url }, `${LANGS[a.lang] || a.lang || ''} · ${a.url}`),
          el('button', { class: 'icon-btn', title: 'Move up', onclick: () => swap(-1) }, '▲'),
          el('button', { class: 'icon-btn', title: 'Move down', onclick: () => swap(1) }, '▼'),
          el('button', { class: 'icon-btn', title: 'Remove', onclick: () => toggle(id) }, '✕')
        );
        row.addEventListener('dragstart', () => { dragId = id; row.classList.add('dragging'); });
        row.addEventListener('dragend', () => { dragId = null; row.classList.remove('dragging'); });
        row.addEventListener('dragover', e => { e.preventDefault(); row.classList.add('over'); });
        row.addEventListener('dragleave', () => row.classList.remove('over'));
        row.addEventListener('drop', e => {
          e.preventDefault(); row.classList.remove('over');
          if (!dragId || dragId === id || !g.ids.includes(dragId)) return;
          const from = g.ids.indexOf(dragId);
          g.ids.splice(from, 1);
          g.ids.splice(g.ids.indexOf(id) + (from <= i ? 1 : 0), 0, dragId);
          commit();
        });
        inner.append(row);
      });
      li.append(inner);
    }
    list.append(li);
  });
}

function move(i, d) {
  const j = i + d;
  if (j < 0 || j >= S.enabled.length) return;
  [S.enabled[i], S.enabled[j]] = [S.enabled[j], S.enabled[i]];
  renderEnabled(); save();
}

function setOverride(id, key, value) {
  S.overrides[id] = { ...(S.overrides[id] || {}), [key]: value };
  save();
}

function toggle(id) {
  const i = S.enabled.indexOf(id);
  if (i >= 0) S.enabled.splice(i, 1);
  else {
    const g = groupOf(id);
    const last = S.enabled.map(groupOf).lastIndexOf(g);
    if (last >= 0) S.enabled.splice(last + 1, 0, id); else S.enabled.push(id);
  }
  renderEnabled(); renderCatalog(); save();
}

// ── Catalog ─────────────────────────────────────────────────────
function renderCatalog() {
  renderAgSummary();
  const q = $('#search').value.trim().toLowerCase();
  const groups = {};
  for (const a0 of allAgencies()) {
    const a = agency(a0.id);
    if (q && !`${a.name} ${a.region} ${LANGS[a.lang] || ''}`.toLowerCase().includes(q)) continue;
    (groups[a.region] = groups[a.region] || []).push(a);
  }
  const cat = $('#catalog');
  cat.replaceChildren();
  // One-ticker consolidated feeds are listed first.
  const ordered = Object.entries(groups).sort((x, y) => (CONSOLIDATED[y[0]] ? 1 : 0) - (CONSOLIDATED[x[0]] ? 1 : 0));
  for (const [region, list] of ordered) {
    const cards = el('div', { class: 'cards' });
    for (const a of list) {
      const on = S.enabled.includes(a.id);
      const kids = [
        el('span', { class: 'chip' }),
        el('span', { class: 'nm' }, a.name),
        el('span', { class: 'lang', title: LANGS[a.lang] || '' }, (a.lang || 'auto').toUpperCase()),
        el('span', { class: 'check' }, on ? '✓' : '+')
      ];
      if (a.region === 'Custom') {
        kids.splice(3, 0, el('button', {
          class: 'icon-btn', title: 'Delete custom feed',
          onclick: e => { e.stopPropagation(); deleteCustom(a.id); }
        }, '🗑'));
      }
      const t = TESTED[a.id];
      const tCls = t ? ` ${t.state === 'ok' || t.state === 'backup' ? 'test-ok' : t.state === 'bad' ? 'test-bad' : 'testing'}` : '';
      const tip = t && t.msg ? `${a.url}\n${t.msg}` : a.url;
      cards.append(el('div', {
        class: `agency${on ? ' on' : ''}${tCls}`, style: `--c:${a.color}`, title: tip, onclick: () => toggle(a.id)
      }, kids));
    }
    const ids = list.map(a => a.id);
    const onCount = ids.filter(id => S.enabled.includes(id)).length;
    const note = CONSOLIDATED[region];
    const head = el('div', { class: 'region-head' },
      el('h3', {}, region),
      note ? el('span', { class: 'region-note' }, note) : null,
      el('span', { class: 'region-count' }, `${onCount} of ${ids.length} on`),
      el('button', { class: 'btn ghost small', disabled: onCount === ids.length ? '' : null, onclick: () => selectGroup(ids, true) }, 'Select all'),
      el('button', { class: 'btn ghost small', disabled: onCount === 0 ? '' : null, onclick: () => selectGroup(ids, false) }, 'Clear'));
    cat.append(el('div', { class: 'region' }, head, cards));
  }
  if (!cat.children.length) cat.append(el('div', { class: 'empty' }, 'No agencies match your search.'));
}

// Turn a whole group on or off (keeps the order of what's already on).
function selectGroup(ids, on) {
  if (on) ids.forEach(id => { if (!S.enabled.includes(id)) S.enabled.push(id); });
  else S.enabled = S.enabled.filter(id => !ids.includes(id));
  renderEnabled(); renderCatalog(); save();
}

function deleteCustom(id) {
  S.custom = S.custom.filter(c => c.id !== id);
  S.enabled = S.enabled.filter(x => x !== id);
  delete S.overrides[id];
  renderEnabled(); renderCatalog(); save();
}

$('#search').addEventListener('input', renderCatalog);

// News agencies: count, Clear all, tests.
function renderAgSummary() {
  const ids = allAgencies().map(a => a.id), n = ids.filter(id => S.enabled.includes(id)).length;
  $('#agSummary').textContent = `${n} of ${ids.length} on`;
  $('#agClearAll').disabled = !n;
}
$('#agClearAll').addEventListener('click', () => {
  const ids = new Set(allAgencies().map(a => a.id)), n = S.enabled.filter(id => ids.has(id)).length;
  armedClear($('#agClearAll'), n, n === 1 ? 'agency' : 'agencies', () => {
    const prev = S.enabled.slice();
    S.enabled = S.enabled.filter(id => !ids.has(id));
    renderEnabled(); renderCatalog(); renderStatus(); save();
    return () => { S.enabled = prev; renderEnabled(); renderCatalog(); renderStatus(); save(); };
  }, $('#testAllResult'));
});

// Test agencies (6 at a time) and outline each card green or red.
async function agTest(list) {
  const out = $('#testAllResult');
  if (!list.length) { out.className = 'test-result bad'; out.textContent = 'Nothing to test — turn on some agencies first.'; return; }
  $('#testAll').disabled = $('#agTestSel').disabled = true;
  list.forEach(a => { TESTED[a.id] = { state: 'testing' }; });
  renderCatalog();
  let i = 0, ok = 0, bad = 0;
  async function worker() {
    while (i < list.length) {
      const a = list[i++];
      const r = await safeTest(a.url);
      TESTED[a.id] = r.ok && r.count ? { state: r.backup ? 'backup' : 'ok', msg: `✓ ${r.count} headlines${r.backup ? ' (its own feed failed — using Google News headlines from the site)' : ''}` } : { state: 'bad', msg: `✕ ${r.error || 'no headlines'}` };
      r.ok && r.count ? ok++ : bad++;
      out.className = 'test-result';
      out.textContent = `Testing… ${ok + bad} of ${list.length}`;
      renderCatalog();
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  out.className = `test-result ${bad ? 'bad' : 'ok'}`;
  out.textContent = `${ok} working, ${bad} not responding. Green outline = working, red = not working (hover a card for the reason).`;
  $('#testAll').disabled = $('#agTestSel').disabled = false;
  $('#agExport').disabled = false;
}
$('#testAll').addEventListener('click', () => agTest(allAgencies()));
$('#agTestSel').addEventListener('click', () => agTest(allAgencies().filter(a => S.enabled.includes(a.id))));
$('#agExport').addEventListener('click', () => saveResults('News agencies', ['Group', 'Agency', 'Feed', 'Result', 'Details'],
  allAgencies().filter(a => TESTED[a.id]).map(a => [a.region, a.name, a.url, RESULT_LABEL[TESTED[a.id].state], TESTED[a.id].msg || '']), $('#testAllResult')));

// ── International ───────────────────────────────────────────────
// Sources are ordinary agencies (ids in S.enabled), grouped by world region.
const IN_TEST = {};
let inCur = null;
const LANG_NAME = { en: 'English', fr: 'French', de: 'German', es: 'Spanish', pt: 'Portuguese', it: 'Italian', nl: 'Dutch', sv: 'Swedish', no: 'Norwegian', da: 'Danish', fi: 'Finnish', pl: 'Polish', cs: 'Czech', uk: 'Ukrainian', ar: 'Arabic', tr: 'Turkish', ja: 'Japanese', ko: 'Korean', zh: 'Chinese', id: 'Indonesian', th: 'Thai', vi: 'Vietnamese' };
function intlAgency(id) {
  if (!INTL) return null;
  const x = INTL.sources.find(s => s.id === id); if (!x) return null;
  const r = INTL.regions.find(g => g.id === x.region) || {};
  return { id: x.id, name: x.name, region: `World · ${r.name}`, lang: x.lang || 'en', color: x.color || r.color, url: x.url };
}
const inOf = rid => INTL.sources.filter(x => x.region === rid);
const inOn = id => S.enabled.includes(id);
function inSet(list, on) {
  const ids = list.map(x => x.id);
  if (on) ids.forEach(id => { if (!S.enabled.includes(id)) S.enabled.push(id); });
  else S.enabled = S.enabled.filter(id => !ids.includes(id));
  renderIntl(); renderEnabled(); renderStatus(); save();
}
function inMatches(x, q) { const r = INTL.regions.find(g => g.id === x.region) || {}; return !q || `${x.name} ${r.name} ${r.desc} ${LANG_NAME[x.lang] || ''} ${x.lang}`.toLowerCase().includes(q); }
function renderIntl() {
  if (!INTL) return;
  const q = $('#inSearch').value.trim().toLowerCase();
  const regs = INTL.regions.filter(r => !q || `${r.name} ${r.desc}`.toLowerCase().includes(q) || inOf(r.id).some(x => inMatches(x, q)));
  if (!inCur || !regs.some(r => r.id === inCur)) inCur = (regs.find(r => inOf(r.id).some(x => inOn(x.id))) || regs[0] || {}).id || null;
  $('#inRegions').replaceChildren(...regs.map(r => {
    const list = inOf(r.id), n = list.filter(x => inOn(x.id)).length;
    const mark = !n ? '' : n === list.length ? 'on' : 'some';
    return el('li', { class: r.id === inCur ? 'cur' : '', onclick: () => { inCur = r.id; renderIntl(); } },
      el('span', { class: `lt-box ${mark}`, title: `Every source in ${r.name}`, onclick: e => { e.stopPropagation(); inSet(list, mark !== 'on'); } }),
      el('span', { class: 'nm' }, `${r.icon} ${r.name}`), el('small', {}, n ? `${n}/${list.length}` : String(list.length)));
  }));
  const reg = INTL.regions.find(r => r.id === inCur);
  const all = reg ? inOf(reg.id) : [];
  const list = all.filter(x => inMatches(x, q) || (reg && `${reg.name} ${reg.desc}`.toLowerCase().includes(q)));
  $('#inRegionName').textContent = reg ? `${reg.icon} ${reg.name} · ${all.length} sources` : 'No match';
  $('#inRegionDesc').textContent = reg ? reg.desc : '';
  $('#inAll').disabled = !reg || all.every(x => inOn(x.id));
  $('#inNone').disabled = !reg || !all.some(x => inOn(x.id));
  $('#inSources').replaceChildren(...list.map(x => {
    const s = STATUS[x.id], t = IN_TEST[x.id] || (s && inOn(x.id) ? { state: s.ok ? (s.backup ? 'backup' : 'ok') : 'bad', msg: s.ok ? `${s.count} headlines` : s.error } : null);
    return el('li', { class: 'lt-st', style: 'padding-left:10px', onclick: () => inSet([x], !inOn(x.id)), title: x.url },
      el('span', { class: `lt-box ${inOn(x.id) ? 'on' : ''}` }),
      el('span', { class: 'nm' }, el('b', {}, x.name)),
      el('span', { class: 'in-lang', title: LANG_NAME[x.lang] || x.lang }, (x.lang || 'en').toUpperCase()),
      el('span', { class: `lt-dot ${t ? t.state : 'ok'}`, title: t ? t.msg : 'Tested when the list was made' }));
  }));
  const n = INTL.sources.filter(x => inOn(x.id)).length, nr = INTL.regions.filter(r => inOf(r.id).some(x => inOn(x.id))).length;
  $('#inSummary').textContent = n ? `${n} source${n === 1 ? '' : 's'} · ${nr} region${nr === 1 ? '' : 's'}` : 'None selected';
  $('#inClearAll').disabled = !n;
  $('#wbOn').checked = !!(S.intl && S.intl.worldBreaking);
  $('#wbSources').textContent = INTL.worldBreaking.map(x => x.name).join(', ');
  $('#inListInfo').textContent = `International list #${INTL.rev} · ${INTL.sources.length} sources in ${INTL.regions.length} regions · updated automatically with HATickerSec's update check`;
}
async function inTest(list) {
  const out = $('#inTestResult');
  if (!list.length) { out.className = 'test-result bad'; out.textContent = 'Nothing to test — tick some sources first.'; return; }
  $('#inTestSel').disabled = $('#inTestAll').disabled = true;
  list.forEach(x => { IN_TEST[x.id] = { state: 'testing', msg: 'Testing…' }; });
  renderIntl();
  let i = 0, ok = 0, bad = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (i < list.length) {
      const x = list[i++], r = await safeTest(x.url);
      if (r.ok && r.count) { ok++; IN_TEST[x.id] = { state: r.backup ? 'backup' : 'ok', msg: `✓ ${r.count} headlines${r.backup ? ' (backup)' : ''}` }; }
      else { bad++; IN_TEST[x.id] = { state: 'bad', msg: `✕ ${r.error || 'no headlines'}` }; }
      out.className = 'test-result'; out.textContent = `Testing… ${ok + bad} of ${list.length}`;
      renderIntl();
    }
  }));
  out.className = `test-result ${bad ? 'bad' : 'ok'}`;
  out.textContent = `${ok} working, ${bad} not working (hover a dot for the reason).`;
  $('#inTestSel').disabled = $('#inTestAll').disabled = false;
  $('#inExport').disabled = false;
}
function initIntl() {
  S.intl = { worldBreaking: false, ...(S.intl || {}) };
  $('#inSearch').addEventListener('input', renderIntl);
  $('#inAll').addEventListener('click', () => inCur && inSet(inOf(inCur), true));
  $('#inNone').addEventListener('click', () => inCur && inSet(inOf(inCur), false));
  $('#inClearAll').addEventListener('click', () => {
    const on = INTL.sources.filter(x => inOn(x.id));
    armedClear($('#inClearAll'), on.length, on.length === 1 ? 'source' : 'sources', () => { inSet(on, false); return () => inSet(on, true); }, $('#inTestResult'));
  });
  $('#wbOn').addEventListener('change', () => { S.intl.worldBreaking = $('#wbOn').checked; save(); });
  $('#inTestSel').addEventListener('click', () => inTest(INTL.sources.filter(x => inOn(x.id))));
  $('#inTestAll').addEventListener('click', () => inTest(INTL.sources));
  $('#inExport').addEventListener('click', () => {
    const reg = id => (INTL.regions.find(r => r.id === id) || {}).name || id;
    saveResults('International', ['Region', 'Source', 'Language', 'Feed', 'Result', 'Details'],
      INTL.sources.filter(x => IN_TEST[x.id]).map(x => [reg(x.region), x.name, x.lang, x.url, RESULT_LABEL[IN_TEST[x.id].state], IN_TEST[x.id].msg]), $('#inTestResult'));
  });
  bridge.onIntlList(d => { INTL = d; renderIntl(); renderEnabled(); renderStatus(); });
  renderIntl();
}

// ── Local TV ────────────────────────────────────────────────────
// Saved compactly as whole states, whole TV markets and single stations
// (S.localTv.states / markets / stations): a whole state or market also
// picks up stations added to it later.
const LT_TEST = {};        // station id -> { state: ok|backup|bad|testing, msg }
let ltCur = null, ltView = null;
const TZ_ZONE = (() => {
  const z = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  if (/New_York|Detroit|Indiana|Kentucky|Toronto|Montreal/.test(z)) return 'Eastern';
  if (/Chicago|Winnipeg|Menominee|North_Dakota/.test(z)) return 'Central';
  if (/Denver|Phoenix|Boise|Edmonton/.test(z)) return 'Mountain';
  if (/Los_Angeles|Vancouver/.test(z)) return 'Pacific';
  if (/Anchorage|Juneau|Sitka|Nome/.test(z)) return 'Alaska';
  if (/Honolulu/.test(z)) return 'Hawaii';
  if (/Puerto_Rico/.test(z)) return 'Atlantic';
  return null;
})();
const ltBased = code => LTV.stations.filter(st => st.st === code);
const ltMk = id => LTV.markets.find(m => m.id === id);
const ltMkStations = id => LTV.stations.filter(st => st.mk === id);
const ltHomeMarkets = code => LTV.markets.filter(m => m.st === code);
const ltCovering = code => LTV.markets.filter(m => (m.also || []).includes(code));
// Everything a state's box stands for: its own stations, or (no stations of its
// own, e.g. New Jersey) the neighbouring markets that cover it.
const ltStatePack = code => { const b = ltBased(code); return b.length ? b : ltCovering(code).flatMap(m => ltMkStations(m.id)); };
function ltSet() {
  const lt = S.localTv || {}, states = new Set(lt.states || []), mk = new Set(lt.markets || []), ids = new Set(lt.stations || []);
  return new Set(LTV.stations.filter(st => states.has(st.st) || mk.has(st.mk) || ids.has(st.id)).map(st => st.id));
}
const localSelected = () => { if (!LTV || !S.localTv) return []; const on = ltSet(); return LTV.stations.filter(st => on.has(st.id)); };
// Store the picks compactly: whole states (only ones the user ticked as a state
// this session or before), then whole markets, then single stations.
const ltStateIntent = new Set();
function ltSave(set) {
  const states = Object.keys(LTV.states).filter(c => { const b = ltBased(c); return ltStateIntent.has(c) && b.length && b.every(st => set.has(st.id)); });
  const inState = st => states.includes(st.st);
  const markets = LTV.markets.filter(m => { const l = ltMkStations(m.id); return l.length && !inState(l[0]) && l.every(st => set.has(st.id)); }).map(m => m.id);
  const stations = LTV.stations.filter(st => set.has(st.id) && !inState(st) && !markets.includes(st.mk)).map(st => st.id);
  const own = (S.localTv.own || []).filter(id => set.has(id));   // a pin goes when its station does
  S.localTv = { ...S.localTv, states, markets, stations, own };
  renderLocalTv(); renderStatus(); save();
}
function ltToggle(list, on) {
  const set = ltSet();
  if (on === undefined) on = !list.every(st => set.has(st.id));
  list.forEach(st => on ? set.add(st.id) : set.delete(st.id));
  ltSave(set);
}
function ltStatePick(code, on) {
  const pack = ltStatePack(code), set = ltSet();
  if (on === undefined) on = !pack.every(st => set.has(st.id));
  if (on) ltStateIntent.add(code); else ltStateIntent.delete(code);
  ltToggle(pack, on);
}
const ltMark = (list, set) => { const n = list.filter(st => set.has(st.id)).length; return !list.length || !n ? '' : n === list.length ? 'on' : 'some'; };
function ltMatches(st, q) { return !q || `${st.call} ${st.name} ${st.market} ${st.network} ${st.owner} ${LTV.states[st.st]} ${st.st}`.toLowerCase().includes(q); }
function ltDot(st, set) {
  const s = STATUS[st.id];
  const t = LT_TEST[st.id] || (s && set.has(st.id) ? { state: s.ok ? (s.backup ? 'backup' : 'ok') : 'bad', msg: s.ok ? `${s.count} headlines${s.backup ? ' (Google News backup)' : ''}` : s.error } : null);
  return el('span', { class: `lt-dot ${t ? t.state : st.verified ? 'ok' : ''}`, title: t ? t.msg : st.verified ? 'Feed checked when the list was made' : 'Not tested yet' });
}
// 📌 Own ticker: the station gets a bar of its own instead of joining the combined ticker.
function ltTogglePin(st) {
  const own = new Set(S.localTv.own || []);
  if (own.has(st.id)) own.delete(st.id);
  else {
    own.add(st.id);
    if (!ltSet().has(st.id)) { S.localTv.own = [...own]; return ltToggle([st], true); }   // pinning also picks it
  }
  S.localTv.own = [...own];
  renderLocalTv(); renderStatus(); save();
}
function ltStationRow(st, set, showState) {
  const pinned = (S.localTv.own || []).includes(st.id);
  return el('li', { class: 'lt-st', onclick: () => ltToggle([st]), title: st.url },
    el('span', { class: `lt-box ${set.has(st.id) ? 'on' : ''}` }),
    el('span', { class: 'nm' }, el('b', {}, st.call, pinned ? el('span', { class: 'lt-own' }, 'OWN TICKER') : ''), el('small', {}, `${showState ? `${st.market}, ${st.st}` : st.market} · ${st.network} · ${st.owner}`)),
    el('button', { class: `lt-pin ${pinned ? 'on' : ''}`, title: pinned ? 'Back into the combined Local TV ticker' : 'Give this station its own ticker',
      onclick: e => { e.stopPropagation(); ltTogglePin(st); } }, '📌'),
    ltDot(st, set));
}
function ltMarketBlock(m, set, q, other) {
  const all = ltMkStations(m.id), list = all.filter(st => ltMatches(st, q) || !q);
  if (!list.length) return [];
  const also = (m.also || []).map(c => LTV.states[c]).filter(Boolean);
  return [el('li', { class: 'lt-mk', onclick: () => ltToggle(all) },
    el('span', { class: `lt-box ${ltMark(all, set)}` }),
    el('span', { class: 'nm' }, el('b', {}, `${m.name}${other ? `, ${m.st}` : ''} market`),
      el('small', {}, `${all.length} station${all.length === 1 ? '' : 's'}${also.length ? ` · also covers ${also.join(', ')}` : ''}`))),
    ...list.map(st => ltStationRow(st, set, other))];
}
function renderLocalTv() {
  if (!LTV) return;
  const set = ltSet();
  const q = $('#ltSearch').value.trim().toLowerCase();
  if (!ltView) ltView = TZ_ZONE && !set.size ? 'zone' : 'all';
  $('#ltZone').hidden = !TZ_ZONE;
  $('#ltZone').textContent = `${TZ_ZONE} time`;
  $('#ltZone').classList.toggle('on', ltView === 'zone');
  $('#ltAllStates').classList.toggle('on', ltView === 'all');
  let codes = Object.keys(LTV.states);
  if (ltView === 'zone' && !q) codes = codes.filter(c => LTV.tz[c] === TZ_ZONE);
  if (q) codes = codes.filter(c => LTV.states[c].toLowerCase().includes(q) || c.toLowerCase() === q || ltStatePack(c).some(st => ltMatches(st, q)));
  if (!ltCur || !codes.includes(ltCur)) ltCur = codes.find(c => ltMark(ltStatePack(c), set)) || codes[0] || null;
  $('#ltStates').replaceChildren(...codes.map(c => {
    const pack = ltStatePack(c), based = ltBased(c).length;
    const picked = [...ltBased(c), ...ltCovering(c).flatMap(m => ltMkStations(m.id))].filter(st => set.has(st.id)).length;
    const box = el('span', { class: `lt-box ${ltMark(pack, set) || (picked ? 'some' : '')}`, title: based ? `Every station in ${LTV.states[c]}` : `The markets that cover ${LTV.states[c]}`,
      onclick: e => { e.stopPropagation(); ltStatePick(c); } });
    return el('li', { class: c === ltCur ? 'cur' : '', onclick: () => { ltCur = c; renderLocalTv(); } },
      box, el('span', { class: 'nm' }, LTV.states[c]), el('small', {}, based ? (picked ? `${picked}/${based}` : String(based)) : 'nearby'));
  }));
  const list = [];
  if (ltCur) {
    const home = ltHomeMarkets(ltCur), cover = ltCovering(ltCur);
    home.forEach(m => list.push(...ltMarketBlock(m, set, q, false)));
    if (cover.length) {
      list.push(el('li', { class: 'lt-sec' }, home.length ? `Also covering ${LTV.states[ltCur]} — stations based next door` : `${LTV.states[ltCur]} gets its local TV news from these markets`));
      cover.forEach(m => list.push(...ltMarketBlock(m, set, q, true)));
    }
    if (!list.length) list.push(el('li', { class: 'lt-sec' }, 'No stations match your search.'));
  }
  const pack = ltCur ? ltStatePack(ltCur) : [];
  $('#ltStateName').textContent = ltCur ? `${LTV.states[ltCur]}${ltBased(ltCur).length ? ` · ${ltBased(ltCur).length} stations` : ''}` : 'No match';
  $('#ltAll').textContent = 'Select all';
  $('#ltAll').title = ltCur ? (ltBased(ltCur).length ? `Every station in ${LTV.states[ltCur]}` : `The markets that cover ${LTV.states[ltCur]}`) : '';
  $('#ltAll').disabled = !ltCur || ltMark(pack, set) === 'on';
  const view = ltCur ? [...ltBased(ltCur), ...ltCovering(ltCur).flatMap(m => ltMkStations(m.id))] : [];
  $('#ltNone').disabled = !view.some(st => set.has(st.id));
  $('#ltStations').replaceChildren(...list);
  // Summary: what is picked, in the words it was picked.
  const lt = S.localTv, sel = localSelected();
  const names = [...lt.states.map(c => LTV.states[c]), ...lt.markets.map(id => ltMk(id)).filter(Boolean).map(m => `${m.name} market`),
    ...lt.stations.map(id => LTV.stations.find(st => st.id === id)).filter(Boolean).map(st => st.call.split(' ')[0])];
  $('#ltPicked').textContent = sel.length ? `Showing: ${names.slice(0, 6).join(', ')}${names.length > 6 ? ` and ${names.length - 6} more` : ''}` : 'Nothing picked yet — tick a state, a market or a station.';
  $('#ltWarn').hidden = sel.length <= 60;
  $('#ltWarn').textContent = `${sel.length} stations is a lot of headlines for one ticker — it shows the newest 40 at a time, and fetching takes longer. “Breaking only” keeps it to the stories that matter.`;
  $('#ltClearAll').disabled = !sel.length;
  $('#ltBreaking').checked = !!lt.breakingOnly;
  $('#ltPerState').checked = !!lt.perState;
  const nStates = new Set(sel.map(st => st.st)).size;
  const ownN = (lt.own || []).filter(id => sel.some(st => st.id === id)).length;
  const rest = sel.filter(st => !(lt.own || []).includes(st.id));
  const combined = !rest.length ? 0 : lt.perState ? new Set(rest.map(st => st.st)).size : 1;
  const tickers = combined + ownN;
  $('#ltSummary').textContent = sel.length ? `${sel.length} station${sel.length === 1 ? '' : 's'} · ${tickers} ticker${tickers === 1 ? '' : 's'}${ownN ? ` (${ownN} on their own)` : ''}` : 'None selected';
  $('#ltListInfo').textContent = `Station list #${LTV.rev} · ${LTV.stations.length} stations in ${LTV.markets.length} markets · updated automatically with HATickerSec's update check`;
}
async function ltTest(list) {
  const out = $('#ltTestResult');
  $('#ltTestSel').disabled = $('#ltTestAll').disabled = true;
  list.forEach(st => { LT_TEST[st.id] = { state: 'testing', msg: 'Testing…' }; });
  renderLocalTv();
  let i = 0, ok = 0, backup = 0, bad = 0;
  async function worker() {
    while (i < list.length) {
      const st = list[i++];
      const r = await safeTest(st.url);
      if (r.ok && r.count && !r.backup) { ok++; LT_TEST[st.id] = { state: 'ok', msg: `✓ ${r.count} headlines` }; }
      else if (r.ok && r.count) { backup++; LT_TEST[st.id] = { state: 'backup', msg: `Own feed failed — Google News backup has ${r.count} headlines` }; }
      else { bad++; LT_TEST[st.id] = { state: 'bad', msg: `✕ ${r.error || 'no headlines'}` }; }
      out.className = 'test-result';
      out.textContent = `Testing… ${ok + backup + bad} of ${list.length}`;
      if ((ok + backup + bad) % 5 === 0) renderLocalTv();
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  renderLocalTv();
  out.className = `test-result ${bad ? 'bad' : 'ok'}`;
  out.textContent = `${ok} working, ${backup} using the Google News backup, ${bad} not working (hover a dot for the reason).`;
  $('#ltTestSel').disabled = $('#ltTestAll').disabled = false;
  $('#ltExport').disabled = false;
}
function initLocalTv() {
  S.localTv = { states: [], markets: [], stations: [], breakingOnly: false, perState: false, own: [], ...(S.localTv || {}) };
  $('#ltSearch').addEventListener('input', renderLocalTv);
  $('#ltZone').addEventListener('click', () => { ltView = 'zone'; ltCur = null; renderLocalTv(); });
  $('#ltAllStates').addEventListener('click', () => { ltView = 'all'; renderLocalTv(); });
  (S.localTv.states || []).forEach(c => ltStateIntent.add(c));
  $('#ltAll').addEventListener('click', () => ltCur && ltStatePick(ltCur, true));
  $('#ltNone').addEventListener('click', () => ltCur && ltToggle([...ltBased(ltCur), ...ltCovering(ltCur).flatMap(m => ltMkStations(m.id))], false));
  $('#ltClearAll').addEventListener('click', () => {
    const n = localSelected().length;
    armedClear($('#ltClearAll'), n, n === 1 ? 'station' : 'stations', () => {
      const prev = JSON.parse(JSON.stringify(S.localTv)), intent = [...ltStateIntent];
      ltSave(new Set());
      return () => { S.localTv = prev; intent.forEach(c => ltStateIntent.add(c)); renderLocalTv(); renderStatus(); save(); };
    }, $('#ltTestResult'));
  });
  $('#ltBreaking').addEventListener('change', () => { S.localTv.breakingOnly = $('#ltBreaking').checked; save(); });
  $('#ltPerState').addEventListener('change', () => { S.localTv.perState = $('#ltPerState').checked; renderLocalTv(); save(); });
  $('#ltTestSel').addEventListener('click', () => {
    const list = localSelected();
    if (!list.length) { $('#ltTestResult').className = 'test-result bad'; $('#ltTestResult').textContent = 'Pick some stations first (or use Test all stations).'; return; }
    ltTest(list);
  });
  $('#ltTestAll').addEventListener('click', () => ltTest(LTV.stations));
  $('#ltExport').addEventListener('click', async () => {
    const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const label = { ok: 'Working', backup: 'Google News backup', bad: 'Not working', testing: 'Not finished' };
    const rows = [['Station id', 'State', 'Market', 'Station', 'Network', 'Owner', 'Website', 'RSS feed', 'Test result', 'Details'].map(q).join(',')];
    LTV.stations.forEach(st => { const t = LT_TEST[st.id]; if (t) rows.push([st.id, st.st, st.market, st.call, st.network, st.owner, st.site, st.url, label[t.state], t.msg].map(q).join(',')); });
    const r = await bridge.exportLocalTv(rows.join('\r\n'));
    if (r && r.ok) { $('#ltTestResult').className = 'test-result ok'; $('#ltTestResult').textContent = `Saved to ${r.file}`; }
  });
  bridge.onLocalTvList(d => { LTV = d; renderLocalTv(); renderStatus(); });
  renderLocalTv();
}

// ── Weather alerts ──────────────────────────────────────────────
const WA_TEST = {};
let NWSL = [];
const waOn = code => S.weatherAlerts.states.includes(code);
function waSet(codes, on) {
  const set = new Set(S.weatherAlerts.states);
  codes.forEach(c => on ? set.add(c) : set.delete(c));
  S.weatherAlerts.states = NWSL.map(x => x.code).filter(c => set.has(c));
  renderWeather(); save();
}
function renderWeather() {
  const q = $('#waSearch').value.trim().toLowerCase();
  const list = NWSL.filter(x => !q || x.name.toLowerCase().includes(q) || x.code.toLowerCase() === q);
  $('#waGrid').replaceChildren(...list.map(x => {
    const t = WA_TEST[x.id], s = STATUS[x.id];
    const st = t || (s && waOn(x.code) ? { state: s.ok ? 'ok' : 'bad', msg: s.ok ? `${s.count} alert${s.count === 1 ? '' : 's'} in effect` : s.error } : null);
    return el('div', { class: `wa-st ${waOn(x.code) ? 'on' : ''}`, title: x.url, onclick: () => waSet([x.code], !waOn(x.code)) },
      el('span', { class: `lt-box ${waOn(x.code) ? 'on' : ''}` }), el('span', { class: 'nm' }, x.name),
      el('span', { class: `lt-dot ${st ? st.state : 'ok'}`, title: st ? st.msg : 'Tested when the list was made' }));
  }));
  const n = S.weatherAlerts.states.length;
  $('#waSummary').textContent = n ? `${n} state${n === 1 ? '' : 's'} · 1 ticker` : 'None selected';
  $('#waClearAll').disabled = $('#waNone').disabled = !n;
  $('#waAll').disabled = n === NWSL.length;
  $('#waWarnings').checked = S.weatherAlerts.warningsOnly !== false;
}
async function waTest(list) {
  const out = $('#waTestResult');
  if (!list.length) { out.className = 'test-result bad'; out.textContent = 'Pick a state first.'; return; }
  $('#waTestSel').disabled = $('#waTestAll').disabled = true;
  list.forEach(x => { WA_TEST[x.id] = { state: 'testing', msg: 'Testing…' }; });
  renderWeather();
  let i = 0, ok = 0, quiet = 0, bad = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (i < list.length) {
      const x = list[i++], r = await safeTest(x.url);
      if (r.ok && r.count) { ok++; WA_TEST[x.id] = { state: 'ok', msg: `✓ ${r.count} alert${r.count === 1 ? '' : 's'} in effect` }; }
      else if (r.ok || /no headlines|empty/i.test(r.error || '')) { quiet++; WA_TEST[x.id] = { state: 'ok', msg: '✓ Working — no alerts right now' }; }
      else { bad++; WA_TEST[x.id] = { state: 'bad', msg: `✕ ${r.error || 'not working'}` }; }
      out.className = 'test-result'; out.textContent = `Testing… ${ok + quiet + bad} of ${list.length}`;
      renderWeather();
    }
  }));
  out.className = `test-result ${bad ? 'bad' : 'ok'}`;
  out.textContent = `${ok} with alerts now, ${quiet} working but quiet, ${bad} not working.`;
  $('#waTestSel').disabled = $('#waTestAll').disabled = false;
  $('#waExport').disabled = false;
}
function initWeather(list) {
  NWSL = list || [];
  S.weatherAlerts = { states: [], warningsOnly: true, ...(S.weatherAlerts || {}) };
  $('#waSearch').addEventListener('input', renderWeather);
  $('#waAll').addEventListener('click', () => waSet(NWSL.map(x => x.code), true));
  $('#waNone').addEventListener('click', () => waSet(NWSL.map(x => x.code), false));
  $('#waClearAll').addEventListener('click', () => {
    const prev = S.weatherAlerts.states.slice();
    armedClear($('#waClearAll'), prev.length, prev.length === 1 ? 'state' : 'states', () => { waSet(prev, false); return () => waSet(prev, true); }, $('#waTestResult'));
  });
  $('#waWarnings').addEventListener('change', () => { S.weatherAlerts.warningsOnly = $('#waWarnings').checked; save(); });
  $('#waTestSel').addEventListener('click', () => waTest(NWSL.filter(x => waOn(x.code))));
  $('#waTestAll').addEventListener('click', () => waTest(NWSL));
  $('#waExport').addEventListener('click', () => saveResults('Weather alerts', ['State', 'Feed', 'Result', 'Details'],
    NWSL.filter(x => WA_TEST[x.id]).map(x => [x.name, x.url, RESULT_LABEL[WA_TEST[x.id].state], WA_TEST[x.id].msg]), $('#waTestResult')));
  renderWeather();
}

// ── Industries & Watchlist ──────────────────────────────────────
const escapeRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const IND_TEST = {};       // industry id -> { ok, msg }
function wlNames() { return S.watchlist.names; }
const wlHas = n => wlNames().some(x => x.toLowerCase() === n.toLowerCase());
function wlAdd(text) {
  const add = String(text || '').split(/[,;\n\r\t]+/).map(x => x.trim()).filter(x => x.length >= 2 && x.length <= 60);
  let n = 0;
  add.forEach(x => { if (!wlHas(x)) { S.watchlist.names.push(x); n++; } });
  if (n) { renderIndustries(); save(); }
  return n;
}
function wlRemove(names) {
  const drop = new Set(names.map(x => x.toLowerCase()));
  S.watchlist.names = S.watchlist.names.filter(x => !drop.has(x.toLowerCase()));
  renderIndustries(); save();
}
function renderIndustries() {
  if (!IND) return;
  const names = wlNames();
  $('#wlChips').replaceChildren(...(names.length ? names.map(n => el('span', { class: 'wl-chip' }, n,
    el('button', { title: `Remove ${n}`, onclick: () => wlRemove([n]) }, '✕'))) : [el('span', { class: 'wl-empty' }, 'Nothing watched yet — type a name above or add a starter list.')]));
  $('#wlPacks').replaceChildren(...IND.watchlists.map(w => {
    const have = w.names.filter(wlHas).length, all = have === w.names.length;
    return el('button', { class: `wl-pack ${all ? 'on' : ''}`, title: `${all ? 'Remove' : 'Add'}: ${w.names.join(', ')}`,
      onclick: () => all ? wlRemove(w.names) : wlAdd(w.names.join(',')) },
      `${all ? '✓' : '+'} ${w.name}`, el('small', {}, have && !all ? `${have}/${w.names.length}` : String(w.names.length)));
  }));
  $('#wlSummary').textContent = names.length ? `${names.length} watched` : 'None';
  $('#wlClear').disabled = !names.length;
  $('#wlSec').checked = S.watchlist.securityOnly !== false;
  $('#wlNotify').checked = S.watchlist.notify !== false;
  const on = new Set(S.industries.on);
  $('#indGrid').replaceChildren(...IND.industries.map(ind => {
    const t = IND_TEST[ind.id];
    const card = el('label', { class: `ind-card ${on.has(ind.id) ? 'on' : ''}` },
      el('span', { class: `lt-box ${on.has(ind.id) ? 'on' : ''}` }),
      el('span', { class: 'ic' }, ind.icon),
      el('span', { class: 'nm' }, el('b', {}, ind.name), el('small', {}, ind.desc),
        t ? el('div', { class: `res ${t.ok ? 'ok' : 'bad'}` }, t.msg) : ''));
    card.style.setProperty('--ic', ind.color);
    card.addEventListener('click', e => {
      e.preventDefault();
      S.industries.on = on.has(ind.id) ? S.industries.on.filter(x => x !== ind.id) : [...S.industries.on, ind.id];
      renderIndustries(); save();
    });
    return card;
  }));
  $('#indSummary').textContent = on.size ? `${on.size} ticker${on.size === 1 ? '' : 's'}` : 'None';
  $('#indAll').disabled = on.size === IND.industries.length;
  $('#indNone').disabled = !on.size;
  $('#indListInfo').textContent = `Industry list #${IND.rev} · ${IND.industries.length} industries, ${IND.watchlists.length} starter lists · updated automatically with HATickerSec's update check`;
}
async function indTest(list) {
  const out = $('#indTestResult');
  if (!list.length) { out.className = 'test-result bad'; out.textContent = 'Tick an industry first.'; return; }
  $('#indTest').disabled = $('#indTestAll').disabled = true;
  out.className = 'test-result'; out.textContent = `Testing ${list.length} industr${list.length === 1 ? 'y' : 'ies'}…`;
  const words = ind => ind.terms.map(t => t.endsWith('*') ? escapeRe(t.slice(0, -1)) + '[\\p{L}\\p{N}]*' : escapeRe(t));
  await Promise.all(list.map(async ind => {
    // The news search, plus how many security-site headlines mention the industry now.
    const re = new RegExp(`(^|[^\\p{L}\\p{N}])(${words(ind).join('|')})(?=$|[^\\p{L}\\p{N}])`, 'iu');
    const [news, ...srcs] = await Promise.all([bridge.testFeed(ind.news), ...IND.sources.map(x => bridge.testFeed(x.url))]);
    const fromSites = srcs.reduce((n, r) => n + ((r.ok && r.titles) ? r.titles.filter(t => re.test(t)).length : 0), 0);
    const okSites = srcs.filter(r => r.ok).length;
    IND_TEST[ind.id] = news.ok || okSites
      ? { ok: true, msg: `✓ News search: ${news.ok ? `${news.count} headlines` : 'failed'} · ${okSites}/${srcs.length} security sites working${fromSites ? ` · ${fromSites} matching now` : ''}` }
      : { ok: false, msg: `✕ ${news.error || 'no headlines'}` };
    renderIndustries();
  }));
  out.className = 'test-result ok'; out.textContent = 'Done — results are on each industry.';
  $('#indTest').disabled = $('#indTestAll').disabled = false;
  $('#indExport').disabled = false;
}
function initIndustries() {
  S.industries = { on: [], ...(S.industries || {}) };
  S.watchlist = { names: [], securityOnly: true, notify: true, ...(S.watchlist || {}) };
  const addFromInput = () => { const n = wlAdd($('#wlInput').value); $('#wlInput').value = ''; return n; };
  $('#wlInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addFromInput(); } });
  $('#wlInput').addEventListener('paste', e => {
    const t = (e.clipboardData || window.clipboardData).getData('text');
    if (/[,;\n\r\t]/.test(t)) { e.preventDefault(); wlAdd(t); }
  });
  $('#wlAddBtn').addEventListener('click', addFromInput);
  $('#wlClear').addEventListener('click', () => {
    const prev = S.watchlist.names.slice();
    armedClear($('#wlClear'), prev.length, prev.length === 1 ? 'watched name' : 'watched names', () => {
      S.watchlist.names = []; renderIndustries(); save();
      return () => { S.watchlist.names = prev; renderIndustries(); save(); };
    }, $('#indTestResult'));
  });
  $('#wlSec').addEventListener('change', () => { S.watchlist.securityOnly = $('#wlSec').checked; save(); });
  $('#wlNotify').addEventListener('change', () => { S.watchlist.notify = $('#wlNotify').checked; save(); });
  $('#indTest').addEventListener('click', () => indTest(IND.industries.filter(i => S.industries.on.includes(i.id))));
  $('#indTestAll').addEventListener('click', () => indTest(IND.industries));
  $('#indExport').addEventListener('click', () => saveResults('Industries', ['Industry', 'Result', 'Details'],
    IND.industries.filter(i => IND_TEST[i.id]).map(i => [i.name, IND_TEST[i.id].ok ? 'Working' : 'Not working', IND_TEST[i.id].msg]), $('#indTestResult')));
  $('#indAll').addEventListener('click', () => { S.industries.on = IND.industries.map(i => i.id); renderIndustries(); save(); });
  $('#indNone').addEventListener('click', () => { S.industries.on = []; renderIndustries(); save(); });
  bridge.onIndustriesList(d => { IND = d; renderIndustries(); });
  renderIndustries();
}

// ── Custom feed ─────────────────────────────────────────────────
async function testUrl(url, out) {
  out.className = 'test-result'; out.textContent = 'Testing…';
  const r = await safeTest(url);
  if (r.ok) {
    out.className = 'test-result ok';
    out.textContent = `✓ ${r.title || 'Feed'} — ${r.count} headlines${r.language ? ` (${r.language})` : ''}. Latest: “${r.sample[0] || ''}”`;
  } else {
    out.className = 'test-result bad';
    out.textContent = `✕ ${r.error}`;
  }
  return r;
}

$('#cTest').addEventListener('click', () => {
  const url = $('#cUrl').value.trim();
  if (url) testUrl(url, $('#cResult'));
});

$('#cAdd').addEventListener('click', async () => {
  const url = $('#cUrl').value.trim();
  const out = $('#cResult');
  if (!/^https?:\/\//i.test(url)) { out.className = 'test-result bad'; out.textContent = 'Enter a feed address starting with http:// or https://'; return; }
  const r = await testUrl(url, out);
  if (!r.ok) return;
  let lang = $('#cLang').value;
  if (lang === 'auto' && r.language && LANGS[r.language]) lang = r.language;
  const name = $('#cName').value.trim() || r.title || 'Custom feed';
  const id = 'custom-' + Date.now().toString(36);
  S.custom.push({ id, name, url, lang, color: $('#cColor').value });
  S.enabled.push(id);
  $('#cName').value = ''; $('#cUrl').value = '';
  out.textContent += ' — added.';
  renderEnabled(); renderCatalog(); save();
});

// ── Display & updates ───────────────────────────────────────────
const fmt = {
  barHeight: v => `${v}px`, fontSize: v => `${v}px`, speed: v => `${v} px/s`, gap: v => `${v}px`,
  opacity: v => `${Math.round(v * 100)}%`, newMinutes: v => (+v ? `${v} min` : 'off (30 min when showing only NEW)'),
  chimeVolume: v => `${Math.round(v * 100)}%`,
  maxHeightPct: v => `${v}%`,
  maxHeightPctMobile: v => `${v}%`,
  glowPasses: v => (+v ? `${v} pass${+v === 1 ? '' : 'es'}` : 'off'),
  refreshMinutes: v => `${v} min`, maxPerAgency: v => `${v}`, maxAgeHours: v => (+v ? `${v} h` : 'no limit')
};

function bindRange(id, section) {
  const input = $('#' + id);
  input.value = S[section][id];
  $(`#${id}V`).textContent = fmt[id](input.value);
  input.addEventListener('input', () => {
    S[section][id] = Number(input.value);
    $(`#${id}V`).textContent = fmt[id](input.value);
    save();
  });
}

function bindCheck(id, get, set) {
  const input = $('#' + id);
  input.checked = !!get();
  input.addEventListener('change', () => { set(input.checked); save(); });
}

// Monitor, screen share and click-through only apply to tickers docked at the
// top or bottom of a screen — dim them when the tickers are in a window.
function dimForWindowMode() {
  const win = false;   // always docked at the bottom
  const parts = [$('#maxHeightPct').closest('.field'), $('#clickThrough').closest('label')];
  for (const p of parts) {
    if (!p) continue;
    p.classList.toggle('dimmed', win);
    p.title = win ? 'Not used when the tickers are in a window' : '';
    p.querySelectorAll('input, select').forEach(i => { i.disabled = win; });
  }
}

function initDisplay() {

  ['barHeight', 'fontSize', 'speed', 'opacity', 'gap', 'newMinutes', 'maxHeightPct', 'maxHeightPctMobile'].forEach(id => bindRange(id, 'display'));
  dimForWindowMode();
  ['refreshMinutes', 'maxPerAgency', 'maxAgeHours'].forEach(id => bindRange(id, 'updates'));
  ['onlyNew', 'showLabel', 'showTime', 'pauseOnHover', 'clickThrough'].forEach(id =>
    bindCheck(id, () => S.display[id], v => { S.display[id] = v; }));
  bindCheck('alwaysOnTop', () => S.display.alwaysOnTop !== false, v => { S.display.alwaysOnTop = v; });
  // This device only (kept in this browser, not in Home Assistant).
  const dev = window.hatickersecDevice || { get: () => ({ dock: true, popups: true, sound: true }), set: () => {} };
  [['devDock', 'dock'], ['devPopups', 'popups'], ['devSound', 'sound']].forEach(([id, key]) => {
    const i = $('#' + id);
    i.checked = !!dev.get()[key];
    i.addEventListener('change', () => dev.set({ [key]: i.checked }));
  });

  $('#refreshNow').addEventListener('click', () => bridge.refresh());
}

// ── Translation ─────────────────────────────────────────────────
function initTranslation() {
  bindCheck('trEnabled', () => S.translation.enabled, v => { S.translation.enabled = v; });
  bindCheck('trHover', () => S.translation.showOriginalOnHover, v => { S.translation.showOriginalOnHover = v; });

  const tgt = $('#trTarget');
  tgt.value = S.translation.target;
  tgt.addEventListener('change', () => { S.translation.target = tgt.value; save(); });

  const prov = $('#trProvider');
  const showProv = () => $$('.prov').forEach(p => p.classList.toggle('show', p.classList.contains(`prov-${prov.value}`)));
  prov.value = S.translation.provider;
  showProv();
  prov.addEventListener('change', () => { S.translation.provider = prov.value; showProv(); save(); });

  ['mymemoryEmail', 'libreUrl', 'libreKey', 'deeplKey'].forEach(id => {
    const i = $('#' + id);
    i.value = S.translation[id] || '';
    i.addEventListener('change', () => { S.translation[id] = i.value.trim(); save(); });
  });

  $('#trTest').addEventListener('click', async () => {
    const out = $('#trResult');
    out.className = 'test-result'; out.textContent = 'Translating “Guten Morgen, die Nachrichten des Tages”…';
    const r = await bridge.testTranslate(S.translation);
    out.className = `test-result ${r.ok ? 'ok' : 'bad'}`;
    out.textContent = r.ok ? `✓ ${r.text}` : `✕ ${r.error}`;
  });
}

// ── Alerts ──────────────────────────────────────────────────────
function initAlerts() {
  const lines = v => v.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
  $('#keywords').value = (S.alerts.keywords || []).join('\n');
  $('#keywords').addEventListener('change', () => { S.alerts.keywords = lines($('#keywords').value); save(); });
  $('#breakingWords').value = (S.alerts.breakingWords || []).join('\n');
  $('#breakingWords').addEventListener('change', () => { S.alerts.breakingWords = lines($('#breakingWords').value); save(); });

  ['highlight', 'notifyKeywords', 'breaking', 'breakingFront', 'notifyBreaking', 'chime', 'quietHours'].forEach(id =>
    bindCheck(id, () => S.alerts[id], v => { S.alerts[id] = v; }));
  bindRange('chimeVolume', 'alerts');
  bindRange('glowPasses', 'alerts');
  $('#notifyService').value = S.alerts.notifyService || '';
  $('#notifyService').addEventListener('change', () => { S.alerts.notifyService = $('#notifyService').value.trim(); save(); });
  ['quietFrom', 'quietTo'].forEach(id => {
    $('#' + id).value = S.alerts[id];
    $('#' + id).addEventListener('change', () => { S.alerts[id] = $('#' + id).value; save(); });
  });

  const out = $('#alertTestResult');
  // Save right away so the preview plays the sound that is picked.
  const saveNow = async () => { clearTimeout(saveTimer); S = await bridge.saveSettings(S); $('#saveState').textContent = 'All changes saved'; $('#saveState').classList.remove('dirty'); };
  const play = async kind => {
    await saveNow();
    const r = await bridge.testAlert(kind);
    out.className = 'test-result';
    out.textContent = r.off ? 'The chime is switched off — turn on “Play a chime” to hear it'
      : r.quiet ? 'Played (it is quiet hours now, so real alerts stay silent until they end)' : '';
  };
  $('#chimeSound').value = S.alerts.chimeSound || 'bell';
  $('#chimeSound').addEventListener('change', () => { S.alerts.chimeSound = $('#chimeSound').value; play('chime'); });
  $('#testChime').addEventListener('click', () => play('chime'));
  $('#testChimeBreaking').addEventListener('click', () => play('chime-breaking'));
  $$('#notifyStyle button').forEach(b => {
    b.classList.toggle('on', b.dataset.v === (S.alerts.notifyStyle || 'popup'));
    b.addEventListener('click', () => {
      S.alerts.notifyStyle = b.dataset.v;
      $$('#notifyStyle button').forEach(x => x.classList.toggle('on', x === b));
      save();
    });
  });
  $('#testNotify').addEventListener('click', async () => {
    const nout = $('#notifyResult');
    nout.className = 'test-result'; nout.textContent = 'Sending…';
    await new Promise(r => setTimeout(r, 400));          // let a just-changed style save first
    const r = await bridge.testAlert('notify');
    const msgs = [];
    if (r.style !== 'ha') msgs.push('Pop-up shown at the bottom-right of every open Home Assistant screen.');
    if (r.ha) {
      if (!r.ha.ok) msgs.push(`The Home Assistant notification was added, but: ${r.ha.error}`);
      else msgs.push('Home Assistant notification added — open the notification list (the bell in the sidebar).' + (S.alerts.notifyService ? ` Also sent to ${S.alerts.notifyService}.` : ''));
    }
    const bad = r.ha && !r.ha.ok;
    nout.className = `test-result ${bad ? 'bad' : 'ok'}`;
    nout.textContent = msgs.join(' ');
  });
}

// ── App updates ─────────────────────────────────────────────────
let UPDST = {};
function showUpdate(st) {
  UPDST = st || {};
  $('#updVersion').textContent = `Installed: ${st.current}${st.beta ? ' (beta)' : ''}`;
  const out = $('#updStatus');
  const msg = {
    idle: '',
    checking: 'Checking…',
    current: `You have the latest ${S.updates.channel === 'beta' ? 'version, including betas' : 'version'} (${st.current}).`,
    available: `${st.channel === 'beta' ? 'Beta' : 'Version'} ${st.version} is available${st.notes ? ' — ' + st.notes : ''}.`,
    downloading: `Downloading ${st.version || 'update'}… ${st.progress || 0}%`,
    installed: `Version ${st.version} is installed — restart Home Assistant to start using it (Settings → System → ⋮ → Restart).`,
    signin: `${st.error ? st.error.charAt(0).toUpperCase() + st.error.slice(1) : 'Couldn’t reach the update site'} — HATickerSec will try again later.`,
    error: st.error || 'Something went wrong.'
  }[st.status] || '';
  out.className = `test-result ${st.status === 'error' || st.status === 'signin' ? 'bad' : ['available', 'current', 'installed'].includes(st.status) ? 'ok' : ''}`;
  out.textContent = msg;
  $('#updInstall').style.display = st.status === 'available' ? '' : 'none';
  $('#updInstall').textContent = st.version ? `Install ${st.channel === 'beta' ? 'beta ' : ''}${st.version}` : 'Install update';
  // On a beta, back on Stable: one click returns to the stable version.
  const rs = st.status === 'current' && st.returnStable;
  $('#updReturn').style.display = rs ? '' : 'none';
  if (rs) $('#updReturn').textContent = `Return to stable ${rs.version}`;
  const held = st.status === 'current' && st.held;
  $('#updHeld').hidden = !held;
  if (held) $('#updHeld').replaceChildren(document.createTextNode(`Skipping ${st.held} — you went back from it, so HATickerSec won't offer it again. Newer versions will still be offered.`),
    el('button', { class: 'btn ghost small', onclick: () => bridge.resumeUpdates() }, `Offer ${st.held} again`));
}
function renderChannel() {
  const beta = S.updates.channel === 'beta';
  $('#chStable').classList.toggle('on', !beta);
  $('#chBeta').classList.toggle('on', beta);
  $('#chHint').textContent = beta
    ? 'Beta: you get test versions before everyone else, plus every stable release. Betas may have bugs — you can go back to stable any time.'
    : 'Stable (recommended): tested releases only.';
}
async function loadVersions() {
  const ul = $('#verList'), out = $('#verResult');
  out.className = 'test-result'; out.textContent = 'Loading the version list…';
  const r = await bridge.listVersions();
  if (!r || !r.ok) { ul.replaceChildren(); out.className = 'test-result bad'; out.textContent = `Couldn't load the version list${r && r.error ? ` (${r.error})` : ''}.`; return; }
  out.textContent = '';
  const mb = n => n ? `${Math.round(n / 1048576)} MB` : '';
  ul.replaceChildren(...r.versions.map(v => {
    const btn = el('button', { class: 'btn ghost small' }, v.older ? 'Go back' : 'Install');
    if (v.current) btn.disabled = true;
    btn.addEventListener('click', async () => {
      if (!btn.classList.contains('armed')) {
        btn.classList.add('armed');
        btn.textContent = v.older ? `Go back to ${v.version}? Click again` : `Install ${v.version}? Click again`;
        setTimeout(() => { if (btn.isConnected) { btn.classList.remove('armed'); btn.textContent = v.older ? 'Go back' : 'Install'; } }, 4000);
        return;
      }
      btn.disabled = true;
      out.className = 'test-result'; out.textContent = `Downloading ${v.version}…`;
      const res = await bridge.installVersion(v.version);
      if (!res || !res.ok) { out.className = 'test-result bad'; out.textContent = res && res.error ? res.error : 'Install failed.'; btn.disabled = false; btn.classList.remove('armed'); btn.textContent = v.older ? 'Go back' : 'Install'; }
      else { out.className = 'test-result ok'; out.textContent = `Version ${v.version} is installed — restart Home Assistant to start using it (Settings → System → ⋮ → Restart).`; }
    });
    // Release notes from the version's GitHub Release, shown on request.
    const box = v.release && v.release.body ? el('div', { class: 'rel-notes', hidden: '' }, v.release.body) : null;
    const notesBtn = box ? el('button', { class: 'ver-notes-btn', onclick: () => { box.hidden = !box.hidden; notesBtn.textContent = box.hidden ? 'What’s new' : 'Hide'; } }, 'What’s new') : '';
    return el('li', { class: v.current ? 'cur' : '' },
      el('span', { class: 'v' }, v.version),
      v.current ? el('span', { class: 'ver-tag cur' }, 'INSTALLED') : v.channel === 'beta' ? el('span', { class: 'ver-tag beta' }, 'BETA') : '',
      el('span', { class: 'meta', title: v.notes }, [v.date ? v.date.slice(0, 10) : '', mb(v.size), v.noList ? 'older version without this list — to come back, reinstall from GitHub' : v.notes].filter(Boolean).join(' · ')),
      notesBtn, btn, box || '');
  }));
  if (!r.versions.length) { out.textContent = 'No versions published yet.'; }
}

async function initUpdates() {
  const st0 = await bridge.getUpdateState();
  S.updates = { channel: 'stable', hold: '', ...S.updates };
  bindCheck('autoCheck', () => S.updates.autoCheck, v => { S.updates.autoCheck = v; });
  $('#chStable').addEventListener('click', () => { S.updates.channel = 'stable'; renderChannel(); save(); setTimeout(() => bridge.checkUpdate(), 500); });
  $('#chBeta').addEventListener('click', () => { S.updates.channel = 'beta'; renderChannel(); save(); setTimeout(() => bridge.checkUpdate(), 500); });
  $('#updCheck').addEventListener('click', async () => { await new Promise(r => setTimeout(r, 400)); showUpdate(await bridge.checkUpdate()); });
  $('#updInstall').addEventListener('click', async () => showUpdate(await bridge.installUpdate()));
  $('#updReturn').addEventListener('click', async () => {
    const rs = UPDST.returnStable; if (!rs) return;
    $('#updReturn').disabled = true;
    const res = await bridge.installVersion(rs.version);
    if (!res || !res.ok) $('#updReturn').disabled = false; else showUpdate(await bridge.getUpdateState());
  });
  $('#verLoad').addEventListener('click', loadVersions);
  root.querySelector('.nav[data-tab="updates"]').addEventListener('click', () => { if (!$('#verList').children.length) loadVersions(); });
  bridge.onUpdateState(showUpdate);
  renderChannel();
  showUpdate(st0);
  loadVersions();
  // What's new in the installed version, from its GitHub Release.
  bridge.whatsNew().then(r => {
    if (!r || !r.body) return;
    $('#wnTitle').textContent = r.title || `What's new in ${st0.current}`;
    $('#wnBody').textContent = r.body;
    if (r.url) { $('#wnLink').onclick = () => bridge.openLink(r.url); $('#wnLink').hidden = false; }
    $('#wnCard').hidden = false;
  }).catch(() => {});
}

// ── Preview buttons ─────────────────────────────────────────────
function initDemo() {
  const out = $('#demoResult');
  $$('.demo').forEach(b => b.addEventListener('click', async () => {
    const k = b.dataset.k;
    const r = await bridge.demo(k);
    let msg = '', bad = false;
    if (!r.ok) { msg = r.error; bad = true; }
    else if (r.off) { msg = 'The chime is switched off — turn on “Play a chime” below to hear it.'; }
    else if (r.ha) {
      if (!r.ha.ok) { msg = `Added to Home Assistant's notifications, but: ${r.ha.error}`; bad = true; }
      else msg = 'Home Assistant notification added — open the notification list (the bell in the sidebar).';
    }
    else if (r.bar) msg = `Watch the ${r.bar} bar — the sample slides in from the right. (on the Breaking News dashboard or any HATickerSec card)${r.chimeOff ? ' The chime is off, so no sound.' : ''}`;
    else if (k.startsWith('popup')) msg = 'Look at the bottom-right corner of the screen.';
    else if (r.quiet) msg = 'Played — note it is quiet hours, so real alerts stay silent right now.';
    out.className = `test-result ${bad ? 'bad' : 'ok'}`;
    out.textContent = msg;
  }));
}

// ── Start ───────────────────────────────────────────────────────
{
  const data = await bridge.getSettings();
  S = data.settings; PRESETS = data.presets; LTV = data.localTv; IND = data.industries; INTL = data.intl; STATUS = data.status || {}; VERSION = data.version;
  showMaster(S.active !== false);
  $('.brand-sub').textContent = `Breaking News feeds · v${data.version}`;

  $$('.lang-select').forEach(sel => {
    const opts = Object.entries(LANGS).filter(([k]) => !(sel.classList.contains('no-auto') && k === 'auto'));
    sel.replaceChildren(...opts.map(([k, v]) => el('option', { value: k }, v)));
  });

  renderEnabled();
  renderCatalog();
  initDisplay();
  initTranslation();
  initAlerts();
  initDemo();
  initUpdates();
  initIntl();
  initWeather(data.nws);
  initLocalTv();
  initIndustries();
  initStatus();
  pushPreview();

  bridge.onStatus(st => { STATUS = st; renderEnabled(); renderStatus(); renderLocalTv(); renderWeather(); });
  bridge.onSettingsChanged(next => {
    // Only the live switches: don't overwrite what's being typed here.
    S.active = next.active; S.paused = next.paused; S.hidden = next.hidden;
    S.display.onlyNew = next.display.onlyNew; S.display.collapsed = next.display.collapsed;
    showMaster(S.active !== false); $('#onlyNew').checked = !!S.display.onlyNew; $('#alwaysOnTop').checked = S.display.alwaysOnTop !== false;
    refreshInfo();
  });
}

}

// Download a text file (Save results…) from the browser.
function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' }));
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  return { ok: true, file: name };
}

class HATickerSecPanel extends HTMLElement {
  set hass(h) {
    this._hass = h;
    if (window.hatickersecClient) window.hatickersecClient.setHass(h);
    if (this.menu) this.menu.hass = h;
    if (!this.started) this.start();
  }
  set narrow(n) {
    this._narrow = n;
    this.toggleAttribute('narrow', !!n);
    if (this.menu) this.menu.narrow = n;
  }
  set panel(p) { this._panel = p; }

  async start() {
    this.started = true;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${STYLE}</style><div class="topbar"><span class="mb"></span><span class="t">HATickerSec</span></div>${BODY}`;
    this.menu = document.createElement('ha-menu-button');
    this.menu.hass = this._hass; this.menu.narrow = this._narrow;
    root.querySelector('.mb').appendChild(this.menu);
    const ws = msg => this._hass.callWS(msg);
    const safe = p => p.catch(e => ({ ok: false, error: e.message || String(e) }));
    // Callbacks the Settings page registers for live updates.
    const on = { status: [], settings: [], update: [], localTv: [], industries: [], intl: [] };
    const listen = k => cb => { on[k].push(cb); };
    const stamp = () => new Date().toISOString().slice(0, 10);
    // The same calls as the PC app's window.news bridge, over Home Assistant's websocket.
    const news = {
      getSettings: () => ws({ type: 'hatickersec/settings/get' }),
      saveSettings: s => ws({ type: 'hatickersec/settings/save', settings: s }),
      testFeed: url => safe(ws({ type: 'hatickersec/feed_test', url })),
      demo: kind => safe(ws({ type: 'hatickersec/demo', kind })),
      testAlert: kind => safe(ws({ type: 'hatickersec/alert_test', kind })),
      testTranslate: cfg => safe(ws({ type: 'hatickersec/translate_test', cfg })),
      refresh: () => ws({ type: 'hatickersec/refresh' }),
      setActive: on => ws({ type: 'hatickersec/set_active', on }),
      getUpdateState: () => ws({ type: 'hatickersec/update/state' }),
      checkUpdate: () => ws({ type: 'hatickersec/update/check' }),
      installUpdate: () => ws({ type: 'hatickersec/update/install' }),
      listVersions: () => safe(ws({ type: 'hatickersec/update/versions' })),
      whatsNew: () => ws({ type: 'hatickersec/update/whats_new' }).catch(() => null),
      installVersion: version => safe(ws({ type: 'hatickersec/update/install_version', version })),
      resumeUpdates: () => ws({ type: 'hatickersec/update/resume' }),
      statusInfo: () => ws({ type: 'hatickersec/status/info' }),
      statusAction: what => ws({ type: 'hatickersec/status/action', what }),
      openLink: url => { if (/^https:\/\//.test(url || '')) window.open(url, '_blank', 'noopener'); },
      sendFeedback: () => window.open('https://github.com/Degederon/HATickerSec/issues', '_blank', 'noopener'),
      openNotifySettings: () => {},
      openDashboard: () => { history.pushState(null, '', '/breaking-news/news'); window.dispatchEvent(new CustomEvent('location-changed')); },
      exportLocalTv: csv => download(`HATickerSec Local TV test ${stamp()}.csv`, csv),
      exportResults: (csv, what) => download(`HATickerSec ${String(what || 'feed').replace(/[^\w &-]/g, '').slice(0, 40)} test ${stamp()}.csv`, csv),
      onStatus: listen('status'), onSettingsChanged: listen('settings'), onUpdateState: listen('update'),
      onLocalTvList: listen('localTv'), onIndustriesList: listen('industries'), onIntlList: listen('intl')
    };
    try {
      await initSettings(root, news);
    } catch (err) {
      root.querySelector('main').innerHTML = `<div class="glass card"><h2>HATickerSec isn’t ready</h2><p class="muted">${(err && (err.message || err.code)) || err}</p></div>`;
      return;
    }
    const fire = (k, v) => on[k].forEach(cb => { try { cb(v); } catch (e) { console.error('HATickerSec panel', e); } });
    this.unsub = await this._hass.connection.subscribeMessage(m => {
      if (m.kind === 'status') fire('status', m.status);
      else if (m.kind === 'settings') fire('settings', m.settings);
      else if (m.kind === 'update') fire('update', m.state);
      else if (m.kind === 'catalog') fire(m.name, m.data);
    }, { type: 'hatickersec/subscribe' });
  }

  disconnectedCallback() { if (this.unsub) { this.unsub(); this.unsub = null; } this.started = false; if (this.shadowRoot) this.shadowRoot.innerHTML = ''; }
  connectedCallback() { if (this._hass && !this.started && !this.shadowRoot) this.start(); }
}
customElements.get('hatickersec-panel') || customElements.define('hatickersec-panel', HATickerSecPanel);
})();
