/* ==========================================================================
   MATH BARRA BINAR - Kurikulum Lengkap Matematika SD Kelas 1 - 6 (Indonesia)
   ========================================================================== */

const NAMES = ['Barra', 'Binar', 'Ayu', 'Budi', 'Siti', 'Raka', 'Dina'];

const ITEMS = [
  { name: 'apel', emoji: '🍎' },
  { name: 'jeruk', emoji: '🍊' },
  { name: 'pisang', emoji: '🍌' },
  { name: 'stroberi', emoji: '🍓' },
  { name: 'bintang', emoji: '⭐' },
  { name: 'permen', emoji: '🍬' },
  { name: 'kucing', emoji: '🐱' },
  { name: 'donat', emoji: '🍩' },
  { name: 'bola', emoji: '⚽' },
  { name: 'balon', emoji: '🎈' }
];

const TOPICS_BY_GRADE = {
  1: [
    { id: 'count_1', label: '🍎 Hitung Benda (1-20)' },
    { id: 'compare_1', label: '⚖️ Bandingkan Jumlah' },
    { id: 'place_1', label: '🧱 Puluhan & Satuan' },
    { id: 'add_1', label: '➕ Penjumlahan s.d 20' },
    { id: 'sub_1', label: '➖ Pengurangan s.d 20' },
    { id: 'shapes_1', label: '🔺 Mengenal Bangun Datar' },
    { id: 'measure_1', label: '📏 Panjang & Berat' }
  ],
  2: [
    { id: 'place_2', label: '🔢 Nilai Tempat (Ratusan)' },
    { id: 'addsub_2', label: '➕➖ Hitung s.d 100' },
    { id: 'mult_2', label: '✖️ Konsep Perkalian' },
    { id: 'div_2', label: '➗ Pembagian Dasar' },
    { id: 'frac_2', label: '🍕 Pecahan 1/2, 1/3, 1/4' },
    { id: 'clock_2', label: '🕒 Membaca Jam' },
    { id: 'money_2', label: '💵 Uang Rupiah' }
  ],
  3: [
    { id: 'thousands_3', label: '🔢 Bilangan Ribuan' },
    { id: 'mult_3', label: '✖️ Tabel Perkalian' },
    { id: 'div_3', label: '➗ Pembagian' },
    { id: 'frac_3', label: '🍕 Operasi Pecahan' },
    { id: 'angle_3', label: '📐 Jenis Sudut' },
    { id: 'perim_3', label: '📏 Keliling Bangun Datar' },
    { id: 'units_3', label: '⚖️ Satuan Ukur' }
  ],
  4: [
    { id: 'round_4', label: '🎯 Pembulatan & Campuran' },
    { id: 'fpb_kpk_4', label: '🌳 FPB, KPK & Prima' },
    { id: 'dec_pct_4', label: '🔄 Pecahan, Desimal & Persen' },
    { id: 'area_4', label: '📐 Luas Bangun Datar' },
    { id: 'pattern_4', label: '🧩 Pola & Aljabar Awal' },
    { id: 'chart_4', label: '📊 Diagram Batang' }
  ],
  5: [
    { id: 'frac_op_5', label: '🍕 Pecahan & Desimal Lanjut' },
    { id: 'ratio_5', label: '🗺️ Skala & Rasio' },
    { id: 'speed_5', label: '🚗 Jarak, Kecepatan & Waktu' },
    { id: 'volume_5', label: '📦 Volume Kubus & Balok' },
    { id: 'comp_area_5', label: '📐 Luas Bangun Gabungan' }
  ],
  6: [
    { id: 'neg_6', label: '🌡️ Bilangan Bulat Negatif' },
    { id: 'disc_6', label: '🧮 Campuran & Diskon Persen' },
    { id: 'circle_6', label: '⭕ Lingkaran & Tabung' },
    { id: 'stats_6', label: '📊 Mean, Median & Modus' },
    { id: 'prob_6', label: '🎲 Perbandingan & Peluang' }
  ]
};

/* --- Helper Matematika & Utilitas --- */
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeUniqueOptions(correct, candidates, total = 4) {
  const set = new Set([String(correct)]);
  for (const c of candidates) {
    if (set.size >= total) break;
    if (c !== undefined && c !== null && String(c) !== String(correct)) {
      set.add(String(c));
    }
  }
  return shuffle(Array.from(set));
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function formatNum(n) {
  return Number(n).toLocaleString('id-ID');
}

function formatRp(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}

/* --- Generator Visual SVG --- */
function svgClock(hour, minute) {
  const hourAngle = ((hour % 12) * 30) + (minute * 0.5);
  const minuteAngle = minute * 6;
  let marks = '';
  for (let i = 1; i <= 12; i++) {
    const rad = ((i * 30) - 90) * (Math.PI / 180);
    const x = 100 + 68 * Math.cos(rad);
    const y = 100 + 68 * Math.sin(rad) + 5;
    marks += `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="bold" fill="#334155">${i}</text>`;
  }
  return `
    <svg viewBox="0 0 200 200" class="w-40 h-40 drop-shadow-md">
      <circle cx="100" cy="100" r="90" fill="#FFFFFF" stroke="#F59E0B" stroke-width="8"/>
      <circle cx="100" cy="100" r="82" fill="#FFFBEB"/>
      ${marks}
      <!-- Jarum Jam (Pendek) -->
      <line x1="100" y1="100" x2="100" y2="54" stroke="#1E293B" stroke-width="6" stroke-linecap="round" transform="rotate(${hourAngle} 100 100)"/>
      <!-- Jarum Menit (Panjang) -->
      <line x1="100" y1="100" x2="100" y2="34" stroke="#EF4444" stroke-width="4" stroke-linecap="round" transform="rotate(${minuteAngle} 100 100)"/>
      <circle cx="100" cy="100" r="6" fill="#F59E0B"/>
    </svg>
  `;
}

function svgFractionCircle(num, den, fill = '#F97316') {
  const r = 64;
  const cx = 80;
  const cy = 80;
  let slices = '';
  for (let i = 0; i < den; i++) {
    const startAngle = (i * 2 * Math.PI) / den - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = (2 * Math.PI) / den > Math.PI ? 1 : 0;
    const isFilled = i < num;
    slices += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z" fill="${isFilled ? fill : '#FEF3C7'}" stroke="#78350F" stroke-width="2.5"/>`;
  }
  return `<svg viewBox="0 0 160 160" class="w-36 h-36 drop-shadow-sm">${slices}</svg>`;
}

function svgAngle(deg) {
  const rad = (deg * Math.PI) / 180;
  const x2 = 45 + 110 * Math.cos(-rad);
  const y2 = 125 + 110 * Math.sin(-rad);
  const arcR = 32;
  const ax = 45 + arcR * Math.cos(-rad);
  const ay = 125 + arcR * Math.sin(-rad);
  const rightSquare = deg === 90
    ? `<polyline points="45,103 67,103 67,125" fill="none" stroke="#EF4444" stroke-width="3"/>`
    : `<path d="M ${45 + arcR} 125 A ${arcR} ${arcR} 0 0 0 ${ax} ${ay}" fill="none" stroke="#EF4444" stroke-width="3"/>`;
  return `
    <svg viewBox="0 0 200 155" class="w-48 h-36 bg-white rounded-2xl border-2 border-amber-200 p-2">
      <line x1="45" y1="125" x2="175" y2="125" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <line x1="45" y1="125" x2="${x2}" y2="${y2}" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
      ${rightSquare}
      <circle cx="45" cy="125" r="5" fill="#F59E0B"/>
    </svg>
  `;
}

function svgBarChart(items, unitLabel = '') {
  const maxVal = Math.max(...items.map(i => i.val));
  const colors = ['#F59E0B', '#10B981', '#3B82F6', '#EC4899'];
  const chartW = 280;
  const chartH = 150;
  const barW = 40;
  const gap = 22;
  let bars = '';
  items.forEach((item, idx) => {
    const h = Math.round((item.val / (maxVal + 2)) * 105);
    const x = 35 + idx * (barW + gap);
    const y = 122 - h;
    bars += `
      <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="6" fill="${colors[idx % colors.length]}"/>
      <text x="${x + barW / 2}" y="${y - 5}" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E293B">${item.val}${unitLabel}</text>
      <text x="${x + barW / 2}" y="140" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">${item.label}</text>
    `;
  });
  return `
    <svg viewBox="0 0 ${chartW} ${chartH}" class="w-full max-w-xs bg-white rounded-2xl border-2 border-amber-200 p-2">
      <line x1="25" y1="15" x2="25" y2="122" stroke="#94A3B8" stroke-width="2"/>
      <line x1="25" y1="122" x2="265" y2="122" stroke="#94A3B8" stroke-width="2"/>
      ${bars}
    </svg>
  `;
}

function svgCuboid(p, l, t, isCube = false) {
  return `
    <svg viewBox="0 0 220 160" class="w-52 h-40">
      <!-- Sisi Belakang -->
      <polygon points="75,20 175,20 175,100 75,100" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2" stroke-dasharray="4,3"/>
      <!-- Sisi Atas -->
      <polygon points="40,48 75,20 175,20 140,48" fill="#93C5FD" stroke="#1D4ED8" stroke-width="2.5"/>
      <!-- Sisi Samping Kanan -->
      <polygon points="140,48 175,20 175,100 140,128" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.5"/>
      <!-- Sisi Depan -->
      <polygon points="40,48 140,48 140,128 40,128" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="2.5"/>
      <!-- Label -->
      <text x="90" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E3A8A">${isCube ? 's = ' + p + ' cm' : 'p = ' + p + ' cm'}</text>
      ${!isCube ? `<text x="172" y="124" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E3A8A">l = ${l} cm</text>` : ''}
      ${!isCube ? `<text x="20" y="90" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E3A8A">t = ${t}</text>` : ''}
    </svg>
  `;
}

function svgCylinder(r, t) {
  return `
    <svg viewBox="0 0 180 165" class="w-44 h-40">
      <path d="M 45 40 L 45 125 A 45 16 0 0 0 135 125 L 135 40 Z" fill="#A7F3D0" stroke="#059669" stroke-width="2.5"/>
      <ellipse cx="90" cy="40" rx="45" ry="16" fill="#6EE7B7" stroke="#059669" stroke-width="2.5"/>
      <line x1="90" y1="40" x2="135" y2="40" stroke="#065F46" stroke-width="2" stroke-dasharray="3,2"/>
      <text x="112" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="#064E3B">r=${r}</text>
      <text x="155" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#064E3B">t=${t} cm</text>
    </svg>
  `;
}

function svgNumberLine(highlight) {
  let ticks = '';
  for (let i = -8; i <= 8; i += 2) {
    const x = 150 + i * 16;
    const isHl = i === highlight;
    ticks += `
      <line x1="${x}" y1="42" x2="${x}" y2="54" stroke="${isHl ? '#EF4444' : '#475569'}" stroke-width="${isHl ? 3 : 2}"/>
      <text x="${x}" y="72" text-anchor="middle" font-size="11" font-weight="bold" fill="${isHl ? '#EF4444' : '#334155'}">${i}</text>
    `;
  }
  return `
    <svg viewBox="0 0 300 85" class="w-full max-w-xs bg-white rounded-2xl border-2 border-amber-200 p-1">
      <line x1="10" y1="48" x2="290" y2="48" stroke="#334155" stroke-width="2.5"/>
      <polygon points="8,48 16,43 16,53" fill="#334155"/>
      <polygon points="292,48 284,43 284,53" fill="#334155"/>
      ${ticks}
      <text x="150" y="22" text-anchor="middle" font-size="11" font-weight="bold" fill="#64748B">Garis Bilangan Bulat</text>
    </svg>
  `;
}

/* ==========================================================================
   GENERATOR SOAL PER KELAS & TOPIK
   ========================================================================== */
function generateQuestionByTopic(grade, topicId) {
  const item = pick(ITEMS);
  const nameA = pick(NAMES);
  let nameB = pick(NAMES);
  while (nameB === nameA) nameB = pick(NAMES);

  /* -------------------- KELAS 1 -------------------- */
  if (grade === 1) {
    if (topicId === 'count_1') {
      const count = randInt(3, 18);
      return {
        type: 'number_keypad',
        text: `Berapa banyak ${item.name} di bawah ini?`,
        speechText: `Ayo hitung bersama! Berapa banyak ${item.name} di bawah ini?`,
        hint: `Sentuh setiap ${item.name} satu per satu dari kiri ke kanan agar tidak terlewat!`,
        answer: count,
        aidCounters: count,
        renderVisual: () => {
          const btns = Array.from({ length: count }).map(() => `
            <button onclick="tapVisualItem(this)" class="w-12 h-12 bg-white border-2 border-amber-300 rounded-2xl flex items-center justify-center text-2xl shadow-sm transition-all hover:scale-110 active:scale-95">
              <span>${item.emoji}</span>
            </button>
          `).join('');
          return `<div class="flex flex-wrap gap-2 justify-center max-w-sm">${btns}</div>`;
        }
      };
    }

    if (topicId === 'compare_1') {
      const a = randInt(2, 9);
      const b = randInt(2, 9);
      const ans = a > b ? 'Kelompok Kiri' : a < b ? 'Kelompok Kanan' : 'Sama Banyak';
      return {
        type: 'multiple_choice',
        text: `Bandingkan kedua kelompok ${item.name}. Mana yang LEBIH BANYAK?`,
        speechText: `Bandingkan kelompok kiri dan kelompok kanan. Mana yang jumlah ${item.name} nya lebih banyak?`,
        hint: `Hitung dulu jumlah di kotak kiri, lalu hitung di kotak kanan. Bandingkan angkanya!`,
        answer: ans,
        options: ['Kelompok Kiri', 'Kelompok Kanan', 'Sama Banyak'],
        renderVisual: () => `
          <div class="grid grid-cols-2 gap-3 w-full">
            <div class="bg-sky-50 border-2 border-sky-200 p-3 rounded-2xl text-center">
              <p class="text-xs font-extrabold text-sky-700 mb-2">KIRI</p>
              <div class="text-2xl flex flex-wrap justify-center gap-1">${Array(a).fill(item.emoji).join(' ')}</div>
            </div>
            <div class="bg-orange-50 border-2 border-orange-200 p-3 rounded-2xl text-center">
              <p class="text-xs font-extrabold text-orange-700 mb-2">KANAN</p>
              <div class="text-2xl flex flex-wrap justify-center gap-1">${Array(b).fill(item.emoji).join(' ')}</div>
            </div>
          </div>
        `
      };
    }

    if (topicId === 'place_1') {
      const tens = randInt(1, 3);
      const ones = randInt(1, 9);
      const total = tens * 10 + ones;
      return {
        type: 'number_keypad',
        text: `Ada ${tens} ikat puluhan (isi 10) dan ${ones} satuan. Jadi semuanya ada berapa?`,
        speechText: `Ada ${tens} puluhan dan ${ones} satuan. Berapakah bilangannya?`,
        hint: `${tens} puluhan artinya ${tens * 10}, lalu ditambah ${ones} satuan.`,
        answer: total,
        aidCounters: 10,
        renderVisual: () => {
          const tensHtml = Array(tens).fill(0).map(() => `
            <div class="bg-amber-400 text-white font-black text-xs px-2.5 py-4 rounded-xl border-2 border-amber-600 shadow">10</div>
          `).join('');
          const onesHtml = Array(ones).fill(0).map(() => `
            <div class="w-6 h-6 bg-emerald-400 rounded-md border-2 border-emerald-600 shadow-sm"></div>
          `).join('');
          return `
            <div class="flex flex-col items-center gap-3">
              <div class="flex items-center gap-2 flex-wrap justify-center">
                <div class="flex gap-1.5 bg-white p-2 rounded-xl border border-amber-200">${tensHtml}</div>
                <span class="text-2xl font-black text-amber-600">+</span>
                <div class="flex flex-wrap gap-1 max-w-[130px] bg-white p-2 rounded-xl border border-emerald-200">${onesHtml}</div>
              </div>
              <p class="text-xs font-bold text-slate-500">${tens} Puluhan + ${ones} Satuan</p>
            </div>
          `;
        }
      };
    }

    if (topicId === 'add_1') {
      const a = randInt(2, 10);
      const b = randInt(2, 9);
      const ans = a + b;
      const isStory = Math.random() > 0.45;
      return {
        type: 'number_keypad',
        text: isStory
          ? `${nameA} punya ${a} ${item.name}, lalu diberi ${b} ${item.name} lagi oleh ${nameB}. Berapa ${item.name} ${nameA} sekarang?`
          : `Hitunglah: ${a} + ${b} = ...`,
        speechText: isStory
          ? `${nameA} punya ${a} ${item.name}, lalu diberi ${b} lagi. Berapa jumlah ${item.name} sekarang?`
          : `${a} ditambah ${b} sama dengan berapa?`,
        hint: `Simpan angka ${a} di kepala, lalu hitung maju sebanyak ${b} langkah!`,
        answer: ans,
        aidCounters: ans,
        renderVisual: () => `
          <div class="flex items-center gap-2 flex-wrap justify-center bg-white p-3 rounded-2xl border-2 border-amber-200">
            <div class="flex flex-wrap gap-1 max-w-[140px] justify-center p-2 bg-amber-50 rounded-xl">${Array(a).fill(item.emoji).map(e => `<span class="text-2xl">${e}</span>`).join('')}</div>
            <span class="text-3xl font-black text-emerald-500">+</span>
            <div class="flex flex-wrap gap-1 max-w-[140px] justify-center p-2 bg-amber-50 rounded-xl">${Array(b).fill(item.emoji).map(e => `<span class="text-2xl">${e}</span>`).join('')}</div>
          </div>
        `
      };
    }

    if (topicId === 'sub_1') {
      const total = randInt(6, 16);
      const minus = randInt(2, total - 2);
      const ans = total - minus;
      return {
        type: 'number_keypad',
        text: `Ada ${total} ${item.name}, diambil ${minus} buah. Berapa sisanya?`,
        speechText: `Ada ${total} ${item.name}, diambil ${minus} buah. Sisa berapa ya?`,
        hint: `Hitung gambar ${item.name} yang tidak bertanda silang!`,
        answer: ans,
        aidCounters: total,
        renderVisual: () => {
          const keep = Array(ans).fill(0).map(() => `<div class="w-10 h-10 bg-white border-2 border-emerald-300 rounded-xl flex items-center justify-center text-xl">${item.emoji}</div>`).join('');
          const gone = Array(minus).fill(0).map(() => `<div class="w-10 h-10 bg-rose-50 border-2 border-rose-300 rounded-xl flex items-center justify-center text-xl opacity-45 relative">${item.emoji}<span class="absolute text-rose-600 font-black text-xl">✖</span></div>`).join('');
          return `<div class="flex flex-wrap gap-1.5 justify-center max-w-sm">${keep}${gone}</div>`;
        }
      };
    }

    if (topicId === 'shapes_1') {
      const shapes = [
        { name: 'Segitiga', sides: 3, svg: '<polygon points="80,15 145,125 15,125" fill="#FDE047" stroke="#CA8A04" stroke-width="5"/>' },
        { name: 'Persegi', sides: 4, svg: '<rect x="30" y="20" width="100" height="100" fill="#86EFAC" stroke="#16A34A" stroke-width="5"/>' },
        { name: 'Persegi Panjang', sides: 4, svg: '<rect x="15" y="35" width="130" height="75" fill="#93C5FD" stroke="#2563EB" stroke-width="5"/>' },
        { name: 'Lingkaran', sides: 0, svg: '<circle cx="80" cy="70" r="52" fill="#FDA4AF" stroke="#E11D48" stroke-width="5"/>' }
      ];
      const sh = pick(shapes);
      return {
        type: 'multiple_choice',
        text: `Apa nama bentuk bangun datar di bawah ini?`,
        speechText: `Perhatikan gambar ini. Apa nama bentuk bangun datar ini?`,
        hint: `Lihat jumlah sisinya: Segitiga punya 3 sisi, Persegi punya 4 sisi sama panjang, Lingkaran tidak punya sudut.`,
        answer: sh.name,
        options: ['Segitiga', 'Persegi', 'Persegi Panjang', 'Lingkaran'],
        renderVisual: () => `<svg viewBox="0 0 160 140" class="w-40 h-36 bg-white rounded-2xl border-2 border-amber-200 p-2">${sh.svg}</svg>`
      };
    }

    if (topicId === 'measure_1') {
      const a = randInt(3, 8);
      let b = randInt(3, 8);
      while (b === a) b = randInt(3, 8);
      const askLonger = Math.random() > 0.5;
      const ans = askLonger ? (a > b ? 'Pensil Merah' : 'Pensil Biru') : (a < b ? 'Pensil Merah' : 'Pensil Biru');
      return {
        type: 'multiple_choice',
        text: `Manakah yang ukurannya ${askLonger ? 'LEBIH PANJANG' : 'LEBIH PENDEK'}?`,
        speechText: `Lihat gambar dua pensil ini. Manakah yang ${askLonger ? 'lebih panjang' : 'lebih pendek'}?`,
        hint: `Perhatikan ujung kanan kedua pensil untuk melihat mana yang lebih panjang.`,
        answer: ans,
        options: ['Pensil Merah', 'Pensil Biru'],
        renderVisual: () => `
          <div class="w-full max-w-xs space-y-3 bg-white p-4 rounded-2xl border-2 border-amber-200">
            <div>
              <p class="text-xs font-bold text-rose-600 mb-1">Pensil Merah (${a} kotak)</p>
              <div class="h-5 bg-rose-400 rounded-r-full border-2 border-rose-600" style="width: ${a * 11}%"></div>
            </div>
            <div>
              <p class="text-xs font-bold text-sky-600 mb-1">Pensil Biru (${b} kotak)</p>
              <div class="h-5 bg-sky-400 rounded-r-full border-2 border-sky-600" style="width: ${b * 11}%"></div>
            </div>
          </div>
        `
      };
    }
  }

  /* -------------------- KELAS 2 -------------------- */
  if (grade === 2) {
    if (topicId === 'place_2') {
      const ratusan = randInt(1, 9);
      const puluhan = randInt(0, 9);
      const satuan = randInt(0, 9);
      const num = ratusan * 100 + puluhan * 10 + satuan;
      const targets = [
        { pos: 'Ratusan', digit: ratusan },
        { pos: 'Puluhan', digit: puluhan },
        { pos: 'Satuan', digit: satuan }
      ];
      // pastikan digit unik agar soal tidak ambigu
      const d1 = randInt(1, 9);
      let d2 = randInt(0, 9); while (d2 === d1) d2 = randInt(0, 9);
      let d3 = randInt(0, 9); while (d3 === d1 || d3 === d2) d3 = randInt(0, 9);
      const uniqueNum = d1 * 100 + d2 * 10 + d3;
      const ask = pick([
        { label: 'Ratusan', val: d1 },
        { label: 'Puluhan', val: d2 },
        { label: 'Satuan', val: d3 }
      ]);
      return {
        type: 'number_keypad',
        text: `Pada bilangan ${uniqueNum}, angka berapakah yang menempati nilai tempat ${ask.label}?`,
        speechText: `Pada bilangan ${uniqueNum}, angka berapa yang menempati tempat ${ask.label}?`,
        hint: `Urutan dari kanan adalah: Satuan, lalu Puluhan, lalu Ratusan.`,
        answer: ask.val,
        renderVisual: () => `
          <div class="text-5xl font-black tracking-widest text-amber-600 bg-white px-8 py-4 rounded-2xl border-2 border-amber-300 shadow-sm">${uniqueNum}</div>
        `
      };
    }

    if (topicId === 'addsub_2') {
      const isAdd = Math.random() > 0.45;
      const a = randInt(25, 78);
      const b = randInt(14, 49);
      if (isAdd) {
        return {
          type: 'number_keypad',
          text: `${nameA} mengumpulkan ${a} stiker, lalu mendapat ${b} stiker lagi. Berapa jumlah stikernya sekarang?`,
          speechText: `${a} ditambah ${b} sama dengan berapa?`,
          hint: `Jumlahkan satuannya dulu, jika lebih dari 9 simpan 1 ke bagian puluhan!`,
          answer: a + b,
          renderVisual: () => `
            <div class="text-4xl font-black text-amber-600 bg-white px-8 py-4 rounded-2xl border-2 border-amber-300">${a} + ${b} = ?</div>
          `
        };
      } else {
        const big = Math.max(a, b) + 15;
        const small = Math.min(a, b);
        return {
          type: 'number_keypad',
          text: `Di toko ada ${big} roti. Terjual ${small} roti. Berapa sisa roti sekarang?`,
          speechText: `Ada ${big} roti, terjual ${small}. Berapa sisanya?`,
          hint: `Kurangkan bersusun: jika satuan atas lebih kecil dari bawah, pinjam 1 puluhan (10)!`,
          answer: big - small,
          renderVisual: () => `
            <div class="text-4xl font-black text-rose-600 bg-white px-8 py-4 rounded-2xl border-2 border-rose-200">${big} − ${small} = ?</div>
          `
        };
      }
    }

    if (topicId === 'mult_2') {
      const groups = randInt(2, 5);
      const perGroup = randInt(2, 6);
      const ans = groups * perGroup;
      return {
        type: 'number_keypad',
        text: `Ada ${groups} piring. Setiap piring berisi ${perGroup} ${item.name}. Berapa seluruh ${item.name}? (${groups} × ${perGroup})`,
        speechText: `Ada ${groups} piring, tiap piring berisi ${perGroup} ${item.name}. ${groups} dikali ${perGroup} sama dengan berapa?`,
        hint: `Perkalian adalah penjumlahan berulang: ${Array(groups).fill(perGroup).join(' + ')}`,
        answer: ans,
        renderVisual: () => {
          const plates = Array(groups).fill(0).map(() => `
            <div class="bg-white border-2 border-amber-300 rounded-2xl p-2 flex flex-wrap gap-1 max-w-[90px] justify-center shadow-sm">
              ${Array(perGroup).fill(`<span class="text-xl">${item.emoji}</span>`).join('')}
            </div>
          `).join('');
          return `<div class="flex flex-wrap gap-2 justify-center">${plates}</div>`;
        }
      };
    }

    if (topicId === 'div_2') {
      const groups = randInt(2, 5);
      const perGroup = randInt(2, 6);
      const total = groups * perGroup;
      return {
        type: 'number_keypad',
        text: `${nameA} punya ${total} ${item.name} untuk dibagikan rata kepada ${groups} teman. Setiap teman dapat berapa buah?`,
        speechText: `${total} ${item.name} dibagi rata ke ${groups} teman. Masing-masing mendapat berapa?`,
        hint: `Cari angka yang jika dikalikan ${groups} hasilnya ${total}!`,
        answer: perGroup,
        renderVisual: () => `
          <div class="text-center bg-white px-6 py-4 rounded-2xl border-2 border-sky-200">
            <div class="text-3xl font-black text-sky-600 mb-1">${total} ÷ ${groups} = ?</div>
            <p class="text-xs font-bold text-slate-500">Dibagi sama rata ke ${groups} anak</p>
          </div>
        `
      };
    }

    if (topicId === 'frac_2') {
      const choices = [
        { num: 1, den: 2, str: '1/2' },
        { num: 1, den: 3, str: '1/3' },
        { num: 1, den: 4, str: '1/4' },
        { num: 2, den: 4, str: '2/4' },
        { num: 3, den: 4, str: '3/4' }
      ];
      const f = pick(choices);
      return {
        type: 'multiple_choice',
        text: `Bagian kue yang berwarna jingga menunjukkan pecahan berapa?`,
        speechText: `Lihat gambar kue yang diarsir berwarna jingga. Menunjukkan pecahan berapakah gambar ini?`,
        hint: `Angka atas (pembilang) = jumlah bagian yang diwarnai. Angka bawah (penyebut) = jumlah seluruh potongan kue.`,
        answer: f.str,
        options: makeUniqueOptions(f.str, ['1/2', '1/3', '1/4', '2/4', '3/4', '2/3']),
        renderVisual: () => svgFractionCircle(f.num, f.den)
      };
    }

    if (topicId === 'clock_2') {
      const hour = randInt(1, 12);
      const minute = pick([0, 30]);
      const hStr = String(hour).padStart(2, '0');
      const mStr = String(minute).padStart(2, '0');
      const ans = `${hStr}:${mStr}`;
      const d1 = `${String((hour % 12) + 1).padStart(2, '0')}:${mStr}`;
      const d2 = `${hStr}:${minute === 0 ? '30' : '00'}`;
      const d3 = `${String(((hour + 2) % 12) || 12).padStart(2, '0')}:${mStr}`;
      return {
        type: 'multiple_choice',
        text: `Pukul berapakah yang ditunjukkan oleh jam analog di bawah ini?`,
        speechText: `Perhatikan jarum pendek dan jarum panjang pada jam ini. Pukul berapakah sekarang?`,
        hint: `Jarum pendek menunjuk JAM, jarum panjang menunjuk MENIT (angka 12 = :00, angka 6 = :30).`,
        answer: ans,
        options: makeUniqueOptions(ans, [d1, d2, d3]),
        renderVisual: () => svgClock(hour, minute)
      };
    }

    if (topicId === 'money_2') {
      const price = pick([1000, 2000, 3000, 4000, 6000, 7000, 8000]);
      const pay = price < 5000 ? 5000 : 10000;
      const change = pay - price;
      return {
        type: 'multiple_choice',
        text: `${nameB} membeli buku seharga ${formatRp(price)} dan membayar dengan uang ${formatRp(pay)}. Berapa kembaliannya?`,
        speechText: `${nameB} membeli buku seharga ${price} rupiah, lalu membayar ${pay} rupiah. Berapa uang kembaliannya?`,
        hint: `Kembalian = Uang yang dibayar (${formatRp(pay)}) dikurangi Harga barang (${formatRp(price)}).`,
        answer: formatRp(change),
        options: makeUniqueOptions(formatRp(change), [
          formatRp(change + 1000),
          formatRp(Math.max(500, change - 1000)),
          formatRp(change + 2000),
          formatRp(change + 500)
        ]),
        renderVisual: () => `
          <div class="bg-white p-4 rounded-2xl border-2 border-emerald-300 text-center space-y-1">
            <div class="text-4xl">📒 💵</div>
            <p class="font-extrabold text-slate-700">Harga: <span class="text-rose-600">${formatRp(price)}</span></p>
            <p class="font-extrabold text-slate-700">Bayar: <span class="text-emerald-600">${formatRp(pay)}</span></p>
          </div>
        `
      };
    }
  }

  /* -------------------- KELAS 3 -------------------- */
  if (grade === 3) {
    if (topicId === 'thousands_3') {
      const a = randInt(1, 5) * 1000 + randInt(1, 9) * 100 + randInt(10, 90);
      const b = randInt(1, 3) * 1000 + randInt(1, 8) * 100;
      const isAdd = Math.random() > 0.4;
      const ans = isAdd ? a + b : a + 3000 - b;
      const left = isAdd ? a : a + 3000;
      return {
        type: 'number_keypad',
        text: `Hitung penjumlahan/pengurangan ribuan: ${formatNum(left)} ${isAdd ? '+' : '−'} ${formatNum(b)} = ...`,
        speechText: `Berapakah hasil dari ${left} ${isAdd ? 'ditambah' : 'dikurang'} ${b}?`,
        hint: `Susun ke bawah sesuai nilai tempatnya: satuan dengan satuan, ribuan dengan ribuan.`,
        answer: ans,
        renderVisual: () => `
          <div class="text-3xl font-black text-indigo-600 bg-white px-6 py-4 rounded-2xl border-2 border-indigo-200">
            ${formatNum(left)} ${isAdd ? '+' : '−'} ${formatNum(b)}
          </div>
        `
      };
    }

    if (topicId === 'mult_3') {
      const a = randInt(3, 9);
      const b = randInt(3, 9);
      return {
        type: 'number_keypad',
        text: `${a} × ${b} = Berapa?`,
        speechText: `${a} dikali ${b} sama dengan berapa?`,
        hint: `Ingat tabel perkalian ${a}, atau tambahkan angka ${b} sebanyak ${a} kali!`,
        answer: a * b,
        renderVisual: () => `
          <div class="text-5xl font-black text-purple-600 bg-white px-8 py-4 rounded-2xl border-2 border-purple-200 shadow-sm">${a} × ${b}</div>
        `
      };
    }

    if (topicId === 'div_3') {
      const b = randInt(3, 9);
      const q = randInt(4, 12);
      const a = b * q;
      return {
        type: 'number_keypad',
        text: `Ibu membuat ${a} kue untuk dimasukkan ke dalam ${b} toples sama banyak. Berapa kue di setiap toples?`,
        speechText: `${a} dibagi ${b} sama dengan berapa?`,
        hint: `Pikirkan: ${b} dikali berapa yang hasilnya ${a}?`,
        answer: q,
        renderVisual: () => `
          <div class="text-4xl font-black text-sky-600 bg-white px-8 py-4 rounded-2xl border-2 border-sky-200">${a} ÷ ${b} = ?</div>
        `
      };
    }

    if (topicId === 'frac_3') {
      const den = pick([4, 5, 6, 8]);
      const n1 = randInt(1, den - 2);
      const n2 = randInt(1, den - n1);
      const ans = `${n1 + n2}/${den}`;
      return {
        type: 'multiple_choice',
        text: `Berapakah hasil dari ${n1}/${den} + ${n2}/${den} ?`,
        speechText: `${n1} per ${den} ditambah ${n2} per ${den} sama dengan berapa?`,
        hint: `Jika penyebutnya (angka bawah) sudah sama, langsung jumlahkan pembilangnya (angka atas)!`,
        answer: ans,
        options: makeUniqueOptions(ans, [
          `${n1 + n2}/${den * 2}`,
          `${Math.max(1, n1 + n2 - 1)}/${den}`,
          `${n1 + n2 + 1}/${den}`,
          `${n1}/${den}`,
          `${n1 + n2}/${den + 2}`
        ]),
        renderVisual: () => `
          <div class="flex items-center gap-3 flex-wrap justify-center">
            ${svgFractionCircle(n1, den, '#3B82F6')}
            <span class="text-3xl font-black text-slate-700">+</span>
            ${svgFractionCircle(n2, den, '#10B981')}
          </div>
        `
      };
    }

    if (topicId === 'angle_3') {
      const angleSet = [
        { deg: 45, name: 'Sudut Lancip' },
        { deg: 90, name: 'Sudut Siku-siku' },
        { deg: 130, name: 'Sudut Tumpul' }
      ];
      const ang = pick(angleSet);
      return {
        type: 'multiple_choice',
        text: `Termasuk jenis sudut apakah gambar di bawah ini? (${ang.deg}°)`,
        speechText: `Perhatikan besar sudut ${ang.deg} derajat ini. Termasuk jenis sudut apakah ini?`,
        hint: `Lancip kurang dari 90°, Siku-siku tepat 90° (tegak lurus), Tumpul lebih dari 90°.`,
        answer: ang.name,
        options: ['Sudut Lancip', 'Sudut Siku-siku', 'Sudut Tumpul', 'Sudut Lurus'],
        renderVisual: () => svgAngle(ang.deg)
      };
    }

    if (topicId === 'perim_3') {
      const isSquare = Math.random() > 0.5;
      if (isSquare) {
        const s = randInt(4, 15);
        return {
          type: 'number_keypad',
          text: `Berapakah KELILING persegi dengan panjang sisi ${s} cm?`,
          speechText: `Berapa keliling persegi dengan panjang sisi ${s} sentimeter?`,
          hint: `Keliling Persegi = 4 × sisi (${s} + ${s} + ${s} + ${s}).`,
          answer: 4 * s,
          renderVisual: () => `
            <div class="w-28 h-28 bg-amber-100 border-4 border-amber-500 rounded-lg flex flex-col items-center justify-center font-black text-amber-800">
              <span>Persegi</span>
              <span class="text-xs">s = ${s} cm</span>
            </div>
          `
        };
      } else {
        const p = randInt(6, 15);
        const l = randInt(3, p - 1);
        return {
          type: 'number_keypad',
          text: `Hitung KELILING persegi panjang dengan panjang ${p} cm dan lebar ${l} cm!`,
          speechText: `Hitung keliling persegi panjang dengan panjang ${p} dan lebar ${l} sentimeter.`,
          hint: `Keliling Persegi Panjang = 2 × (panjang + lebar) = ${p} + ${l} + ${p} + ${l}.`,
          answer: 2 * (p + l),
          renderVisual: () => `
            <div class="w-40 h-24 bg-sky-100 border-4 border-sky-500 rounded-lg flex flex-col items-center justify-center font-black text-sky-800">
              <span>p = ${p} cm</span>
              <span class="text-sm">l = ${l} cm</span>
            </div>
          `
        };
      }
    }

    if (topicId === 'units_3') {
      const mode = pick(['m_cm', 'kg_g', 'jam_mnt']);
      if (mode === 'm_cm') {
        const m = randInt(2, 9);
        return {
          type: 'number_keypad',
          text: `${m} meter = ... cm`,
          speechText: `${m} meter sama dengan berapa sentimeter?`,
          hint: `Ingat: 1 meter = 100 cm!`,
          answer: m * 100,
          renderVisual: () => `<div class="text-3xl font-black text-amber-600 bg-white px-6 py-4 rounded-2xl border-2 border-amber-200">📏 ${m} m = ... cm</div>`
        };
      } else if (mode === 'kg_g') {
        const kg = randInt(2, 8);
        return {
          type: 'number_keypad',
          text: `Berat semangka ${kg} kg. Berapa gram berat semangka itu?`,
          speechText: `${kg} kilogram sama dengan berapa gram?`,
          hint: `Ingat: 1 kg = 1.000 gram!`,
          answer: kg * 1000,
          renderVisual: () => `<div class="text-3xl font-black text-emerald-600 bg-white px-6 py-4 rounded-2xl border-2 border-emerald-200">⚖️ ${kg} kg = ... gram</div>`
        };
      } else {
        const jam = randInt(2, 5);
        return {
          type: 'number_keypad',
          text: `${nameA} belajar selama ${jam} jam. Berapa menitkah itu?`,
          speechText: `${jam} jam sama dengan berapa menit?`,
          hint: `Ingat: 1 jam = 60 menit!`,
          answer: jam * 60,
          renderVisual: () => `<div class="text-3xl font-black text-sky-600 bg-white px-6 py-4 rounded-2xl border-2 border-sky-200">⏱️ ${jam} jam = ... menit</div>`
        };
      }
    }
  }

  /* -------------------- KELAS 4 -------------------- */
  if (grade === 4) {
    if (topicId === 'round_4') {
      const mode = Math.random() > 0.5;
      if (mode) {
        const base = randInt(2, 9) * 100 + randInt(1, 9) * 10 + pick([2, 3, 7, 8]);
        const ans = Math.round(base / 10) * 10;
        return {
          type: 'number_keypad',
          text: `Bulatkan bilangan ${base} ke PULUHAN terdekat!`,
          speechText: `Bulatkan bilangan ${base} ke puluhan terdekat.`,
          hint: `Lihat angka satuannya: jika 1-4 bulatkan ke bawah, jika 5-9 bulatkan ke atas!`,
          answer: ans,
          renderVisual: () => `<div class="text-4xl font-black text-amber-600 bg-white px-8 py-4 rounded-2xl border-2 border-amber-300">${base} ≈ ...</div>`
        };
      } else {
        const a = randInt(4, 9);
        const b = randInt(3, 8);
        const c = randInt(10, 30);
        return {
          type: 'number_keypad',
          text: `Hitung operasi campuran: ${c} + (${a} × ${b}) = ...`,
          speechText: `Berapa hasil dari ${c} ditambah ${a} dikali ${b}?`,
          hint: `Kerjakan perkalian atau di dalam kurung terlebih dahulu!`,
          answer: c + (a * b),
          renderVisual: () => `<div class="text-3xl font-black text-indigo-600 bg-white px-6 py-4 rounded-2xl border-2 border-indigo-200">${c} + (${a} × ${b})</div>`
        };
      }
    }

    if (topicId === 'fpb_kpk_4') {
      const pairs = [
        [4, 6], [6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]
      ];
      const [a, b] = pick(pairs);
      const askKpk = Math.random() > 0.45;
      if (askKpk) {
        const ans = lcm(a, b);
        return {
          type: 'number_keypad',
          text: `Lampu A menyala tiap ${a} detik, lampu B tiap ${b} detik. Tiap berapa detik keduanya menyala bersama? (KPK dari ${a} dan ${b})`,
          speechText: `Tentukan K P K dari ${a} dan ${b}.`,
          hint: `Cari kelipatan terkecil yang sama dari ${a} dan ${b}!`,
          answer: ans,
          renderVisual: () => `
            <div class="bg-white px-6 py-4 rounded-2xl border-2 border-purple-200 text-center">
              <p class="text-2xl font-black text-purple-600">KPK (${a}, ${b}) = ?</p>
              <p class="text-xs text-slate-500 font-bold mt-1">Kelipatan ${a}: ${a}, ${2*a}, ${3*a}, ...</p>
            </div>
          `
        };
      } else {
        const ans = gcd(a, b);
        return {
          type: 'number_keypad',
          text: `Tentukan FPB (Faktor Persekutuan Terbesar) dari ${a} dan ${b}!`,
          speechText: `Tentukan F P B dari ${a} dan ${b}.`,
          hint: `Cari bilangan terbesar yang bisa membagi habis ${a} dan ${b}!`,
          answer: ans,
          renderVisual: () => `<div class="text-3xl font-black text-emerald-600 bg-white px-6 py-4 rounded-2xl border-2 border-emerald-200">FPB (${a}, ${b}) = ?</div>`
        };
      }
    }

    if (topicId === 'dec_pct_4') {
      const bank = [
        { q: '1/2', dec: '0,5', pct: '50%' },
        { q: '1/4', dec: '0,25', pct: '25%' },
        { q: '3/4', dec: '0,75', pct: '75%' },
        { q: '1/5', dec: '0,2', pct: '20%' },
        { q: '2/5', dec: '0,4', pct: '40%' },
        { q: '3/10', dec: '0,3', pct: '30%' }
      ];
      const itemF = pick(bank);
      const toPct = Math.random() > 0.5;
      if (toPct) {
        return {
          type: 'multiple_choice',
          text: `Ubahlah pecahan ${itemF.q} menjadi bentuk PERSEN!`,
          speechText: `Ubahlah pecahan ${itemF.q} menjadi bentuk persen.`,
          hint: `Caranya kalikan pecahan dengan 100%!`,
          answer: itemF.pct,
          options: makeUniqueOptions(itemF.pct, ['50%', '25%', '75%', '20%', '40%', '30%']),
          renderVisual: () => `<div class="text-4xl font-black text-amber-600 bg-white px-8 py-4 rounded-2xl border-2 border-amber-300">${itemF.q} = ... %</div>`
        };
      } else {
        return {
          type: 'multiple_choice',
          text: `Bentuk DESIMAL dari pecahan ${itemF.q} adalah...`,
          speechText: `Berapa bentuk desimal dari pecahan ${itemF.q}?`,
          hint: `Bagilah pembilang dengan penyebutnya, atau ubah penyebut menjadi 10 atau 100.`,
          answer: itemF.dec,
          options: makeUniqueOptions(itemF.dec, ['0,5', '0,25', '0,75', '0,2', '0,4', '0,3']),
          renderVisual: () => `<div class="text-4xl font-black text-sky-600 bg-white px-8 py-4 rounded-2xl border-2 border-sky-200">${itemF.q} = ...</div>`
        };
      }
    }

    if (topicId === 'area_4') {
      const shape = pick(['triangle', 'rect', 'para']);
      if (shape === 'triangle') {
        const a = randInt(3, 8) * 2; // genap agar hasil selalu bulat
        const t = randInt(4, 12);
        const area = (a * t) / 2;
        return {
          type: 'number_keypad',
          text: `Hitung LUAS segitiga dengan alas ${a} cm dan tinggi ${t} cm!`,
          speechText: `Hitung luas segitiga dengan alas ${a} dan tinggi ${t} sentimeter.`,
          hint: `Luas Segitiga = 1/2 × alas × tinggi.`,
          answer: area,
          renderVisual: () => `
            <svg viewBox="0 0 200 140" class="w-48 h-36 bg-white rounded-2xl border-2 border-amber-200 p-2">
              <polygon points="30,115 170,115 100,20" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
              <line x1="100" y1="20" x2="100" y2="115" stroke="#EF4444" stroke-width="2" stroke-dasharray="4,3"/>
              <text x="100" y="133" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400E">a = ${a} cm</text>
              <text x="130" y="75" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">t = ${t} cm</text>
            </svg>
          `
        };
      } else if (shape === 'para') {
        const a = randInt(5, 14);
        const t = randInt(4, 10);
        return {
          type: 'number_keypad',
          text: `Sebuah jajar genjang memiliki alas ${a} cm dan tinggi ${t} cm. Berapa luasnya?`,
          speechText: `Hitung luas jajar genjang dengan alas ${a} dan tinggi ${t} sentimeter.`,
          hint: `Luas Jajar Genjang = alas × tinggi.`,
          answer: a * t,
          renderVisual: () => `
            <svg viewBox="0 0 200 130" class="w-48 h-32 bg-white rounded-2xl border-2 border-amber-200 p-2">
              <polygon points="45,25 170,25 145,105 20,105" fill="#BFDBFE" stroke="#2563EB" stroke-width="3"/>
              <line x1="45" y1="25" x2="45" y2="105" stroke="#EF4444" stroke-width="2" stroke-dasharray="4,3"/>
              <text x="85" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E3A8A">a = ${a} cm</text>
              <text x="66" y="70" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">t=${t}</text>
            </svg>
          `
        };
      } else {
        const p = randInt(6, 15);
        const l = randInt(4, 10);
        return {
          type: 'number_keypad',
          text: `Sebuah kebun berbentuk persegi panjang berukuran ${p} m × ${l} m. Berapa luas kebun itu (m²)?`,
          speechText: `Hitung luas persegi panjang dengan panjang ${p} dan lebar ${l}.`,
          hint: `Luas Persegi Panjang = panjang × lebar.`,
          answer: p * l,
          renderVisual: () => `<div class="w-40 h-24 bg-emerald-100 border-4 border-emerald-500 rounded-xl flex items-center justify-center font-black text-emerald-800">${p} m × ${l} m</div>`
        };
      }
    }

    if (topicId === 'pattern_4') {
      const isPattern = Math.random() > 0.5;
      if (isPattern) {
        const start = randInt(2, 10);
        const step = randInt(3, 8);
        const seq = [start, start + step, start + 2 * step, start + 3 * step];
        const ans = start + 4 * step;
        return {
          type: 'number_keypad',
          text: `Lanjutkan pola bilangan berikut: ${seq.join(', ')}, ...`,
          speechText: `Lanjutkan pola bilangan ${seq.join(', ')}, angka berikutnya berapa?`,
          hint: `Perhatikan selisih antar angkanya: selalu bertambah ${step}!`,
          answer: ans,
          renderVisual: () => `<div class="text-2xl font-black text-purple-600 bg-white px-5 py-4 rounded-2xl border-2 border-purple-200">${seq.join('  →  ')}  →  <span class="text-rose-500">?</span></div>`
        };
      } else {
        const n = randInt(7, 25);
        const add = randInt(10, 30);
        return {
          type: 'number_keypad',
          text: `Temukan nilai n yang benar pada kalimat matematika: n + ${add} = ${n + add}`,
          speechText: `N ditambah ${add} sama dengan ${n + add}. Berapakah nilai n?`,
          hint: `Untuk mencari n, kurangkan ${n + add} dengan ${add}!`,
          answer: n,
          renderVisual: () => `<div class="text-3xl font-black text-amber-600 bg-white px-8 py-4 rounded-2xl border-2 border-amber-300">n + ${add} = ${n + add}</div>`
        };
      }
    }

    if (topicId === 'chart_4') {
      const data = [
        { label: 'Apel', val: randInt(4, 14) },
        { label: 'Jeruk', val: randInt(4, 14) },
        { label: 'Mangga', val: randInt(4, 14) },
        { label: 'Melon', val: randInt(4, 14) }
      ];
      const total = data.reduce((s, d) => s + d.val, 0);
      return {
        type: 'number_keypad',
        text: `Berdasarkan diagram batang buah kesukaan siswa di bawah, berapakah TOTAL seluruh siswa?`,
        speechText: `Lihat diagram batang buah kesukaan siswa. Berapa jumlah seluruh siswanya?`,
        hint: `Jumlahkan angka di atas keempat batang: ${data.map(d => d.val).join(' + ')}.`,
        answer: total,
        renderVisual: () => svgBarChart(data)
      };
    }
  }

  /* -------------------- KELAS 5 -------------------- */
  if (grade === 5) {
    if (topicId === 'frac_op_5') {
      const bank = [
        { q: '1/2 + 1/3', ans: '5/6', dist: ['2/5', '2/6', '4/6'] },
        { q: '1/2 + 1/4', ans: '3/4', dist: ['2/6', '1/3', '2/4'] },
        { q: '3/4 − 1/2', ans: '1/4', dist: ['2/2', '1/2', '2/4'] },
        { q: '2/3 × 3/4', ans: '1/2', dist: ['6/7', '5/12', '2/4'] },
        { q: '0,5 × 0,4', ans: '0,2', dist: ['2,0', '0,02', '0,9'] },
        { q: '1,2 + 0,85', ans: '2,05', dist: ['1,97', '2,5', '1,85'] }
      ];
      const itemQ = pick(bank);
      return {
        type: 'multiple_choice',
        text: `Berapa hasil dari ${itemQ.q} ?`,
        speechText: `Hitunglah hasil dari ${itemQ.q.replace('×', 'dikali').replace('−', 'dikurang')}.`,
        hint: `Untuk tambah/kurang pecahan, samakan penyebutnya dulu. Untuk desimal, luruskan tanda komanya.`,
        answer: itemQ.ans,
        options: makeUniqueOptions(itemQ.ans, itemQ.dist),
        renderVisual: () => `<div class="text-4xl font-black text-amber-600 bg-white px-8 py-4 rounded-2xl border-2 border-amber-300">${itemQ.q} = ?</div>`
      };
    }

    if (topicId === 'ratio_5') {
      const isScale = Math.random() > 0.5;
      if (isScale) {
        const cm = randInt(2, 8);
        const kmPerCm = pick([2, 3, 5, 10]); // 1:200.000 -> 2 km
        const scale = kmPerCm * 100000;
        const ans = `${cm * kmPerCm} km`;
        return {
          type: 'multiple_choice',
          text: `Skala peta 1 : ${formatNum(scale)}. Jika jarak di peta ${cm} cm, berapa jarak sebenarnya?`,
          speechText: `Skala peta 1 banding ${scale}. Jarak di peta ${cm} sentimeter. Berapa kilometer jarak sebenarnya?`,
          hint: `Jarak sebenarnya = Jarak peta × skala, lalu ubah cm ke km (dibagi 100.000).`,
          answer: ans,
          options: makeUniqueOptions(ans, [
            `${cm * kmPerCm * 10} km`,
            `${cm + kmPerCm} km`,
            `${(cm * kmPerCm) + 5} km`,
            `${(cm * kmPerCm) + 3} km`,
            `${Math.max(1, (cm * kmPerCm) - 2)} km`
          ]),
          renderVisual: () => `
            <div class="bg-white p-4 rounded-2xl border-2 border-sky-200 text-center">
              <div class="text-3xl mb-1">🗺️</div>
              <p class="font-black text-sky-700">Skala = 1 : ${formatNum(scale)}</p>
              <p class="text-sm font-bold text-slate-600">Jarak Peta = ${cm} cm</p>
            </div>
          `
        };
      } else {
        const r1 = randInt(2, 4);
        const r2 = randInt(3, 5);
        const mult = randInt(3, 6);
        const aVal = r1 * mult;
        const bVal = r2 * mult;
        return {
          type: 'number_keypad',
          text: `Perbandingan kelereng ${nameA} dan ${nameB} adalah ${r1} : ${r2}. Jika kelereng ${nameA} ada ${aVal} butir, berapa kelereng ${nameB}?`,
          speechText: `Perbandingan kelereng ${nameA} dan ${nameB} adalah ${r1} banding ${r2}. Jika milik ${nameA} ada ${aVal}, berapa milik ${nameB}?`,
          hint: `Bagilah ${aVal} dengan angka perbandingan ${nameA} (${r1}), lalu kalikan dengan ${r2}!`,
          answer: bVal,
          renderVisual: () => `<div class="text-2xl font-black text-purple-600 bg-white px-6 py-4 rounded-2xl border-2 border-purple-200">${nameA} : ${nameB} = ${r1} : ${r2}</div>`
        };
      }
    }

    if (topicId === 'speed_5') {
      const k = pick([40, 50, 60, 70, 80]);
      const w = randInt(2, 5);
      const j = k * w;
      const askDist = Math.random() > 0.5;
      if (askDist) {
        return {
          type: 'number_keypad',
          text: `Mobil melaju dengan kecepatan ${k} km/jam selama ${w} jam. Berapa km jarak yang ditempuh?`,
          speechText: `Mobil melaju ${k} kilometer per jam selama ${w} jam. Berapa jaraknya?`,
          hint: `Rumus: Jarak = Kecepatan × Waktu (${k} × ${w}).`,
          answer: j,
          renderVisual: () => `<div class="text-2xl font-black text-amber-600 bg-white px-6 py-4 rounded-2xl border-2 border-amber-200">🚗 K = ${k} km/jam | W = ${w} jam</div>`
        };
      } else {
        return {
          type: 'number_keypad',
          text: `Jarak Kota A ke B adalah ${j} km. Jika ditempuh dalam waktu ${w} jam, berapa kecepatannya (km/jam)?`,
          speechText: `Jarak ${j} kilometer ditempuh dalam ${w} jam. Berapa kecepatannya?`,
          hint: `Rumus: Kecepatan = Jarak ÷ Waktu (${j} ÷ ${w}).`,
          answer: k,
          renderVisual: () => `<div class="text-2xl font-black text-emerald-600 bg-white px-6 py-4 rounded-2xl border-2 border-emerald-200">🚗 J = ${j} km | W = ${w} jam</div>`
        };
      }
    }

    if (topicId === 'volume_5') {
      const isCube = Math.random() > 0.5;
      if (isCube) {
        const s = randInt(3, 10);
        return {
          type: 'number_keypad',
          text: `Hitung VOLUME kubus dengan panjang sisi ${s} cm! (cm³)`,
          speechText: `Hitung volume kubus dengan sisi ${s} sentimeter.`,
          hint: `Volume Kubus = s × s × s (${s} × ${s} × ${s}).`,
          answer: s * s * s,
          renderVisual: () => svgCuboid(s, s, s, true)
        };
      } else {
        const p = randInt(5, 12);
        const l = randInt(3, 6);
        const t = randInt(3, 6);
        return {
          type: 'number_keypad',
          text: `Hitung VOLUME balok dengan p = ${p} cm, l = ${l} cm, dan t = ${t} cm! (cm³)`,
          speechText: `Hitung volume balok dengan panjang ${p}, lebar ${l}, dan tinggi ${t} sentimeter.`,
          hint: `Volume Balok = panjang × lebar × tinggi.`,
          answer: p * l * t,
          renderVisual: () => svgCuboid(p, l, t, false)
        };
      }
    }

    if (topicId === 'comp_area_5') {
      const s = randInt(4, 10) * 2; // genap
      const hTri = randInt(3, 8);
      const areaSq = s * s;
      const areaTri = (s * hTri) / 2;
      return {
        type: 'number_keypad',
        text: `Bangun di bawah gabungan Persegi (sisi ${s} cm) dan Segitiga di atasnya (tinggi ${hTri} cm). Berapa LUAS totalnya?`,
        speechText: `Hitung luas gabungan persegi sisi ${s} sentimeter dan segitiga tinggi ${hTri} sentimeter.`,
        hint: `Luas Total = Luas Persegi (${s}×${s}) + Luas Segitiga (1/2 × ${s} × ${hTri}).`,
        answer: areaSq + areaTri,
        renderVisual: () => `
          <svg viewBox="0 0 180 175" class="w-44 h-44 bg-white rounded-2xl border-2 border-amber-200 p-2">
            <polygon points="45,75 135,75 90,20" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/>
            <rect x="45" y="75" width="90" height="80" fill="#93C5FD" stroke="#2563EB" stroke-width="2.5"/>
            <line x1="90" y1="20" x2="90" y2="75" stroke="#EF4444" stroke-width="2" stroke-dasharray="3,2"/>
            <text x="90" y="169" text-anchor="middle" font-size="11" font-weight="bold" fill="#1E3A8A">s = ${s} cm</text>
            <text x="114" y="55" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">t=${hTri}</text>
          </svg>
        `
      };
    }
  }

  /* -------------------- KELAS 6 -------------------- */
  if (grade === 6) {
    if (topicId === 'neg_6') {
      const op = pick(['add', 'sub', 'mul']);
      if (op === 'add') {
        const a = -randInt(3, 9);
        const b = randInt(2, 12);
        const ans = a + b;
        return {
          type: 'multiple_choice',
          text: `Suhu awal ${a}°C, lalu naik sebesar ${b}°C. Berapa suhunya sekarang? (${a} + ${b})`,
          speechText: `Negatif ${Math.abs(a)} ditambah ${b} sama dengan berapa?`,
          hint: `Gunakan garis bilangan: dari ${a}, bergerak ke kanan (tambah) sebanyak ${b} langkah.`,
          answer: String(ans),
          options: makeUniqueOptions(String(ans), [String(ans - 2), String(-Math.abs(ans)), String(Math.abs(a) + b), String(ans + 1), String(ans - 1)]),
          renderVisual: () => svgNumberLine(a >= -8 && a <= 8 ? a : 0)
        };
      } else if (op === 'sub') {
        const a = randInt(2, 7);
        const b = randInt(8, 15);
        const ans = a - b;
        return {
          type: 'multiple_choice',
          text: `Hitunglah: ${a} − ${b} = ...`,
          speechText: `${a} dikurang ${b} sama dengan berapa?`,
          hint: `Jika angka pengurang lebih besar, hasilnya bilangan negatif!`,
          answer: String(ans),
          options: makeUniqueOptions(String(ans), [String(Math.abs(ans)), String(ans - 2), String(ans + 1), String(ans + 3)]),
          renderVisual: () => svgNumberLine(a)
        };
      } else {
        const a = -randInt(2, 7);
        const b = randInt(3, 8);
        const ans = a * b;
        return {
          type: 'multiple_choice',
          text: `Berapakah hasil dari (${a}) × ${b} ?`,
          speechText: `Negatif ${Math.abs(a)} dikali ${b} sama dengan berapa?`,
          hint: `Ingat aturan: Negatif × Positif = Negatif!`,
          answer: String(ans),
          options: makeUniqueOptions(String(ans), [String(Math.abs(ans)), String(ans + 4), String(ans - 4), String(ans + 2)]),
          renderVisual: () => `<div class="text-4xl font-black text-rose-600 bg-white px-8 py-4 rounded-2xl border-2 border-rose-200">(${a}) × ${b} = ?</div>`
        };
      }
    }

    if (topicId === 'disc_6') {
      const price = pick([50000, 80000, 100000, 120000, 200000]);
      const discPct = pick([10, 20, 25, 50]);
      const finalPrice = price - (price * discPct) / 100;
      return {
        type: 'multiple_choice',
        text: `Harga sebuah tas ${formatRp(price)} mendapat diskon ${discPct}%. Berapa harga yang harus dibayar?`,
        speechText: `Harga tas ${price} rupiah diskon ${discPct} persen. Berapa yang harus dibayar?`,
        hint: `Hitung potongan diskon = ${discPct}% × ${formatRp(price)}, lalu kurangkan dari harga awal.`,
        answer: formatRp(finalPrice),
        options: makeUniqueOptions(formatRp(finalPrice), [
          formatRp((price * discPct) / 100),
          formatRp(finalPrice + 10000),
          formatRp(Math.max(10000, finalPrice - 10000)),
          formatRp(finalPrice + 5000)
        ]),
        renderVisual: () => `
          <div class="bg-white p-4 rounded-2xl border-2 border-pink-300 text-center">
            <div class="text-4xl mb-1">🎒 🏷️</div>
            <p class="font-black text-slate-700">${formatRp(price)}</p>
            <span class="inline-block bg-rose-500 text-white text-xs font-black px-3 py-1 rounded-full mt-1">DISKON ${discPct}%</span>
          </div>
        `
      };
    }

    if (topicId === 'circle_6') {
      const isCyl = Math.random() > 0.55;
      if (isCyl) {
        const r = 7;
        const t = randInt(5, 12);
        const vol = 22 * 7 * t; // (22/7)*7*7*t = 154 * t
        return {
          type: 'number_keypad',
          text: `Hitung VOLUME tabung dengan jari-jari r = ${r} cm dan tinggi t = ${t} cm! (π = 22/7)`,
          speechText: `Hitung volume tabung dengan jari-jari ${r} dan tinggi ${t} sentimeter.`,
          hint: `Volume Tabung = π × r × r × t = (22/7) × ${r} × ${r} × ${t}.`,
          answer: vol,
          renderVisual: () => svgCylinder(r, t)
        };
      } else {
        const r = pick([7, 14]);
        const askArea = Math.random() > 0.5;
        const ans = askArea ? (22 * r * r) / 7 : (2 * 22 * r) / 7;
        return {
          type: 'number_keypad',
          text: `Sebuah lingkaran berjari-jari r = ${r} cm. Hitung ${askArea ? 'LUAS' : 'KELILING'} lingkaran tersebut! (π = 22/7)`,
          speechText: `Lingkaran dengan jari-jari ${r} sentimeter. Hitung ${askArea ? 'luasnya' : 'kelilingnya'}.`,
          hint: askArea ? `Luas Lingkaran = π × r × r` : `Keliling Lingkaran = 2 × π × r`,
          answer: ans,
          renderVisual: () => `
            <svg viewBox="0 0 150 150" class="w-36 h-36">
              <circle cx="75" cy="75" r="55" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>
              <line x1="75" y1="75" x2="130" y2="75" stroke="#DC2626" stroke-width="2.5"/>
              <circle cx="75" cy="75" r="4" fill="#DC2626"/>
              <text x="102" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#991B1B">r=${r}</text>
            </svg>
          `
        };
      }
    }

    if (topicId === 'stats_6') {
      const mode = pick(['mean', 'median', 'modus']);
      if (mode === 'mean') {
        const base = randInt(6, 8);
        const arr = shuffle([base - 1, base, base, base + 1, base]);
        return {
          type: 'number_keypad',
          text: `Data nilai ulangan ${nameA}: ${arr.join(', ')}. Berapakah RATA-RATA (Mean) nilainya?`,
          speechText: `Tentukan nilai rata-rata dari data ${arr.join(', ')}.`,
          hint: `Mean = Jumlah semua data (${arr.reduce((a, b) => a + b, 0)}) dibagi banyak data (${arr.length}).`,
          answer: base,
          renderVisual: () => `<div class="text-2xl font-black text-sky-600 bg-white px-6 py-4 rounded-2xl border-2 border-sky-200">Data: ${arr.join(' , ')}</div>`
        };
      } else if (mode === 'median') {
        const sorted = [randInt(4, 5), randInt(6, 6), randInt(7, 8), randInt(9, 9), 10];
        const med = sorted[2];
        const mixed = shuffle(sorted);
        return {
          type: 'number_keypad',
          text: `Tentukan MEDIAN (nilai tengah) dari data: ${mixed.join(', ')}!`,
          speechText: `Tentukan nilai tengah atau median dari data ${mixed.join(', ')}.`,
          hint: `Urutkan dulu data dari yang terkecil ke terbesar, lalu ambil angka paling tengah!`,
          answer: med,
          renderVisual: () => `<div class="text-2xl font-black text-purple-600 bg-white px-6 py-4 rounded-2xl border-2 border-purple-200">Data: ${mixed.join(' , ')}</div>`
        };
      } else {
        const mod = pick([7, 8, 9]);
        const arr = shuffle([5, 6, mod, mod, mod, 10]);
        return {
          type: 'number_keypad',
          text: `Tentukan MODUS (nilai yang paling sering muncul) dari data: ${arr.join(', ')}!`,
          speechText: `Tentukan modus atau nilai yang paling sering muncul dari data ${arr.join(', ')}.`,
          hint: `Hitung angka mana yang muncul paling banyak!`,
          answer: mod,
          renderVisual: () => `<div class="text-2xl font-black text-emerald-600 bg-white px-6 py-4 rounded-2xl border-2 border-emerald-200">Data: ${arr.join(' , ')}</div>`
        };
      }
    }

    if (topicId === 'prob_6') {
      const isProb = Math.random() > 0.5;
      if (isProb) {
        const red = randInt(2, 4);
        const blue = randInt(1, 3);
        const total = red + blue;
        const ans = `${red}/${total}`;
        return {
          type: 'multiple_choice',
          text: `Di dalam kotak terdapat ${red} bola merah dan ${blue} bola biru. Berapa peluang terambil bola MERAH?`,
          speechText: `Ada ${red} bola merah dan ${blue} bola biru. Berapa peluang terambil bola merah?`,
          hint: `Peluang = (Banyak bola merah) per (Total semua bola).`,
          answer: ans,
          options: makeUniqueOptions(ans, [`${blue}/${total}`, `${red}/${blue}`, `1/${total}`, `${red}/${total + 1}`]),
          renderVisual: () => `
            <div class="flex gap-2 flex-wrap justify-center bg-white p-4 rounded-2xl border-2 border-amber-200">
              ${Array(red).fill('<span class="text-3xl">🔴</span>').join('')}
              ${Array(blue).fill('<span class="text-3xl">🔵</span>').join('')}
            </div>
          `
        };
      } else {
        const qty1 = 3;
        const pricePer = pick([4000, 5000, 6000]);
        const p1 = qty1 * pricePer;
        const qty2 = randInt(4, 7);
        const p2 = qty2 * pricePer;
        return {
          type: 'multiple_choice',
          text: `Harga ${qty1} buku tulis adalah ${formatRp(p1)}. Berapakah harga ${qty2} buku tulis yang sama?`,
          speechText: `Harga ${qty1} buku adalah ${p1} rupiah. Berapakah harga ${qty2} buku?`,
          hint: `Cari dulu harga 1 buku (${formatRp(p1)} ÷ ${qty1}), lalu kalikan dengan ${qty2}.`,
          answer: formatRp(p2),
          options: makeUniqueOptions(formatRp(p2), [
            formatRp(p2 + pricePer),
            formatRp(p2 - pricePer),
            formatRp(p2 + 2000)
          ]),
          renderVisual: () => `<div class="text-2xl font-black text-amber-700 bg-white px-6 py-4 rounded-2xl border-2 border-amber-200">📚 ${qty1} buku = ${formatRp(p1)}</div>`
        };
      }
    }
  }

  // Fallback
  return generateQuestionByTopic(1, 'add_1');
}
