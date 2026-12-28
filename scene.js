// 第一到三幕：用捲動進度控制森林的變化
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    parent.appendChild(node);
    return node;
  };

  // 樹的位置 [x, 地面 y, 縮放]
  const spots = [[40,530,.9],[120,590,1.2],[215,515,.8],[300,600,1],[390,540,.9],[460,625,1.15],
                 [700,545,1],[775,615,1.25],[860,520,.85],[940,590,1.1],[1040,525,.95],[1130,605,1.2]];
  spots.sort((a, b) => a[1] - b[1]);

  function tree(layer, [x, y, s], cls) {
    const pos = el('g', { transform: `translate(${x} ${y}) scale(${s})` }, layer);
    const g = el('g', { class: cls }, pos);      // GSAP 控制這層
    const sway = el('g', { class: 'sway' }, g);  // 微風由 CSS 控制
    el('rect', { x: -7, y: -40, width: 14, height: 42, fill: '#6b4a2b' }, sway);
    el('path', { d: 'M-48 -30 L0 -110 L48 -30Z', fill: '#24663a' }, sway);
    el('path', { d: 'M-38 -70 L0 -140 L38 -70Z', fill: '#2f7d47' }, sway);
  }

  const forest = document.getElementById('forest');
  spots.forEach(p => tree(forest, p, 'tree'));

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || !window.ScrollTrigger || reduce) {
    document.documentElement.classList.add('no-anim');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  const meterBar = document.getElementById('meterBar');
  const meterText = document.getElementById('meterText');
  const meter = document.getElementById('meter');
  window.setMeter = v => {
    meterBar.style.width = v + '%';
    meterText.textContent = v + '%';
    meter.setAttribute('aria-valuenow', v);
  };
  const green = { v: 100 };
  const update = () => setMeter(Math.round(green.v));

  const { place, beside, w2, w3, car2, cat2, car3, walker, cat3 } = window.WORLD;
  gsap.set('.tree', { svgOrigin: '0 0' });
  gsap.set('.felled, .grow, .crop, .factory, .slow', { svgOrigin: '0 0' });
  gsap.set('.sign, .logs, .paper', { opacity: 0, y: 24 });
  gsap.set('.smoke', { opacity: 0, y: 60 });
  gsap.set('.factory', { scaleY: 0 });
  gsap.set('.grow, .crop, .slow', { scale: 0 });
  gsap.set('.digger', { x: -520 });
  gsap.set([car2, cat2, car3, walker, cat3], { opacity: 1 });

  // 讓角色跟著捲動沿山路移動
  function drive(tl, world, node, from, to, at, duration, dx) {
    const p = { t: from };
    place(world, node, from, dx);
    tl.to(p, { t: to, duration, onUpdate: () => place(world, node, p.t, dx) }, at);
  }

  // 樹依照由左到右的順序倒下
  const treeX = n => n.parentNode.transform.baseVal.getItem(0).matrix.e;
  const felled = gsap.utils.toArray('.felled').sort((a, b) => treeX(a) - treeX(b));

  // 整段捲動的時間軸（總長 160）
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '.stage', start: 'top top', end: '+=1000%', pin: true, scrub: 0.6 }
  });

  // 第一幕 → 第二幕
  tl.to('#act1', { autoAlpha: 0, y: -30, duration: 6 }, 14)
    .to(':root', { '--sky-top': '#c9a27a', '--sky-bottom': '#f0dcb4', duration: 12 }, 16)
    .to('.tree', { scale: 0, duration: 4, stagger: 0.5 }, 16)
    .to(['#birds', '#cat', '#sun'], { autoAlpha: 0, duration: 8 }, 16)
    .to(['#world2', '#act2'], { autoAlpha: 1, duration: 7 }, 24)
    .to('.hill-far, .hill-near', { opacity: 0, duration: 7 }, 24)

  // 第二幕：挖土機開進來 → 樹倒下 → 工廠蓋起來 → 石虎遇上車
    .to('.digger', { x: 0, duration: 26 }, 30)
    .to('#s2a .sign', { opacity: 1, y: 0, duration: 4 }, 33)
    .to(felled, { rotation: 90, opacity: 0, duration: 6, stagger: 3.4, ease: 'power2.in' }, 33)
    .to('.logs', { opacity: 1, y: 0, duration: 5 }, 52)
    .to(green, { v: 20, duration: 34, onUpdate: update }, 32)
    .to('.factory', { scaleY: 1, duration: 10 }, 48)
    .to('#s2b .sign', { opacity: 1, y: 0, duration: 4 }, 56)
    .to('.smoke', { opacity: .85, y: 0, duration: 7, stagger: 2 }, 57)
    .to('.paper', { opacity: 1, y: 0, duration: 5 }, 60)
    .to('#s2c .sign', { opacity: 1, y: 0, duration: 4 }, 66);
  drive(tl, w2, car2, 0, .55, 30, 46);
  drive(tl, w2, cat2, 1, .72, 58, 12);

  // 第二幕 → 第三幕
  tl.to(['#world2', '#act2'], { autoAlpha: 0, duration: 8 }, 80)
    .to(':root', { '--sky-top': '#f6a98a', '--sky-bottom': '#ffe9b8', '--hill-far': '#a8c070', '--hill-near': '#7fa548', duration: 8 }, 80)
    .to(['#world3', '#act3'], { autoAlpha: 1, duration: 8 }, 84)

  // 第三幕：種樹 → 農田發芽 → 減速讓石虎過 → 帶購物袋走路
    .to('#s3a .sign', { opacity: 1, y: 0, duration: 4 }, 90)
    .to('.slow', { scale: 1, duration: 5, ease: 'back.out(2)' }, 90)
    .to('#s3c .sign', { opacity: 1, y: 0, duration: 4 }, 93)
    .to('.grow', { scale: 1, duration: 6, stagger: 2.5, ease: 'back.out(1.7)' }, 93)
    .to('#s3b .sign', { opacity: 1, y: 0, duration: 4 }, 108)
    .to('.crop', { scale: 1, duration: 4, stagger: 0.5, ease: 'back.out(2)' }, 109)
    .to('#s3d .sign', { opacity: 1, y: 0, duration: 4 }, 140)
    .to(green, { v: 70, duration: 50, onUpdate: update }, 93)
    // 第三幕 → 第四幕：說明淡出 → 黃昏日落 → 天色轉深 → 夜晚森林浮現
    .to(['#act3', '#world3 .sign'], { autoAlpha: 0, duration: 8 }, 156)
    .set('#sun', { autoAlpha: 1, y: 0, fill: '#ff9d4d' }, 156)
    .to('#sun', { y: 260, duration: 22 }, 158)
    .to(':root', { '--sky-top': '#4a3f78', '--sky-bottom': '#f08a5d', duration: 11 }, 158)
    .to(':root', { '--sky-top': '#0b1430', '--sky-bottom': '#24506e', duration: 13 }, 169)
    .fromTo('#world3', { filter: 'brightness(1) saturate(1)' }, { filter: 'brightness(0.3) saturate(0.6)', duration: 22, immediateRender: false }, 160)
    .fromTo('#quiz', { autoAlpha: 0 }, { autoAlpha: 1, duration: 18, ease: 'sine.inOut' }, 170)
    .set('#world3', { autoAlpha: 0 }, 189)
    // 夜晚場景跟著捲動：三層樹林以不同速度升起、月亮升起、題卡浮上來
    .from('.night-far', { y: 90, duration: 30 }, 170)
    .from('.night-mid', { y: 180, duration: 30 }, 170)
    .from('.night-near', { y: 280, duration: 30 }, 170)
    .from('.moon', { y: 260, duration: 30 }, 170)
    .from('#quizInner', { y: 90, autoAlpha: 0, duration: 14, ease: 'sine.out' }, 184)
    .to({}, { duration: 12 }, 200)
    .to(green, { v: 70, duration: 1, onUpdate: () => setMeter(window.quizMeter || 70) }, 176);
  // 汽車：開過來 → 減速慢行等石虎通過 → 再開走
  const trip = { t: 0 };
  const moveCar = () => place(w3, car3, trip.t);
  moveCar();
  gsap.set(car3, { opacity: 0 });   // 從地平線開出來時才淡入
  tl.to(car3, { opacity: 1, duration: 8 }, 100);
  tl.to(trip, { t: .5, duration: 50, ease: 'sine.out', onUpdate: moveCar }, 98)
    .to(trip, { t: 1.6, duration: 30, ease: 'power1.in', onUpdate: moveCar }, 148);
  // 石虎從右側路邊走到左側
  const cross = { dx: 140 };
  const moveCat = () => place(w3, cat3, .68, cross.dx);
  moveCat();
  tl.to(cross, { dx: -125, duration: 18, onUpdate: moveCat }, 126);
  const walk = { t: .2 };   // 行人沿著右側路邊走
  beside(w3, walker, walk.t, 1, 22, 100);
  gsap.set(walker, { opacity: 0 });   // 輪到「自備購物袋」時才出現
  tl.to(walker, { opacity: 1, duration: 3 }, 134);
  tl.to(walk, { t: .92, duration: 20, onUpdate: () => beside(w3, walker, walk.t, 1, 22, 100) }, 134);
})();
