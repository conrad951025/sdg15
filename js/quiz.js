// 第四幕：問答、綠化進度與勳章。要改題目只需要改這個陣列
const QUESTIONS = [
  { q: '石虎正面臨嚴重的棲地碎裂問題。下列哪一種日常行為「無法」直接協助石虎保育？',
    options: ['購買支持友善石虎農作標章產品', '開車行經石虎出沒路段減速', '拿肉類去野外餵食石虎', '減少一次性塑膠使用'],
    answer: 2, why: '野外餵食會破壞動物的獵食習性，並增加路殺風險。' },
  { q: '森林被稱為「地球之肺」，關於 SDGs 15 倡導的森林保護，以下敘述何者正確？',
    options: ['砍光原生林蓋太陽能板是 100% 環保', '保護原生林與合理造林能有效水土保持與固碳', '樹木晚上不會呼吸', '人類不需要森林'],
    answer: 1, why: '原生林與合理造林能抓住土壤、涵養水源，並把碳儲存起來。' },
  { q: '想在日常生活中實現 SDGs 15「守護陸地生態」，哪一個習慣最「植」得推薦？',
    options: ['索取大量紙袋', '優先選擇 FSC 認證的永續紙品', '便當盒丟山林補充養分', '到野溪洗澡省水'],
    answer: 1, why: 'FSC 認證代表紙材來自負責任管理的森林。' }
];
// 每題的插圖（順序要和題目一致）
const PICTURES = [
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><circle cx="166" cy="24" r="12" fill="#f6efc4"/><g transform="translate(30 94) scale(1)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(172 94) scale(0.8)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(100 76) scale(1.2)"><path d="M22 14 q30 2 26 -28" fill="none" stroke="#d69a45" stroke-width="8" stroke-linecap="round"/><ellipse cx="6" cy="10" rx="26" ry="17" fill="#d69a45"/><path d="M-30 -18 L-28 -40 L-18 -28 L-8 -28 L2 -40 L4 -18 Q2 -1 -13 0 Q-28 -1 -30 -18Z" fill="#d69a45"/><path d="M-17 -27 v9 M-10 -27 v9" stroke="#fff8ea" stroke-width="2.5"/><g fill="#1d1a14"><circle cx="-20" cy="-14" r="2.5"/><circle cx="-7" cy="-14" r="2.5"/><path d="M-16 -8 h5 l-2.5 3z"/></g><g fill="#5b3b16"><circle cx="0" cy="8" r="3"/><circle cx="13" cy="4" r="3"/><circle cx="18" cy="17" r="3"/><circle cx="5" cy="19" r="2.5"/></g></g></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><path d="M0 100 Q70 10 200 90 V110 H0Z" fill="#7a5a35"/><g transform="translate(52 62) scale(0.6)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(82 52) scale(0.7)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(114 58) scale(0.65)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><path d="M82 54 v24 m0 -12 l-10 14 m10 -8 l11 15 M52 64 v18 m0 -8 l-8 10 M114 60 v20 m0 -10 l10 12" stroke="#e8cfa0" stroke-width="2" fill="none"/><path d="M140 14 l-5 14 M158 22 l-5 14 M176 12 l-5 14 M24 14 l-5 14" stroke="#9fd4ff" stroke-width="3" stroke-linecap="round"/></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><path d="M30 40 H72 L76 92 H26Z" fill="#c99a5b"/><path d="M40 46 V34 Q51 20 62 34 V46" fill="none" stroke="#8a6436" stroke-width="3"/><g fill="#fff"><rect x="90" y="48" width="34" height="44"/></g><path d="M96 58 h22 M96 68 h22 M96 78 h14" stroke="#8aa" stroke-width="3"/><rect x="138" y="66" width="44" height="26" rx="4" fill="#d9e3ea"/><path d="M138 74 h44" stroke="#8aa" stroke-width="2"/></svg>'
];
const MEDALS = [
  ['🌰', '見習種子', '再走一次故事，種子就會發芽。'],
  ['🌱', '小樹苗', '已經冒出新芽了，再挑戰一次！'],
  ['🌳', '森林巡護員', '只差一題就滿分。'],
  ['🐾', '陸生守護神', '全部答對！石虎的家有你守著。']
];

(() => {
  const card = document.getElementById('quizCard');
  const grove = document.getElementById('grove');
  grove.innerHTML = '<i></i>'.repeat(QUESTIONS.length * 4);
  let index = 0, score = 0;

  const grow = () => [...grove.children].forEach((t, i) => t.classList.toggle('grown', i < score * 4));

  function make(tag, text, cls) {
    const n = document.createElement(tag);
    n.textContent = text;
    if (cls) n.className = cls;
    card.appendChild(n);
    return n;
  }

  function showQuestion() {
    const item = QUESTIONS[index];
    card.classList.remove('answered');
    document.getElementById('quiz').scrollTop = 0;
    card.innerHTML = PICTURES[index];
    make('p', `第 ${index + 1} 題／共 ${QUESTIONS.length} 題`, 'eyebrow');
    make('h3', item.q, 'h5');
    const buttons = item.options.map((text, i) => {
      const b = make('button', `(${'ABCD'[i]}) ${text}`, 'option');
      b.type = 'button';
      b.onclick = () => {
        buttons.forEach(x => (x.disabled = true));
        const ok = i === item.answer;
        if (ok) score++;
        b.classList.add(ok ? 'right' : 'wrong');
        buttons[item.answer].classList.add('right');
        grow();
        card.classList.add('answered');
        window.quizMeter = 70 + score * 10;
        if (window.setMeter) setMeter(70 + score * 10);
        make('p', `${ok ? '答對了！' : '可惜了。'}${item.why}`, 'mt-3');
        const next = make('button', index + 1 < QUESTIONS.length ? '下一題' : '看我的勳章', 'btn btn-success');
        next.type = 'button';
        next.onclick = () => (++index < QUESTIONS.length ? showQuestion() : showResult());
      };
      return b;
    });
  }

  function showResult() {
    const [icon, title, msg] = MEDALS[score];
    card.innerHTML = '';
    const box = make('div', '', 'text-center');
    box.innerHTML = `<div class="badge-medal">${icon}</div><h3>${title}</h3><p>答對 ${score}／${QUESTIONS.length} 題。${msg}</p>`;
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'btn btn-outline-success';
    again.textContent = '再玩一次';
    again.onclick = () => { index = 0; score = 0; window.quizMeter = 70; grow(); if (window.setMeter) setMeter(70); showQuestion(); };
    box.appendChild(again);
  }

  showQuestion();
})();
