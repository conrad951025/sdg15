// 第四幕：問答、綠化進度與勳章。要改題目只需要改這個陣列
const QUESTIONS = [
  { q: '石虎正面臨嚴重的棲地碎裂問題。下列哪一種日常行為「無法」直接協助石虎保育？',
    options: ['購買支持友善石虎農作標章產品', '開車行經石虎出沒路段減速', '拿肉類去野外餵食石虎', '減少一次性塑膠使用'],
    answer: 2, why: '野外餵食會破壞動物的獵食習性，並增加路殺風險。' },
  { q: '森林被稱為「地球之肺」，關於 SDGs 15 倡導的森林保護，以下敘述何者正確？',
    options: ['保護原生林與合理造林能有效水土保持與固碳', '砍光原生林蓋太陽能板是 100% 環保', '樹木晚上不會呼吸', '人類不需要森林'],
    answer: 0, why: '原生林與合理造林能抓住土壤、涵養水源，並把碳儲存起來。' },
  { q: '想在日常生活中實現 SDGs 15「守護陸地生態」，哪一個習慣最「植」得推薦？',
    options: ['索取大量紙袋', '到野溪洗澡省水', '便當盒丟山林補充養分', '優先選擇 FSC 認證的永續紙品'],
    answer: 3, why: 'FSC 認證代表紙材來自負責任管理的森林。' },
  { q: '開車經過淺山或野生動物出沒路段時，為什麼政府會設置「生態廊道（地下涵洞或天橋）」？',
    options: ['讓遊客方便抄近路爬山', '讓動物能安全穿越馬路，減少棲地被道路切斷', '專門用來停放農用機具', '讓汽車可以開得更快'],
    answer: 1, why: '道路會把棲地切成一塊塊，生態廊道能幫石虎與其他動物安全「回家」。' },
  { q: '在台灣隨意「放生」外來寵物（例如綠鬣蜥或巴西龜），最可能對陸地生態造成什麼衝擊？',
    options: ['讓山林更熱鬧、生物更豐富', '牠們會自己飛回原產地', '幫忙把土壤變肥沃', '搶奪原生種的食物與棲地，破壞生態平衡'],
    answer: 3, why: '不當棄養與放生會讓外來種擠壓台灣原生生物的生存空間。' },
  { q: '到郊山或國家公園健行時，發現果皮（如香蕉皮、橘子皮）該怎麼處理？',
    options: ['裝進垃圾袋一起帶下山', '丟到草叢當肥料，反正會腐爛', '塞進樹洞裡不要被看到', '丟進山澗給魚吃'],
    answer: 0, why: '果皮在野外分解很慢，還會吸引野生動物改變覓食習慣。' },
  { q: 'SDGs 15 強調要「遏止生物多樣性喪失」，下列哪個說法最正確？',
    options: ['只要保護最可愛的動物就夠了', '整片山都只種同一種樹最整齊、最健康', '多元物種彼此依存，生態系統遇到災害才更有韌性', '昆蟲對人類沒幫助，消失也沒關係'],
    answer: 2, why: '每種生物在食物網與授粉、分解中都扮演關鍵角色，缺一不可。' },
  { q: '「友善石虎農作」之所以能同時幫到農民與石虎，關鍵原因是什麼？',
    options: ['把整片果園砍掉改成停車場', '不使用農藥與毒鼠藥，保留安全的草生環境與食物鏈', '每天晚上在田裡放鞭炮驅趕所有動物', '改用大量化學除草劑讓地面光禿禿'],
    answer: 1, why: '減少毒鼠藥與農藥能避免石虎誤食中毒，也能讓農田生態更健康。' },
  { q: '山坡地如果過度開發、失去樹根抓地力，豪雨來襲時最容易發生什麼問題？',
    options: ['土壤流失、邊坡崩塌或土石流', '地下水量會暴增十倍', '土地會變得更平坦好住', '空氣會變得更清新'],
    answer: 0, why: '森林就像天然海綿，樹根能穩住土壤、減緩雨水沖刷。' },
  { q: '除了少用紙袋與選 FSC 認證紙品，以下哪個日常選擇也最符合 SDGs 15？',
    options: ['購買來源不明的野生動物製品當紀念品', '每次外送都拿一整包免洗筷', '看到漂亮野花就連根拔回家種', '優先選購在地、當季且來源透明的農林產品'],
    answer: 3, why: '拒絕盜獵製品並支持友善來源，就能從消費端守護陸地生態。' }
];
// 每題的插圖（順序要和題目一致）
const PICTURES = [
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><circle cx="166" cy="24" r="12" fill="#f6efc4"/><g transform="translate(30 94) scale(1)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(172 94) scale(0.8)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(100 76) scale(1.2)"><path d="M22 14 q30 2 26 -28" fill="none" stroke="#d69a45" stroke-width="8" stroke-linecap="round"/><ellipse cx="6" cy="10" rx="26" ry="17" fill="#d69a45"/><path d="M-30 -18 L-28 -40 L-18 -28 L-8 -28 L2 -40 L4 -18 Q2 -1 -13 0 Q-28 -1 -30 -18Z" fill="#d69a45"/><path d="M-17 -27 v9 M-10 -27 v9" stroke="#fff8ea" stroke-width="2.5"/><g fill="#1d1a14"><circle cx="-20" cy="-14" r="2.5"/><circle cx="-7" cy="-14" r="2.5"/><path d="M-16 -8 h5 l-2.5 3z"/></g><g fill="#5b3b16"><circle cx="0" cy="8" r="3"/><circle cx="13" cy="4" r="3"/><circle cx="18" cy="17" r="3"/><circle cx="5" cy="19" r="2.5"/></g></g></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><path d="M0 100 Q70 10 200 90 V110 H0Z" fill="#7a5a35"/><g transform="translate(52 62) scale(0.6)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(82 52) scale(0.7)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(114 58) scale(0.65)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><path d="M82 54 v24 m0 -12 l-10 14 m10 -8 l11 15 M52 64 v18 m0 -8 l-8 10 M114 60 v20 m0 -10 l10 12" stroke="#e8cfa0" stroke-width="2" fill="none"/><path d="M140 14 l-5 14 M158 22 l-5 14 M176 12 l-5 14 M24 14 l-5 14" stroke="#9fd4ff" stroke-width="3" stroke-linecap="round"/></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><path d="M30 40 H72 L76 92 H26Z" fill="#c99a5b"/><path d="M40 46 V34 Q51 20 62 34 V46" fill="none" stroke="#8a6436" stroke-width="3"/><g fill="#fff"><rect x="90" y="48" width="34" height="44"/></g><path d="M96 58 h22 M96 68 h22 M96 78 h14" stroke="#8aa" stroke-width="3"/><rect x="138" y="66" width="44" height="26" rx="4" fill="#d9e3ea"/><path d="M138 74 h44" stroke="#8aa" stroke-width="2"/></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><path d="M0 62 Q100 34 200 62 V74 Q100 48 0 74Z" fill="#4f8a4a"/><path d="M56 110 V88 Q100 40 144 88 V110Z" fill="#57534d"/><path d="M100 76 V110" stroke="#fff3c4" stroke-width="3" stroke-dasharray="8 6"/><g transform="translate(100 42) scale(0.55)"><path d="M22 14 q30 2 26 -28" fill="none" stroke="#d69a45" stroke-width="8" stroke-linecap="round"/><ellipse cx="6" cy="10" rx="26" ry="17" fill="#d69a45"/><path d="M-30 -18 L-28 -40 L-18 -28 L-8 -28 L2 -40 L4 -18 Q2 -1 -13 0 Q-28 -1 -30 -18Z" fill="#d69a45"/><g fill="#1d1a14"><circle cx="-20" cy="-14" r="2.5"/><circle cx="-7" cy="-14" r="2.5"/></g></g><g transform="translate(24 92) scale(0.7)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(178 92) scale(0.7)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><ellipse cx="100" cy="92" rx="88" ry="16" fill="#3f7fa8"/><g transform="translate(62 80)"><ellipse rx="24" ry="15" fill="#6b7a2f"/><circle cx="28" cy="-2" r="8" fill="#9bbf4a"/><circle cx="30" cy="-4" r="2" fill="#111"/><path d="M-14 12 v8 M12 12 v8" stroke="#9bbf4a" stroke-width="6"/></g><g fill="#7ccf5a"><path d="M112 78 q30 -22 56 -6 q-18 16 -56 6z"/><circle cx="170" cy="70" r="9"/><path d="M112 78 q-22 4 -32 -14" stroke="#7ccf5a" stroke-width="5" fill="none"/></g><circle cx="173" cy="68" r="2" fill="#111"/></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><path d="M70 110 Q96 80 120 60 L132 62 Q118 84 120 110Z" fill="#b08a5a"/><g transform="translate(52 82)"><path d="M0 0 q-24 6 -28 -12 q14 10 28 4 q14 6 28 -4 q-4 18 -28 12z" fill="#f2d13c"/><rect x="-4" y="-18" width="8" height="12" fill="#f2d13c"/></g><path d="M142 52 h34 l6 40 h-46z" fill="#e8eef2"/><path d="M150 52 q9 -16 18 0" fill="none" stroke="#9aa8b0" stroke-width="4"/><g transform="translate(24 90) scale(0.8)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><g transform="translate(40 94) scale(1)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(160 94) scale(0.7)"><rect x="-4" y="-16" width="8" height="18" fill="#6b4a2b"/><path d="M-22 -12 L0 -48 L22 -12Z" fill="#24663a"/><path d="M-17 -30 L0 -62 L17 -30Z" fill="#2f7d47"/></g><g transform="translate(92 40)" fill="#f29f3d"><ellipse cx="-9" rx="10" ry="7" transform="rotate(30 -9 0)"/><ellipse cx="9" rx="10" ry="7" transform="rotate(-30 9 0)"/><rect x="-2" y="-7" width="4" height="15" fill="#222"/></g><g transform="translate(132 30)" fill="#9fd4ff"><ellipse rx="14" ry="9"/><circle cx="14" cy="-5" r="7"/><path d="M20 -6 l10 2 -10 4z" fill="#f2c230"/></g><g transform="translate(106 86)"><path d="M0 0 v-20" stroke="#6fbf5a" stroke-width="4"/><g fill="#ef7fa0"><circle cy="-30" r="7"/><circle cx="8" cy="-23" r="7"/><circle cx="-8" cy="-23" r="7"/></g><circle cy="-23" r="5" fill="#ffd33d"/></g></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><g><rect x="34" y="58" width="8" height="34" fill="#6b4a2b"/><circle cx="38" cy="48" r="24" fill="#3f8a3f"/><g fill="#ff9d3d"><circle cx="28" cy="42" r="5"/><circle cx="46" cy="52" r="5"/><circle cx="44" cy="36" r="5"/></g></g><path d="M66 96 l4 -12 4 12 6 -14 4 14 M150 96 l4 -12 4 12 6 -14 4 14" stroke="#8fd04f" stroke-width="3" fill="none"/><g transform="translate(116 78) scale(0.95)"><path d="M22 14 q30 2 26 -28" fill="none" stroke="#d69a45" stroke-width="8" stroke-linecap="round"/><ellipse cx="6" cy="10" rx="26" ry="17" fill="#d69a45"/><path d="M-30 -18 L-28 -40 L-18 -28 L-8 -28 L2 -40 L4 -18 Q2 -1 -13 0 Q-28 -1 -30 -18Z" fill="#d69a45"/><g fill="#1d1a14"><circle cx="-20" cy="-14" r="2.5"/><circle cx="-7" cy="-14" r="2.5"/></g></g></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><path d="M0 30 L130 88 V110 H0Z" fill="#8a6a45"/><g fill="#6d5236"><circle cx="100" cy="82" r="9"/><circle cx="122" cy="90" r="7"/><circle cx="80" cy="70" r="6"/></g><path d="M150 88 V66 l18 -14 18 14 V88Z" fill="#d9b26f"/><rect x="163" y="72" width="10" height="16" fill="#6b4a2b"/><path d="M80 10 l-6 16 M108 16 l-6 16 M136 8 l-6 16 M164 18 l-6 16 M52 8 l-6 16" stroke="#9fd4ff" stroke-width="3" stroke-linecap="round"/></svg>',
  '<svg class="q-art" viewBox="0 0 200 110" aria-hidden="true"><rect width="200" height="110" fill="#22425c"/><rect y="88" width="200" height="22" fill="#2f5d45"/><g fill="#6fbf4a"><circle cx="78" cy="56" r="16"/><circle cx="100" cy="52" r="14"/></g><circle cx="122" cy="58" r="13" fill="#e8533d"/><path d="M92 62 l30 -30 8 8 -26 28z" fill="#f29f3d"/><path d="M52 62 H150 L138 96 H64Z" fill="#c99a5b"/><path d="M58 76 H144" stroke="#8a6436" stroke-width="3"/></svg>'
];
// 結算等級：min 是拿到該等級最少要答對的題數（由高排到低）
const LEVELS = [
  { min: 9, title: '陸生守護神（Lv.3）', style: 'gold', icon: '🐾',
    msg: '太厲害了！石虎的家和整片森林都有你穩穩守著。' },
  { min: 6, title: '山林巡守員（Lv.2）', style: 'silver',
    icon: '<svg viewBox="0 0 64 64" width="70" height="70" aria-label="樹木"><rect x="28" y="44" width="8" height="16" fill="#5d6770"/><path d="M32 4 L50 28 H42 L56 48 H8 L22 28 H14Z" fill="#5d6770"/></svg>',
    msg: '表現超棒！你對台灣保育與永續生活相當有概念。' },
  { min: 3, title: '生態小衛士（Lv.1）', style: 'bronze',
    icon: '<svg viewBox="0 0 64 64" width="70" height="70" aria-label="葉片"><path d="M10 54 Q6 12 56 8 Q58 56 10 54Z" fill="#7a4520"/><path d="M8 58 L44 22" stroke="#f3cfaa" stroke-width="3" fill="none"/></svg>',
    msg: '你已經開始注意到陸地生態的危機，繼續往森林深處前進吧！' },
  { min: 0, title: '森林小嫩芽', style: 'sprout', icon: '🌱',
    msg: '沒關係，種下第一顆好奇的種子了，再試一次看看！' }
];

(() => {
  const card = document.getElementById('quizCard');
  const grove = document.getElementById('grove');
  grove.innerHTML = '<i></i>'.repeat(QUESTIONS.length);
  let index = 0, score = 0;

  const grow = () => [...grove.children].forEach((t, i) => t.classList.toggle('grown', i < score));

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
        window.quizMeter = 70 + score * 3;   // 10 題全對剛好 100%
        if (window.setMeter) setMeter(window.quizMeter);
        make('p', `${ok ? '答對了！' : '可惜了。'}${item.why}`, 'mt-3');
        const next = make('button', index + 1 < QUESTIONS.length ? '下一題' : '看我的勳章', 'btn btn-success');
        next.type = 'button';
        next.onclick = () => (++index < QUESTIONS.length ? showQuestion() : showResult());
      };
      return b;
    });
  }

  function showResult() {
    const level = LEVELS.find(l => score >= l.min);
    card.innerHTML = '';
    document.getElementById('quiz').scrollTop = 0;
    const box = make('div', '', 'text-center');
    box.innerHTML = `<div class="badge-medal ${level.style}">${level.icon}</div><h3>${level.title}</h3><p>答對 ${score}／${QUESTIONS.length} 題。${level.msg}</p>`;
    const again = document.createElement('button');
    again.type = 'button';
    again.className = 'btn btn-outline-success';
    again.textContent = '再玩一次';
    again.onclick = () => { index = 0; score = 0; window.quizMeter = 70; grow(); if (window.setMeter) setMeter(70); showQuestion(); };
    box.appendChild(again);
  }

  showQuestion();
})();
