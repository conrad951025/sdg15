// 第二、三幕的場景：彎曲山路＋左右兩側的故事。這裡只負責「畫」，動畫在 scene.js
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent, text) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  // 外層 g 放位置，內層 g 給 GSAP 做動畫
  function item(parent, x, y, cls, s = 1) {
    const pos = el('g', { transform: `translate(${x} ${y}) scale(${s})` }, parent);
    return el('g', { class: cls }, pos);
  }
  const shape = (g, html) => (g.innerHTML = html, g);

  const PINE = '<rect x="-6" y="-26" width="12" height="28" fill="#6b4a2b"/><path d="M-34 -20 L0 -80 L34 -20Z" fill="#24663a"/><path d="M-26 -48 L0 -104 L26 -48Z" fill="#2f7d47"/>';
  const STUMP = '<rect x="-9" y="-11" width="18" height="13" fill="#7a5a35"/><ellipse cy="-11" rx="9" ry="3.500" fill="#d8b98a"/>';
  const CAT = '<path d="M22 -6 q30 2 26 -28" fill="none" stroke="#d69a45" stroke-width="8" stroke-linecap="round"/><ellipse cx="6" cy="-10" rx="26" ry="17" fill="#d69a45"/><path d="M-30 -38 L-28 -60 L-18 -48 L-8 -48 L2 -60 L4 -38 Q2 -21 -13 -20 Q-28 -21 -30 -38Z" fill="#d69a45"/><path d="M-17 -47 v9 M-10 -47 v9" stroke="#fff8ea" stroke-width="2.500"/><g fill="#1d1a14"><circle cx="-20" cy="-34" r="2.500"/><circle cx="-7" cy="-34" r="2.500"/></g><g fill="#5b3b16"><circle cy="-12" r="3"/><circle cx="13" cy="-16" r="3"/><circle cx="18" cy="-3" r="3"/></g>';
  const CAR = '<path d="M-42 -10 V-28 Q-40 -36 -28 -38 L-16 -54 H18 L30 -38 Q42 -36 42 -24 V-10Z" fill="#c0442e"/><path d="M-14 -39 L-8 -49 H14 L22 -39Z" fill="#cfe8f2"/><circle cx="-23" cy="-9" r="10" fill="#222"/><circle cx="23" cy="-9" r="10" fill="#222"/>';

  function sign(parent, id, title, note, color) {
    const g = el('g', { id }, parent);
    const inner = el('g', { class: 'sign' }, g);
    el('rect', { x: -112, y: -34, width: 224, height: 66, rx: 10, fill: '#fffdf4', stroke: color, 'stroke-width': 3 }, inner);
    el('text', { y: -6, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: color }, inner, title);
    el('text', { y: 20, 'text-anchor': 'middle', 'font-size': 15, fill: '#14301f' }, inner, note);
  }

  const worlds = [];
  function makeWorld(id, ground, verge) {
    const svg = document.getElementById(id);
    const land = el('path', { d: 'M-1500 95 Q-200 35 120 75 T620 65 T1100 70 T2500 65 V1400 H-1500Z', fill: ground }, svg);
    const road = el('g', {}, svg);
    const guide = el('path', { d: 'M0 87 C90 140 -120 240 0 330 S110 430 -20 520', fill: 'none' }, road);
    const len = guide.getTotalLength();
    const pts = [];  // [x, y, 路面半寬, 路肩寬]
    for (let i = 0; i <= 80; i++) {
      const t = i / 80, p = guide.getPointAtLength(t * len);
      const far = Math.min(1, t / 0.18);   // 遠端收成尖角，消失在地平線
      pts.push([p.x, p.y, (8 + t * 72) * far, 7 * far]);
    }
    // 近端順著原本的方向往外延伸，讓柏油路鋪出畫面底部
    for (let k = 1; k <= 12; k++) pts.push([-20 - k * 30, 520 + k * 21, 80 + k * 5, 7]);
    const ribbon = extra => 'M' + pts.map(([x, y, w, v]) => `${x - w - v * extra} ${y}`).join(' L') +
      ' L' + pts.slice().reverse().map(([x, y, w, v]) => `${x + w + v * extra} ${y}`).join(' L') + 'Z';
    el('path', { d: ribbon(1), fill: verge }, road);
    el('path', { d: ribbon(0), fill: '#57534d' }, road);
    const mid = pts.slice(6).map(([x, y]) => `${x} ${y}`);
    el('path', { class: 'lane', d: 'M' + mid.join(' L'), fill: 'none', stroke: '#fff3c4', 'stroke-width': 5, 'stroke-dasharray': '20 18' }, road);
    const left = el('g', {}, svg), right = el('g', {}, svg);
    const onRoad = el('g', {}, svg);
    const signs = el('g', {}, svg);
    const w = { svg, land, road, onRoad, guide, len, left, right, signs };
    worlds.push(w);
    return w;
  }

  // 讓某個東西停在山路的 t 位置（0 遠處 → 1 近處）
  function place(w, node, t, dx = 0) {
    const q = w.guide.getPointAtLength(Math.max(0, Math.min(1, t)) * w.len);
    const past = Math.max(0, t - 1);  // 超過 1 就沿著延伸路段開出畫面
    const p = { x: q.x - past * 330, y: q.y + past * 231 };
    node.setAttribute('transform', `translate(${p.x + dx * (0.3 + t)} ${p.y}) scale(${0.3 + t * 0.85})`);
  }

  // ── 第二幕：左邊砍樹、右邊工廠 ──
  const w2 = makeWorld('world2', '#a47f4c', '#8a6a3f');
  [[40,225,.8],[150,215,.7],[255,235,.8],[95,305,1.1],[230,330,1.1],[40,400,1.35],[170,440,1.5]].forEach(([x, y, s], i) => {
    shape(item(w2.left, x, y, '', s), STUMP);
    shape(item(w2.left, x, y, i === 6 ? '' : 'felled', s), i === 6 ? '' : PINE);
  });
  shape(item(w2.left, 262, 440, 'digger'), '<g transform="scale(-1 1)"><rect x="-30" y="-62" width="74" height="36" rx="5" fill="#e6a817"/><rect x="6" y="-94" width="34" height="34" fill="#e6a817"/><rect x="13" y="-87" width="22" height="18" fill="#cfe8f2"/><path d="M-30 -48 L-72 -56 L-84 -14 L-62 -14 L-58 -40 L-30 -34Z" fill="#6d6458"/><rect x="-38" y="-28" width="92" height="26" rx="13" fill="#3b342c"/></g>');
  shape(item(w2.left, 70, 488, 'logs'), '<g fill="#7a5a35"><rect x="-40" y="-16" width="96" height="18" rx="9"/><rect x="-26" y="-32" width="80" height="18" rx="9"/></g><g fill="#d8b98a"><circle cx="-31" cy="-7" r="8"/><circle cx="-17" cy="-23" r="8"/></g>');
  shape(item(w2.right, 830, 390, 'factory', 1.15), '<g fill="#6d6458"><path d="M-120 0 V-90 L-70 -60 V-90 L-20 -60 V-90 L30 -60 V0Z"/><rect x="40" y="-190" width="34" height="190"/><rect x="92" y="-150" width="28" height="150"/></g><g fill="#ffd36a"><rect x="-104" y="-36" width="20" height="18"/><rect x="-58" y="-36" width="20" height="18"/><rect x="-12" y="-36" width="20" height="18"/></g>');
  [[897,160,16],[915,125,22],[945,92,28],[945,195,14],[968,168,20]].forEach(([x, y, r]) => el('circle', { r, fill: '#8d867b', opacity: .85 }, item(w2.right, x, y, 'smoke')));
  shape(item(w2.right, 810, 482, 'paper'), '<g fill="#fff" stroke="#8a7f6c" stroke-width="2"><path d="M-44 0 l8 -20 84 6 -6 14z"/><path d="M-30 -18 l4 -18 72 -4 6 18z"/><circle cx="4" cy="-52" r="17"/></g>');
  const car2 = el('g', {}, w2.onRoad); car2.innerHTML = CAR;
  const cat2 = el('g', {}, w2.onRoad); cat2.innerHTML = CAT;
  sign(w2.signs, 's2a', '森林被砍伐', '全球每年約 1,090 萬公頃', '#8a3f17');
  sign(w2.signs, 's2b', '工廠與紙張浪費', '碳足跡間接衝擊棲地', '#4d463d');
  sign(w2.signs, 's2c', '路殺危機！', '石虎過馬路時最危險', '#b3321c');

  // ── 第三幕：左邊種樹、右邊友善農田 ──
  const w3 = makeWorld('world3', '#7fa548', '#c9b878');
  [[40,225,.8],[150,215,.7],[255,235,.8],[95,305,1.1],[230,330,1.1],[40,400,1.35],[170,440,1.5],[270,495,1.3]].forEach(([x, y, s]) => {
    el('ellipse', { rx: 22 * s, ry: 6 * s, fill: '#6b4a2b' }, item(w3.left, x, y, 'soil'));
    shape(item(w3.left, x, y, 'grow', s), PINE);
  });
  const fields = [];
  for (let row = 0; row < 4; row++) {
    const y = 270 + row * 70;
    const soil = el('path', { stroke: '#8a6a3f', 'stroke-width': 14, 'stroke-linecap': 'round' }, w3.right);
    const plants = [];
    for (let i = 0; i < 6; i++) plants.push(shape(item(w3.right, 675 + i * 54, y, 'crop', 0.7 + row * 0.15), '<path d="M0 0 V-24" stroke="#3f7a2a" stroke-width="5"/><ellipse cx="-9" cy="-24" rx="11" ry="6" fill="#8fd04f" transform="rotate(30 -9 -24)"/><ellipse cx="9" cy="-28" rx="11" ry="6" fill="#8fd04f" transform="rotate(-30 9 -28)"/>').parentNode);
    fields.push({ y, soil, plants, scale: 0.7 + row * 0.15 });
  }
  shape(item(el('g', { id: 'slowSpot' }, w3.onRoad), 0, 0, 'slow'), '<path d="M0 0 V-50" stroke="#5d564a" stroke-width="8"/><path d="M0 -112 L40 -44 H-40Z" fill="#ffd33d" stroke="#222" stroke-width="5" stroke-linejoin="round"/><text y="-56" text-anchor="middle" font-size="24" font-weight="700">慢</text>');
  const car3 = el('g', {}, w3.onRoad); car3.innerHTML = CAR.replace('#c0442e', '#2f7d9a');
  const walker = el('g', {}, w3.onRoad);
  walker.innerHTML = '<circle cy="-86" r="13" fill="#f1c7a0"/><path d="M-13 -72 H13 L17 -34 H-17Z" fill="#e07b39"/><path d="M-8 -34 L-12 0 M8 -34 L12 0" stroke="#2c3e50" stroke-width="8" stroke-linecap="round"/><path d="M16 -54 h28 l4 34 h-36z" fill="#2f7d47" stroke="#fff" stroke-width="2"/><path d="M22 -54 q8 -18 16 0" fill="none" stroke="#2a5c38" stroke-width="3"/>';
  const cat3 = el('g', {}, w3.onRoad); cat3.innerHTML = CAT;
  sign(w3.signs, 's3a', '種下樹苗', '選 FSC 認證永續紙品', '#1f6b3a');
  sign(w3.signs, 's3b', '友善農作', '買石虎友善農產品', '#4f6b16');
  sign(w3.signs, 's3c', '減速慢行', '讓石虎安全過馬路', '#9a5a00');
  sign(w3.signs, 's3d', '自備購物袋', '少用一次性塑膠與紙袋', '#b35a1c');

  // 寬螢幕與手機用不同構圖
  // 停在山路旁邊（side：-1 左側、1 右側；gap：物件半寬；height：物件高度）
  // 路是彎的，所以要檢查物件從腳到頭的整段路緣，才不會壓到馬路
  function beside(w, node, t, side, gap, height) {
    const at = u => w.guide.getPointAtLength(u * w.len);
    const p = at(t), s = 0.3 + t * 0.85, top = p.y - height * s / 1.1;
    let edge = -Infinity;
    for (let u = 0; u <= 1; u += 0.02) {
      const q = at(u);
      if (q.y >= top && q.y <= p.y + 6) edge = Math.max(edge, side * q.x + 8 + u * 72);
    }
    node.setAttribute('transform', `translate(${side * (edge + 8 + gap * s)} ${p.y}) scale(${s})`);
  }
  beside(w3, document.getElementById('slowSpot'), .55, -1, 40, 112);

  // 農田每一排都從山路右側路緣外才開始，任何螢幕寬度都不會種到馬路上
  function plantFields(m) {
    const scale = m ? 0.62 : 1, dx = m ? -108 : 0, dy = m ? 170 : 0;  // 右側群組的縮放與位移
    const end = m ? 955 : 985;
    fields.forEach(f => {
      let edge = 0;  // 這一排高度範圍內，山路最右邊到哪裡
      for (let u = 0; u <= 1; u += 0.01) {
        const q = w3.guide.getPointAtLength(u * w3.len);
        const x = (m ? 250 : 500) + q.x + 8 + u * 72 + 7;
        const y = m ? 65 + q.y * 1.15 : q.y;
        const rowY = dy + f.y * scale;
        if (y >= rowY - 45 * f.scale * scale && y <= rowY + 10) edge = Math.max(edge, x);
      }
      const start = Math.max(660, (edge + 14 - dx) / scale);
      f.soil.setAttribute('d', `M${start} ${f.y} H${end + 12}`);
      const gap = (end - start - 20) / (f.plants.length - 1);
      f.plants.forEach((node, i) => node.setAttribute('transform',
        `translate(${start + 12 + i * gap} ${f.y}) scale(${f.scale * Math.min(1, gap / 40)})`));
    });
  }

  const narrow = window.matchMedia('(max-width: 700px)');
  function layout() {
    const m = narrow.matches;
    worlds.forEach(w => {
      // 讓地平線剛好對上山路盡頭：量出路中央那一點的地面高度，再把整塊土地移過去
      const far = w.guide.getPointAtLength(0);
      const tipX = m ? 250 : 500, tipY = m ? 65 + far.y * 1.15 : far.y;
      let lo = 0, hi = w.land.getTotalLength() / 2;
      for (let i = 0; i < 30; i++) {
        const mid = (lo + hi) / 2;
        w.land.getPointAtLength(mid).x < tipX ? (lo = mid) : (hi = mid);
      }
      // 加 3 讓路的尖端稍微收進土地裡，不會懸在天空
      w.land.setAttribute('transform', `translate(0 ${tipY - w.land.getPointAtLength(lo).y - 3})`);
      w.svg.setAttribute('viewBox', m ? '0 0 500 640' : '0 0 1000 520');
      w.road.setAttribute('transform', m ? 'translate(250 65) scale(1 1.15)' : 'translate(500 0)');
      w.onRoad.setAttribute('transform', w.road.getAttribute('transform'));
      w.left.setAttribute('transform', m ? 'translate(-6 230) scale(.62)' : '');
      w.right.setAttribute('transform', m ? `translate(-108 ${w === w3 ? 170 : 230}) scale(.62)` : '');
    });
    plantFields(m);
    const spots = m
      ? { s2a: [122, 55], s2b: [378, 55], s2c: [250, 124], s3a: [122, 60], s3b: [378, 60], s3c: [122, 145], s3d: [378, 145] }
      : { s2a: [150, 70], s2b: [770, 75], s2c: [405, 70], s3a: [130, 70], s3b: [850, 160], s3c: [375, 70], s3d: [670, 70] };
    for (const id in spots) document.getElementById(id).setAttribute('transform', `translate(${spots[id]})`);
  }
  layout();
  narrow.addEventListener('change', layout);

  // 路上角色的預設位置（沒有動畫時就停在這裡）
  place(w2, car2, .4); place(w2, cat2, .8);
  place(w3, car3, .25); beside(w3, walker, .9, 1, 22, 100); place(w3, cat3, .6, -30);
  window.WORLD = { place, beside, w2, w3, car2, cat2, car3, walker, cat3 };
})();
