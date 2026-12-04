// Generic, data-free 3D Orbital War Room renderer for T3 Code inline cards.
// Zero project data, zero secrets, pure DOM APIs only.
// Loaded by thin-loader HTML via immutable CDN URL (e.g., jsDelivr pinned to commit SHA).

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const NS = 'http://www.w3.org/2000/svg';

const CSS = `
*,*::before,*::after{box-sizing:border-box}
button,input{touch-action:manipulation}
html,body{margin:0;padding:0;font-family:var(--font-sans,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang TC","Noto Sans TC",sans-serif);color:var(--foreground,#e8ecf1);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}
.w{width:100%;display:flex;flex-direction:column;gap:8px}
.tb{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding:8px 10px;border-radius:var(--radius,12px);background:var(--card,rgba(255,255,255,.04));border:1px solid var(--border,rgba(255,255,255,.1))}
.tabs{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
.ab{appearance:none;border:1px solid var(--border,rgba(255,255,255,.14));background:var(--secondary,rgba(255,255,255,.05));color:var(--foreground,#e2e8f0);font-size:11.5px;font-weight:600;padding:5px 10px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:.15s}
.ab:hover,.ab.on{border-color:var(--primary,#38bdf8)}
.ab.on{background:color-mix(in srgb,var(--primary,#38bdf8) 20%,transparent);color:#fff}
.ab.al{border-color:rgba(251,191,36,.55)}
.ab.al.on{background:rgba(245,158,11,.22);border-color:#fbbf24;color:#fde68a}
.ab.dec{border-color:rgba(232,121,249,.78);background:rgba(217,70,239,.14);color:#f5d0fe}
.ab.dec.on{background:rgba(217,70,239,.28);border-color:#e879f9;color:#fdf4ff;box-shadow:0 0 12px rgba(232,121,249,.36)}
.tm{font-size:10.5px;color:var(--muted-foreground,#94a3b8);font-family:var(--font-mono,monospace);white-space:nowrap}
.tm.dec{color:#f0abfc;font-weight:700}
.dot{width:7px;height:7px;border-radius:50%;display:inline-block;flex-shrink:0}
.sp{display:grid;grid-template-columns:minmax(0,1.52fr) minmax(240px,1fr);gap:10px;align-items:stretch}
.wr{position:relative;width:100%;height:440px;border-radius:var(--radius,12px);border:1px solid var(--border,rgba(255,255,255,.12));background:radial-gradient(circle at 50% 45%,#102646 0%,#090e1a 62%,#050810 100%);overflow:hidden;touch-action:none;user-select:none}
#cv{width:100%;height:440px;display:block;cursor:grab}
#cv:active{cursor:grabbing}
.f2{position:absolute;inset:0;display:none;align-items:center;justify-content:center;padding:12px}
.wr.m2 #cv,.wr.m2 .pl{display:none}
.wr.m2 .f2{display:flex}
.wr.no3 .c3{display:none}
.pl{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.hp{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;cursor:pointer;display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(9,14,26,.88);border:1px solid rgba(148,163,184,.38);color:#f1f5f9;backdrop-filter:blur(8px);white-space:nowrap}
.hp:hover,.hp.on{border-color:#38bdf8;box-shadow:0 0 12px rgba(56,189,248,.48)}
.hp.al{border-color:rgba(251,191,36,.92);box-shadow:0 0 14px rgba(251,191,36,.4)}
.hp.dec{border-color:rgba(232,121,249,.95);box-shadow:0 0 16px rgba(232,121,249,.55);color:#fdf4ff}
.hp.ms{font-size:9.5px;padding:2px 6px;font-weight:600;background:rgba(9,14,26,.72);color:#94a3b8;border-color:rgba(148,163,184,.22);opacity:.85}
.zc{position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:5px;z-index:200}
.zb{appearance:none;width:32px;height:32px;border-radius:8px;border:1px solid rgba(148,163,184,.32);background:rgba(9,14,26,.86);color:#e2e8f0;font-size:14px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;backdrop-filter:blur(8px);line-height:1}
.zb:hover{border-color:#38bdf8;color:#38bdf8}
.zb.sm{font-size:10px}
.cp{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:5px;z-index:200}
.cb{appearance:none;border:1px solid rgba(148,163,184,.28);background:rgba(9,14,26,.82);color:#cbd5e1;font-size:10.5px;font-weight:600;padding:5px 9px;border-radius:7px;cursor:pointer;backdrop-filter:blur(8px)}
.cb:hover,.cb.on{border-color:#38bdf8;color:#38bdf8;background:rgba(14,116,144,.26)}
.zr{position:absolute;left:10px;top:10px;font-size:10px;color:#94a3b8;background:rgba(9,14,26,.78);border:1px solid rgba(148,163,184,.2);padding:3px 8px;border-radius:999px;pointer-events:none;z-index:200}
.sd{height:440px;border-radius:var(--radius,12px);background:var(--card,rgba(255,255,255,.04));border:1px solid var(--border,rgba(255,255,255,.11));padding:10px;display:flex;flex-direction:column;gap:8px;overflow:hidden}
.ac{padding:9px 10px;border-radius:10px;background:var(--secondary,rgba(255,255,255,.04));border:1px solid var(--border,rgba(255,255,255,.09));display:flex;flex-direction:column;gap:5px;flex-shrink:0}
.ah{display:flex;align-items:center;justify-content:space-between;gap:6px}
.an{font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px}
.bg{font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(56,189,248,.16);color:#7dd3fc;white-space:nowrap}
.bg.warn{background:rgba(245,158,11,.2);color:#fbbf24}
.bg.decision{background:rgba(217,70,239,.24);color:#f0abfc;border:1px solid rgba(232,121,249,.45)}
.bg.danger{background:rgba(239,68,68,.2);color:#fca5a5}
.ad{font-size:12px;color:var(--muted-foreground,#cbd5e1);line-height:1.45;word-break:break-word}
.ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.qa{appearance:none;border:1px solid var(--border,rgba(255,255,255,.16));background:var(--card,rgba(15,23,42,.7));color:var(--foreground,#f1f5f9);font-size:11.5px;font-weight:600;padding:6px 10px;border-radius:7px;cursor:pointer}
.qa:hover{border-color:var(--primary,#38bdf8)}
.qa.pr{border-color:rgba(74,222,128,.55);background:rgba(34,197,94,.16);color:#4ade80}
.cx{flex:1;min-height:76px;border-radius:9px;background:var(--code-background,rgba(0,0,0,.22));border:1px solid var(--border,rgba(255,255,255,.08));padding:7px;display:flex;flex-direction:column;gap:5px;overflow-y:auto}
.bb{padding:6px 8px;border-radius:8px;font-size:11.5px;line-height:1.45;display:flex;justify-content:space-between;align-items:flex-start;gap:6px;word-break:break-word}
.bb.s{background:rgba(56,189,248,.11);border:1px solid rgba(56,189,248,.25);color:#cbd5e1}
.bb.d{background:rgba(217,70,239,.16);border:1px solid rgba(232,121,249,.58);color:#fdf4ff}
.bb.d strong{color:#f0abfc}
.bb.u{background:rgba(245,158,11,.14);border:1px solid rgba(251,191,36,.35);color:#fef3c7}
.bb.w{background:rgba(239,68,68,.12);border:1px solid rgba(248,113,113,.32);color:#fecaca}
.bx{appearance:none;border:none;background:transparent;color:#94a3b8;font-size:14px;cursor:pointer;padding:0 2px;line-height:1}
.cf{display:flex;flex-direction:column;gap:5px;flex-shrink:0}
.cr{display:flex;gap:6px}
.ci{flex:1;min-width:0;padding:8px 10px;border-radius:8px;border:1px solid var(--border,rgba(255,255,255,.16));background:var(--code-background,rgba(0,0,0,.3));color:var(--foreground,#f8fafc);font-size:14px;outline:none}
.ci:focus{border-color:var(--ring,#38bdf8)}
.bs{appearance:none;border:none;background:var(--primary,#38bdf8);color:var(--primary-foreground,#09111f);font-size:12px;font-weight:700;padding:8px 12px;border-radius:8px;cursor:pointer;white-space:nowrap}
.bs.ok{background:var(--success,#22c55e);color:#052e16}
.dn{font-size:10.5px;color:var(--muted-foreground,#94a3b8);line-height:1.35;display:flex;justify-content:space-between;align-items:center;gap:6px}
.dn.ok{color:#4ade80;font-weight:600}
.mt{font-size:10px;padding:1px 6px;border-radius:999px;background:rgba(56,189,248,.16);color:#7dd3fc;white-space:nowrap}
.ft{font-size:10.5px;color:var(--muted-foreground,#64748b);display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;padding:0 2px}
@media(max-width:580px){.sp{grid-template-columns:1fr;gap:8px}.wr,#cv{height:250px}.sd{height:auto;padding:9px;gap:7px}.cx{max-height:92px;min-height:48px}.tb{padding:7px 9px}.ft{display:none}}
`;

const safeColor = (c, fb = '#38bdf8') =>
  /^#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/.test(c || '') ? c : fb;

function el(tag, cls, txt) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt != null) n.textContent = String(txt);
  return n;
}

function mkDot(c) {
  const d = el('span', 'dot');
  d.style.background = safeColor(c);
  return d;
}

function se(tag, attrs) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, String(v));
  return n;
}

function injectStyles() {
  if (document.getElementById('warroom-renderer-css')) return;
  const st = document.createElement('style');
  st.id = 'warroom-renderer-css';
  st.textContent = CSS;
  document.head.appendChild(st);
}

export async function mountWarroom(root, D) {
  if (!root || !D || typeof D !== 'object') return () => {};
  if (typeof root.__warroomCleanup === 'function') {
    try { root.__warroomCleanup(); } catch {}
  }
  let aborted = false;
  let cleanup = () => { aborted = true; };
  root.__warroomCleanup = cleanup;
  injectStyles();

  const w = el('div', 'w');
  const tb = el('div', 'tb');
  const tabsEl = el('div', 'tabs');
  const tmEl = el('span', 'tm');
  tb.append(tabsEl, tmEl);

  const sp = el('div', 'sp');
  const wr = el('div', 'wr m2 no3');
  const cv = el('canvas');
  cv.id = 'cv';
  const pl = el('div', 'pl');
  const f2 = el('div', 'f2');
  const zr = el('div', 'zr c3', '滾輪 / 雙指縮放 · 100%');

  const zc = el('div', 'zc c3');
  const zi = el('button', 'zb', '＋'); zi.type = 'button';
  const zo = el('button', 'zb', '－'); zo.type = 'button';
  const zr0 = el('button', 'zb', '↺'); zr0.type = 'button';
  const b2d = el('button', 'zb sm', '2D'); b2d.type = 'button';
  zc.append(zi, zo, zr0, b2d);

  const cpWrap = el('div', 'cp c3');
  const camDefs = [
    ['ov', '全局星環', true],
    ['pp', '交接流向', false],
    ['ms', '里程碑外環', false],
  ];
  const camBtns = camDefs.map(([code, label, on]) => {
    const b = el('button', 'cb' + (on ? ' on' : ''), label);
    b.type = 'button';
    b.dataset.c = code;
    cpWrap.appendChild(b);
    return b;
  });
  wr.append(cv, pl, f2, zr, zc, cpWrap);

  const sd = el('div', 'sd');
  const ac = el('div', 'ac');
  const ah = el('div', 'ah');
  const an = el('div', 'an');
  const ab = el('span', 'bg');
  ah.append(an, ab);
  const ad = el('div', 'ad');
  const ch = el('div', 'ch');
  ac.append(ah, ad, ch);

  const cxBox = el('div', 'cx');
  const cf = el('form', 'cf');
  const cr = el('div', 'cr');
  const ci = el('input', 'ci');
  ci.type = 'text';
  ci.placeholder = '輸入指令或點上方快捷鈕…';
  const bs = el('button', 'bs', '複製');
  bs.type = 'submit';
  cr.append(ci, bs);

  const dn = el('div', 'dn');
  const ds = el('span', '', '點快捷鈕立即複製，貼進下方送出');
  const mtTag = el('span', 'mt', '極速 3D');
  dn.append(ds, mtTag);
  cf.append(cr, dn);
  sd.append(ac, cxBox, cf);
  sp.append(wr, sd);

  const ft = el('div', 'ft');
  const fs = el('span');
  const fm = el('span');
  ft.append(fs, fm);
  w.append(tb, sp, ft);
  root.replaceChildren(w);

  let sel = D.defaultFocus || 'core';
  let onSelect3D = () => {};

  function bb(kind, head, body, codeTxt) {
    const d = el('div', 'bb ' + kind);
    const span = el('span');
    if (head) {
      span.append(el('strong', '', head));
      if (body) span.append(document.createTextNode('：' + body));
    } else if (body) {
      span.append(document.createTextNode(body));
    }
    if (codeTxt) {
      span.append(el('br'), document.createTextNode('建議：'), el('code', '', codeTxt));
    }
    const x = el('button', 'bx', '×');
    x.type = 'button';
    x.onclick = () => d.remove();
    d.append(span, x);
    cxBox.appendChild(d);
    cxBox.scrollTop = cxBox.scrollHeight;
  }

  async function copyCmd(t, nm) {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(t);
        ok = true;
      }
    } catch {}
    if (!ok) {
      const a = el('textarea');
      a.value = t;
      a.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(a);
      a.select();
      try { ok = !!document.execCommand('copy'); } catch {}
      a.remove();
    }
    ci.value = t;
    if (ok) {
      bb('u', '已複製 → ' + nm, t);
      bs.textContent = '已複製 ✓';
      bs.classList.add('ok');
      dn.classList.add('ok');
      ds.textContent = '✓ 已複製！貼到下方聊天框送出';
      setTimeout(() => {
        bs.textContent = '複製';
        bs.classList.remove('ok');
        dn.classList.remove('ok');
      }, 2000);
    } else {
      ci.focus();
      ci.select();
      bb('w', '請手動複製', t);
      ds.textContent = '瀏覽器限制剪貼簿，已反白輸入框請手動複製';
    }
  }

  function findNode(id) {
    if (id === 'core') return D.core;
    const s = (D.seats || []).find(x => x.id === id);
    if (s) return s;
    const m = (D.milestones || []).find(x => x.id === id);
    if (!m) return D.core;
    return {
      id: m.id,
      name: m.name,
      badge:
        m.status === 'active' ? '目前里程碑'
        : m.status === 'done' ? '已完成'
        : m.status === 'danger' ? '失敗／異常'
        : m.status === 'warn' ? '進行中'
        : '未開始',
      badgeType: m.status === 'danger' ? 'danger' : m.status === 'warn' ? 'warn' : 'info',
      color: m.color,
      summary: m.note,
      actions:
        D.decisions && D.decisions[0]
          ? [{ label: '✓ ' + D.decisions[0].command, cmd: D.decisions[0].command, primary: 1 }]
          : [],
    };
  }

  function selectNode(id, mv = 1) {
    sel = id;
    const x = findNode(id);
    if (!x) return;
    an.replaceChildren(mkDot(x.color), el('span', '', x.name || ''));
    ab.textContent = x.badge || '';
    ab.className = 'bg ' + (x.badgeType || '');
    ad.textContent = x.summary || '';
    ch.replaceChildren();
    (x.actions || []).forEach(a => {
      const b = el('button', 'qa' + (a.primary ? ' pr' : ''), a.label || '');
      b.type = 'button';
      b.onclick = () => copyCmd(a.cmd || '', x.name || '');
      ch.appendChild(b);
    });
    tabsEl.querySelectorAll('.ab').forEach(b => b.classList.toggle('on', b.dataset.a === id));
    pl.querySelectorAll('.hp').forEach(p => p.classList.toggle('on', p.dataset.n === id));
    onSelect3D(id, mv);
  }

  cf.onsubmit = e => {
    e.preventDefault();
    const v = ci.value.trim();
    if (v) copyCmd(v, (findNode(sel) && findNode(sel).name) || sel);
  };
  b2d.onclick = () => {
    const m = wr.classList.toggle('m2');
    b2d.textContent = m ? '3D' : '2D';
  };

  (D.seats || []).forEach(s => {
    const cls = s.badgeType === 'decision' ? ' dec' : (s.isAlert ? ' al' : '');
    const b = el('button', 'ab' + cls);
    b.type = 'button';
    b.dataset.a = s.id;
    b.append(mkDot(s.color), document.createTextNode(s.shortLabel || ''));
    b.onclick = () => selectNode(s.id, 1);
    tabsEl.appendChild(b);
  });
  const coreBtn = el('button', 'ab');
  coreBtn.type = 'button';
  coreBtn.dataset.a = 'core';
  coreBtn.append(mkDot('#38bdf8'), document.createTextNode((D.core && D.core.shortLabel) || ''));
  coreBtn.onclick = () => selectNode('core', 1);
  tabsEl.appendChild(coreBtn);

  const metaBits = [D.generatedAtTaipei || ''];
  if (D.siteVersion) metaBits.push('Site ' + D.siteVersion);
  metaBits.push(
    D.telemetryIncomplete ? '資料不完整' : D.pendingCount > 0 ? `${D.pendingCount} 待決` : '無待決'
  );
  tmEl.textContent = metaBits.filter(Boolean).join(' · ');
  tmEl.classList.toggle('dec', (D.pendingCount || 0) > 0);
  fs.textContent = '來源：' + (D.sources || []).join(' · ');
  fm.textContent = (D.project || '') + ' · 3D 戰情室';

  if ((D.decisions || []).length) {
    D.decisions.slice(0, 2).forEach(d => bb('d', '✋ 等你決定', d.title, d.command));
  }
  if ((D.diagnostics || []).length) {
    D.diagnostics.slice(0, 2).forEach(dg => bb('w', '⚠ 系統診斷', dg.title, dg.command));
  }
  if (!(D.decisions || []).length && !(D.diagnostics || []).length) {
    if ((D.recentEvents || []).length) {
      const ev = D.recentEvents[0];
      bb('s', '最新動態 ' + (ev.time || ''), (ev.text || '').slice(0, 95));
    } else {
      bb('s', '', '目前無待決定項目；點上方席位或直接輸入指令。');
    }
  }

  // 2D SVG fallback (visible immediately until WebGL succeeds)
  const cx0 = 180, cy0 = 115, r0 = 74;
  const pos2d = new Map([['core', { x: cx0, y: cy0 }]]);
  const svg = se('svg', { viewBox: '0 0 360 230', width: '100%', height: '100%' });
  svg.appendChild(
    se('ellipse', {
      cx: cx0, cy: cy0, rx: r0 * 1.45, ry: r0 * 0.9,
      fill: 'none', stroke: 'rgba(148,163,184,.25)', 'stroke-dasharray': '3 4',
    })
  );
  (D.seats || []).forEach(s => {
    pos2d.set(s.id, { x: cx0 + Math.cos(s.angle) * r0 * 1.45, y: cy0 + Math.sin(s.angle) * r0 * 0.9 });
  });
  (D.flows || []).forEach(f => {
    const pf = pos2d.get(f.from), pt = pos2d.get(f.to);
    if (pf && pt) {
      svg.appendChild(
        se('line', {
          x1: pf.x, y1: pf.y, x2: pt.x, y2: pt.y,
          stroke: safeColor(f.color), 'stroke-width': 2, 'stroke-dasharray': '4 3', opacity: 0.8,
        })
      );
    }
  });
  const cg = se('g', { style: 'cursor:pointer' });
  cg.onclick = () => selectNode('core', 1);
  cg.appendChild(se('circle', { cx: cx0, cy: cy0, r: 22, fill: 'rgba(56,189,248,.18)', stroke: '#38bdf8', 'stroke-width': 2 }));
  const ct = se('text', { x: cx0, y: cy0 + 4, 'text-anchor': 'middle', fill: '#f8fafc', 'font-size': 10, 'font-weight': 700 });
  ct.textContent = (D.core && D.core.shortLabel) || '';
  cg.appendChild(ct);
  svg.appendChild(cg);

  (D.seats || []).forEach(s => {
    const ps = pos2d.get(s.id);
    if (!ps) return;
    const g = se('g', { style: 'cursor:pointer' });
    g.onclick = () => selectNode(s.id, 1);
    g.appendChild(se('circle', { cx: ps.x, cy: ps.y, r: 14, fill: 'rgba(15,23,42,.88)', stroke: safeColor(s.color), 'stroke-width': 2.5 }));
    const t = se('text', { x: ps.x, y: ps.y + 25, 'text-anchor': 'middle', fill: '#e2e8f0', 'font-size': 10.5, 'font-weight': 700 });
    t.textContent = s.shortLabel || '';
    g.appendChild(t);
    svg.appendChild(g);
  });
  f2.replaceChildren(svg);
  selectNode(sel, 0);
  if (typeof window !== 'undefined') window.__WARROOM_MOUNTED = true;

  // 3D WebGL scene (registers resource cleanup immediately; switches out of 2D only after first render succeeds)
  let R = null, S = null, rafId = 0, disposed = false;
  let onWheel = null, cancelPointer = null, rz = null;
  cleanup = () => {
    if (disposed) return;
    disposed = true;
    aborted = true;
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    if (rz) window.removeEventListener('resize', rz);
    if (onWheel) cv.removeEventListener('wheel', onWheel);
    if (cancelPointer) cv.removeEventListener('lostpointercapture', cancelPointer);
    if (S) {
      try {
        S.traverse(obj => {
          if (obj.geometry && obj.geometry.dispose) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach(m => m && m.dispose && m.dispose());
            else if (obj.material.dispose) obj.material.dispose();
          }
        });
      } catch {}
    }
    if (R && R.dispose) {
      try { R.dispose(); } catch {}
    }
  };
  root.__warroomCleanup = cleanup;

  try {
    const T = await import(THREE_URL);
    if (aborted || !root.isConnected) return cleanup;
    const M = T.Mesh, SM = T.MeshStandardMaterial, BM = T.MeshBasicMaterial, V3 = T.Vector3;
    R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    S = new T.Scene();
    S.fog = new T.FogExp2(0x070c17, 0.02);
    const K = new T.PerspectiveCamera(42, 1, 0.1, 120);
    S.add(new T.AmbientLight(0x93c5fd, 0.88));
    const dl = new T.DirectionalLight(0xe0f2fe, 1.4); dl.position.set(6, 12, 8); S.add(dl);
    const plLight = new T.PointLight(0x38bdf8, 3, 24); plLight.position.set(0, 2.5, 0); S.add(plLight);

    const spPts = [];
    for (let i = 0; i < 120; i++) spPts.push((Math.random() - 0.5) * 30, Math.random() * 14 - 3, (Math.random() - 0.5) * 30);
    const sg = new T.BufferGeometry();
    sg.setAttribute('position', new T.Float32BufferAttribute(spPts, 3));
    S.add(new T.Points(sg, new T.PointsMaterial({ color: 0x64748b, size: 0.08, transparent: true, opacity: 0.6 })));

    const gr = new T.PolarGridHelper(5.8, 12, 5, 64, 0x234873, 0x122b4a);
    gr.position.y = -0.02;
    S.add(gr);

    [[2.84, 2.94, 80, 0x38bdf8, 0.5], [4.96, 5.05, 96, 0x94a3b8, 0.34]].forEach(([a, b, n, c, o]) => {
      const r = new M(new T.RingGeometry(a, b, n), new BM({ color: c, transparent: true, opacity: o, side: T.DoubleSide }));
      r.rotation.x = -Math.PI / 2;
      S.add(r);
    });

    const pk = [], pins = [], pods = [], pkts = [];
    const cams = new Map([['core', { y: 0.84, p: 0.58, d: 12.2, t: [0, 0, 0] }]]);
    const np = new Map([['core', new V3(0, 0.95, 0)]]);

    const cc = new M(new T.OctahedronGeometry(0.76, 1), new SM({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.92, roughness: 0.18, metalness: 0.7, flatShading: true }));
    cc.position.y = 0.95; cc.userData.n = 'core'; S.add(cc);
    const cs = new M(new T.IcosahedronGeometry(1.12, 0), new BM({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.34 }));
    cs.position.y = 0.95; S.add(cs);
    const chRing = new M(new T.TorusGeometry(1.26, 0.032, 12, 64), new BM({ color: 0x38bdf8, transparent: true, opacity: 0.7 }));
    chRing.rotation.x = Math.PI / 2.2; chRing.position.y = 0.95; S.add(chRing);
    const pd = new M(new T.CylinderGeometry(0.95, 1.2, 0.2, 32), new SM({ color: 0x0f172a, metalness: 0.65, roughness: 0.35 }));
    pd.position.y = 0.09; pd.userData.n = 'core'; S.add(pd);
    pk.push(cc, pd);

    function addPin(id, lb, co, cl = '', ms = 0) {
      const e = el('button', 'hp ' + cl);
      e.type = 'button';
      e.dataset.n = id;
      e.append(mkDot(co), el('span', '', String(lb || '')));
      e.onclick = v => { v.stopPropagation(); selectNode(id, 1); };
      pl.appendChild(e);
      return { id, e, ms };
    }

    pins.push({ ...addPin('core', (D.core && D.core.shortLabel) || '', '#38bdf8'), a: new V3(0, 2.24, 0) });

    (D.seats || []).forEach((s, i) => {
      const x = Math.cos(s.angle) * 2.9, z = Math.sin(s.angle) * 2.9;
      np.set(s.id, new V3(x, 0.68, z));
      const g = new T.Group(); g.position.set(x, 0, z);
      const co = new T.Color(safeColor(s.color));
      const a = new M(new T.CylinderGeometry(0.56, 0.68, 0.16, 6), new SM({ color: 0x111c30, metalness: 0.6, roughness: 0.35 }));
      a.position.y = 0.08; a.userData.n = s.id; g.add(a);
      const b = new M(new T.CylinderGeometry(0.14, 0.21, 0.52, 16), new SM({ color: co, emissive: co, emissiveIntensity: 0.55, transparent: true, opacity: 0.8 }));
      b.position.y = 0.38; b.userData.n = s.id; g.add(b);
      const crObj = new M(new T.OctahedronGeometry(0.32, 0), new SM({ color: co, emissive: co, emissiveIntensity: s.isAlert ? 1 : 0.55, roughness: 0.2, metalness: 0.4 }));
      crObj.position.y = 0.88; crObj.userData.n = s.id; g.add(crObj);
      const rg = new M(new T.TorusGeometry(0.55, 0.038, 12, 42), new BM({ color: co, transparent: true, opacity: s.isAlert ? 0.98 : 0.6 }));
      rg.rotation.x = Math.PI / 2; rg.position.y = 0.22; g.add(rg);
      S.add(g);
      pk.push(a, b, crObj);
      pods.push({ id: s.id, cr: crObj, rg, i, al: !!s.isAlert });
      const pinCls = s.badgeType === 'decision' ? 'dec' : (s.isAlert ? 'al' : '');
      pins.push({ ...addPin(s.id, s.shortLabel, s.color, pinCls), a: new V3(x, 1.46, z) });
      cams.set(s.id, { y: Math.atan2(x, z) + 0.35, p: 0.46, d: 7.6, t: [x * 0.55, 0.25, z * 0.55] });
    });

    (D.milestones || []).forEach(m => {
      const x = Math.cos(m.angle) * 5, z = Math.sin(m.angle) * 5;
      const co = new T.Color(safeColor(m.color, '#64748b'));
      const b = new M(
        new T.BoxGeometry(0.32, m.status === 'active' ? 0.65 : 0.3, 0.32),
        new SM({ color: co, emissive: co, emissiveIntensity: m.status === 'todo' ? 0.18 : 0.68, roughness: 0.3 })
      );
      b.position.set(x, m.status === 'active' ? 0.34 : 0.16, z);
      b.userData.n = m.id;
      S.add(b);
      pk.push(b);
      pins.push({ ...addPin(m.id, m.id, m.color, 'ms', 1), a: new V3(x, 0.84, z) });
    });

    (D.flows || []).forEach((f, i) => {
      const a = np.get(f.from), b = np.get(f.to);
      if (!a || !b) return;
      const md = a.clone().add(b).multiplyScalar(0.5); md.y += 1.3;
      const curve = new T.QuadraticBezierCurve3(a, md, b);
      const co = new T.Color(safeColor(f.color));
      S.add(new T.Line(new T.BufferGeometry().setFromPoints(curve.getPoints(32)), new T.LineBasicMaterial({ color: co, transparent: true, opacity: 0.78 })));
      for (let k = 0; k < 2; k++) {
        const p = new M(new T.SphereGeometry(0.1, 10, 10), new BM({ color: co }));
        S.add(p);
        pkts.push({ m: p, cv: curve, sp: 0.24 + i * 0.04, t: (i * 0.25 + k * 0.5 + 0.18) % 1 });
      }
    });

    const clampD = d => Math.max(4.2, Math.min(18.5, d));
    let U = { y: 0.84, p: 0.58, d: 12.2, tx: 0, ty: 0, tz: 0 };
    let G = { ...U }, ao = true, aid = D.defaultFocus || 'core';
    const uz = () => { zr.textContent = `滾輪 / 雙指縮放 · ${Math.round((12.2 / G.d) * 100)}%`; };
    const setGoal = c => {
      G.y = c.y; G.p = c.p; G.d = clampD(c.d);
      G.tx = c.t[0]; G.ty = c.t[1]; G.tz = c.t[2];
      ao = false; uz();
    };
    onSelect3D = (id, mv) => {
      aid = id;
      const cam = cams.get(id);
      if (mv && cam) {
        camBtns.forEach(b => b.classList.remove('on'));
        setGoal(cam);
      }
    };
    selectNode(sel, 0);

    const PR = {
      ov: { y: 0.84, p: 0.58, d: 12.2, t: [0, 0, 0], o: 1 },
      pp: { y: 1.72, p: 0.45, d: 8.4, t: [1, 0.2, 0.2], o: 0 },
      ms: { y: -0.45, p: 0.78, d: 14.8, t: [0, 0, 0], o: 1 },
    };
    camBtns.forEach(b => {
      b.onclick = () => {
        camBtns.forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        const p = PR[b.dataset.c];
        if (p) { setGoal(p); ao = !!p.o; }
      };
    });
    zi.onclick = () => { G.d = clampD(G.d * 0.82); ao = false; uz(); };
    zo.onclick = () => { G.d = clampD(G.d * 1.22); ao = false; uz(); };
    zr0.onclick = () => {
      setGoal(PR.ov); ao = true;
      camBtns.forEach(b => b.classList.toggle('on', b.dataset.c === 'ov'));
    };
    onWheel = e => {
      e.preventDefault();
      G.d = clampD(G.d * (e.deltaY > 0 ? 1.1 : 0.9));
      ao = false; uz();
    };
    cv.addEventListener('wheel', onWheel, { passive: false });

    const PT = new Map();
    let pd0 = null, mvFlag = false;
    const gpd = () => {
      const a = [...PT.values()];
      return a.length < 2 ? null : Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
    };
    cv.onpointerdown = e => {
      PT.set(e.pointerId, { x: e.clientX, y: e.clientY });
      mvFlag = false; ao = false;
      if (PT.size === 2) pd0 = gpd();
      cv.setPointerCapture(e.pointerId);
    };
    cv.onpointermove = e => {
      if (!PT.has(e.pointerId)) return;
      const p = PT.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y;
      PT.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (PT.size === 2) {
        const d = gpd();
        if (pd0 && d > 0) { G.d = clampD(G.d * (pd0 / d)); uz(); }
        pd0 = d; mvFlag = true;
        return;
      }
      if (Math.abs(dx) + Math.abs(dy) > 3) mvFlag = true;
      G.y -= dx * 0.008;
      G.p = Math.max(0.18, Math.min(1.26, G.p + dy * 0.006));
    };
    const endPointer = e => {
      if (PT.size === 1 && !mvFlag) {
        const r = cv.getBoundingClientRect();
        const rc = new T.Raycaster();
        rc.setFromCamera(
          new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1),
          K
        );
        const h = rc.intersectObjects(pk, false);
        if (h.length && h[0].object.userData.n) selectNode(h[0].object.userData.n, 1);
      }
      PT.delete(e.pointerId);
      if (PT.size < 2) pd0 = null;
    };
    cancelPointer = e => {
      PT.delete(e.pointerId);
      if (PT.size < 2) pd0 = null;
      mvFlag = true;
    };
    cv.onpointerup = endPointer;
    cv.onpointercancel = cancelPointer;
    cv.addEventListener('lostpointercapture', cancelPointer);

    rz = () => {
      const width = wr.clientWidth || 440, height = wr.clientHeight || 440;
      R.setSize(width, height, false);
      K.aspect = width / height;
      K.updateProjectionMatrix();
    };
    rz();
    window.addEventListener('resize', rz);
    uz();

    let t0 = performance.now();
    const tv = new V3();
    function fr(now, dt) {
      if (ao && !PT.size) G.y += dt * 0.14;
      const k = dt === 0 ? 1 : Math.min(1, dt * 6);
      ['y', 'p', 'd', 'tx', 'ty', 'tz'].forEach(f => { U[f] += (G[f] - U[f]) * k; });
      K.position.set(
        U.tx + Math.sin(U.y) * Math.cos(U.p) * U.d,
        U.ty + Math.sin(U.p) * U.d,
        U.tz + Math.cos(U.y) * Math.cos(U.p) * U.d
      );
      K.lookAt(U.tx, U.ty, U.tz);
      cc.rotation.y += dt * 0.5;
      cs.rotation.y -= dt * 0.25;
      chRing.rotation.z += dt * 0.4;
      pods.forEach(p => {
        p.cr.rotation.y += dt * 0.9;
        p.cr.position.y = 0.88 + Math.sin(now * 0.0025 + p.i) * 0.06;
        p.rg.scale.setScalar((aid === p.id ? 1.24 : 1) * (p.al ? 1 + Math.sin(now * 0.006) * 0.16 : 1));
      });
      pkts.forEach(p => {
        p.t = (p.t + dt * p.sp) % 1;
        p.cv.getPoint(p.t, p.m.position);
      });
      R.render(S, K);
      const width = wr.clientWidth || 440, height = wr.clientHeight || 440;
      pins.forEach(p => {
        tv.copy(p.a).project(K);
        const vis = tv.z > -1 && tv.z < 1;
        p.e.style.display = vis ? 'inline-flex' : 'none';
        if (!vis) return;
        p.e.style.left = Math.max(36, Math.min(width - 36, (tv.x * 0.5 + 0.5) * width)) + 'px';
        p.e.style.top = Math.max(40, Math.min(height - 40, (-tv.y * 0.5 + 0.5) * height)) + 'px';
        p.e.style.zIndex = String((p.ms ? 10 : 80) + Math.round((1 - tv.z) * 40));
      });
    }
    fr(t0, 0);
    if (aborted || !root.isConnected) { cleanup(); return cleanup; }
    wr.classList.remove('m2', 'no3');
    (function tk(n) {
      if (disposed) return;
      if (!root.isConnected) { cleanup(); return; }
      const dt = Math.min(0.05, (n - t0) / 1000);
      t0 = n;
      if (!document.hidden && !wr.classList.contains('m2')) fr(n, dt);
      rafId = requestAnimationFrame(tk);
    })(t0);
  } catch {
    wr.classList.add('m2', 'no3');
    pl.replaceChildren();
    cleanup();
  }
  return cleanup;
}

if (typeof window !== 'undefined' && typeof document !== 'undefined' && window.__WARROOM_DATA) {
  const autoRoot = document.getElementById('r');
  if (autoRoot) mountWarroom(autoRoot, window.__WARROOM_DATA);
}

export default mountWarroom;
