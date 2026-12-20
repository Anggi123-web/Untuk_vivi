(() => {
  // === PENGATURAN WHATSAPP ANGGI ===
  const WHATSAPP_NUMBER = '6282210530242';
  const WHATSAPP_MESSAGE = 'Hai Anggi, makasih ya bunga lily pink-nya! Aku sayang kamu 🌸💗';

  const canvas = document.getElementById('pixelCanvas');
  const ctx = canvas.getContext('2d');
  const stage = document.getElementById('stage');
  const welcomeCard = document.getElementById('welcomeCard');
  const summonBtn = document.getElementById('summonBtn');
  const topBanner = document.getElementById('topBanner');
  const bottomDock = document.getElementById('bottomDock');
  const giftBtn = document.getElementById('giftBtn');
  const petalsBtn = document.getElementById('petalsBtn');
  const soundBtn = document.getElementById('soundBtn');
  const resetBtn = document.getElementById('resetBtn');
  const waBtn = document.getElementById('waBtn');

  if (waBtn) {
    waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    waBtn.addEventListener('click', (e) => e.stopPropagation());
  }

  let width = stage.clientWidth || window.innerWidth;
  let height = stage.clientHeight || window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = stage.clientWidth || window.innerWidth;
    height = stage.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }
  resize();
  window.addEventListener('resize', resize);

  // Palet warna pixel art Anggi & bunga lily pink
  const PALETTE = {
    O: '#2e1e2b', // outline gelap lembut
    W: '#ffffff', // bulu putih bersih
    S: '#ebe4ec', // bayangan bulu lembut
    T: '#b7b3c4', // loreng abu-abu manis
    E: '#ffb6cc', // telinga dalam pink
    B: '#ff9ebb', // pipi merona
    K: '#1d121c', // mata titik gelap
    C: '#6fc3ff', // dasi kupu-kupu biru muda Anggi
    c: '#3993dd', // bayangan dasi biru
    D: '#2a6b43', // outline tangkai & daun hijau
    G: '#4ea860', // hijau tangkai & daun
    g: '#8ee09e', // sorotan daun
    R: '#b52868', // outline kelopak lily pink
    P: '#ff4f97', // pink dalam lily
    p: '#ff8fc4', // pink utama lily
    L: '#ffe3f1', // sorotan kelopak lily
    Y: '#ffd859', // benang sari kuning
    y: '#ff9f2e', // aksen benang sari oranye
  };

  // =========================================================================
  // ANGGI (Cowok) — 42x44 pixel, berdiri tegak memeluk tangkai bunga lily pink
  // =========================================================================
  const ANGGI_TOP = [
    '..........................................', // 0
    '..............................RRR.........', // 1
    '.............................RLLpR........', // 2
    '............................RLpppLR.......', // 3
    '............................RLpPPpR.......', // 4
    '.......................RRR..RpPPPpR..RRR..', // 5
    '......................RLLpR.RpPPPpR.RLLpR.', // 6
    '......................RLppLRRpPPPpRRLppLR.', // 7
    '.......................RLpPpPPPPPpPPpPpR..', // 8
    '........................RRpPPPYYYPPPppRR..', // 9
    '.........................RpPPYYyyYYPPpR...', // 10
    '.........................RpPPPYYYYPPPpR...', // 11
    '........OO.......OO.......RRpPPPPPPppRR...', // 12
    '.......OWWO.....OWWO.....RLppPPppPPppLR...', // 13
    '......OWEEO.....OWEEO...RLppPRpPPpRRppLR..', // 14
    '......OWEEO.....OWEEO...RLpPR.RppR..RLpR..', // 15
    '.....OWWWOOOOOOOOWWWWO...RRR..RLLR...RR...', // 16
    '.....OWWWTWWTWWTWWWWWO....DG..RRR.........', // 17
    '....OWWWWTWWTWWTWWWWWWO..DGGD.............', // 18
    '....OWWWWWWWWWWWWWWWWWODGGD...............', // 19
    '....OTWWWWWWWWWWWWWWWODGGD................', // 20
    '....OWWWWKWWWWWWWKWWWDGGD.................', // 21
    '....OTWWWKWWWWWWWKWWODGGDDGDD.............', // 22
    '....OWWWBBWOWOWOWBBWODGGgGggGD............', // 23
    '.....OWWWWWWOWOWWWWWODGDDGggGD............', // 24
    '......OOWWWWWWWWWWWODGD.DDDD..............', // 25
    '.......OOWWWCccCWWODGD....................', // 26
    '........OWWCCcCCWODGD.....................', // 27
    '.......OWWWWWWWWWODGD.....................', // 28
    '......OWWWWWWOOODGD.......................', // 29
    '......OTWWWWOWWWDGD.......................', // 30
    '......OWWWWWOWWODGD.......................', // 31
    '..OO..OTWWWWOOODGDO.......................', // 32
    '.OWTO.OWWWWWWWODGWO.......................', // 33
    '.OWWO.OWWWWWWWOGWWO.......................', // 34
    '..OWWOOTWWWWWODGOWO.......................', // 35
    '...OOOWWWWWWODGOWO........................', // 36
    '.....OWWWWWODGWWOO........................', // 37
  ];

  const ANGGI_BLINK_21 = '....OWWWWWWWWWWWWWWWWDGGD.................';
  const ANGGI_BLINK_22 = '....OTWWKKWWWWWWKKWWODGGDDGDD.............';

  // 4 frame kaki waddle untuk Anggi (baris 38..43, panjang 42)
  const ANGGI_FEET = [
    [
      '......OWWWODGWWWO.........................', // 38
      '......OWWODG.OWWO.........................', // 39
      '.......OODG...OO..........................', // 40
      '........DG................................', // 41
      '..........................................', // 42
      '..........................................', // 43
    ],
    [
      '......OWWWODGWWWO.........................', // 38
      '......OWWODG.OWWO.........................', // 39
      '......OWWODG..OO..........................', // 40
      '.......OODG...............................', // 41
      '..........................................', // 42
      '..........................................', // 43
    ],
    [
      '......OWWWODGWWWO.........................', // 38
      '......OWWODG.OWWO.........................', // 39
      '.......OODG..OWWO.........................', // 40
      '........DG....OO..........................', // 41
      '..........................................', // 42
      '..........................................', // 43
    ],
    [
      '......OWWWODGWWWO.........................', // 38
      '......OWWODG.OWWO.........................', // 39
      '.......OODG...OO..........................', // 40
      '........DG................................', // 41
      '..........................................', // 42
      '..........................................', // 43
    ],
  ];

  function buildAnggiSprite(frameIndex, blinking) {
    const top = ANGGI_TOP.slice();
    if (blinking) {
      top[21] = ANGGI_BLINK_21;
      top[22] = ANGGI_BLINK_22;
    }
    return top.concat(ANGGI_FEET[frameIndex % ANGGI_FEET.length]);
  }

  // Sprite mini: bunga lily pink, hati, bintang kilau, kupu-kupu
  const PETAL_SPRITE = [
    '..RR...',
    '.RLLR..',
    'RLpPLR.',
    'RpPYpR.',
    '.RppR..',
    '..RR...',
  ];

  const HEART_SPRITE = [
    '.OO.OO.',
    'OPPOPPO',
    'OPLPPPO',
    '.OPPPO.',
    '..OPO..',
    '...O...',
  ];

  const STAR_SPRITE = [
    '..O..',
    '.OYO.',
    'OYYYO',
    '.OYO.',
    '..O..',
  ];

  const BUTTERFLY_FRAMES = [
    [
      'OO...OO',
      'OpO.OpO',
      'OYYOYYO',
      '.O.O.O.',
      '.OpOpO.',
      '..O.O..',
    ],
    [
      '.OO.OO.',
      '.OpOpO.',
      '.OYYYO.',
      '..OOO..',
      '..OpO..',
      '...O...',
    ],
  ];

  // Ucapan manis dari Anggi khusus untuk Vivi
  const ANGGI_MESSAGES = [
    'Lily pink untuk Vivi~ ✿',
    'Aku sayang kamu, Vivi! 💗',
    'Semoga hari Vivi indah! ✨',
    'For you, Vivi~ 🌸',
    'Jangan lupa senyum ya, Vivi! 💕',
    'Aku sayang kamu~ ✿',
  ];

  // Efek suara 8-bit halus
  let audioCtx = null;
  let soundEnabled = true;

  function playMeow(pitch = 580) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.36, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.94, now + 0.22);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch (_) {}
  }

  function playChime() {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((freq, idx) => {
        const now = audioCtx.currentTime + idx * 0.055;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.028, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      });
    } catch (_) {}
  }

  // State utama
  let started = false;
  let anggi = null;
  let msgIndex = 0;
  const particles = [];
  const petals = [];
  const butterflies = [];
  const meadowDecor = [];
  let tapMarker = null;

  function getGroundY() {
    return height - 176;
  }

  function getPixelScale() {
    if (width <= 340) return 3.8;
    if (width <= 420) return 4.3;
    return 4.6;
  }

  function initMeadowDecor() {
    meadowDecor.length = 0;
    const count = 9;
    for (let i = 0; i < count; i++) {
      meadowDecor.push({
        xRatio: (i + 0.4 + Math.random() * 0.3) / count,
        hasFlower: i % 2 === 0,
        flowerColor: i % 4 === 0 ? '#ff8fc4' : '#ffe066',
      });
    }
  }
  initMeadowDecor();

  class AnggiCat {
    constructor(startX) {
      this.name = 'Anggi';
      this.spriteW = 42;
      this.spriteH = 44;
      this.scale = getPixelScale();
      this.x = startX;
      this.y = getGroundY();
      this.vy = -8.5;
      this.onGround = false;
      this.dir = 1;
      this.speed = 1.25;
      this.frame = 0;
      this.frameTimer = 0;
      this.blinkTimer = 2 + Math.random() * 2.5;
      this.isBlinking = false;
      this.targetX = null;
      this.pauseTimer = 0;
      this.message = 'Lily pink untuk Vivi~ ✿';
      this.messageTimer = 3.8;
      this.bobOffset = 0;
      this.trailTimer = 0;
    }

    getBounds() {
      const w = this.spriteW * this.scale;
      const h = this.spriteH * this.scale;
      return {
        left: this.x - w * 0.45,
        right: this.x + w * 0.45,
        top: this.y - h,
        bottom: this.y,
      };
    }

    hop(customMsg) {
      if (this.onGround) {
        this.vy = -8.8;
        this.onGround = false;
      }
      if (customMsg) {
        this.message = customMsg;
      } else {
        msgIndex = (msgIndex + 1) % ANGGI_MESSAGES.length;
        this.message = ANGGI_MESSAGES[msgIndex];
      }
      this.messageTimer = 3.0;
      spawnHearts(this.x, this.y - this.spriteH * this.scale * 0.85, 4);
      playMeow(560 + Math.random() * 60);
    }

    update(dt) {
      this.scale = getPixelScale();
      const groundY = getGroundY();

      // Fisika lompatan
      this.vy += 26 * dt;
      this.y += this.vy;
      if (this.y >= groundY) {
        this.y = groundY;
        this.vy = 0;
        this.onGround = true;
      }

      const margin = Math.max(70, this.spriteW * this.scale * 0.38);

      if (this.pauseTimer > 0) {
        this.pauseTimer -= dt;
        this.frame = 0;
        this.bobOffset = 0;
      } else if (this.targetX !== null) {
        const diff = this.targetX - this.x;
        if (Math.abs(diff) > 8) {
          this.dir = diff > 0 ? 1 : -1;
          this.x += this.dir * this.speed * 1.5 * (dt * 60);
        } else {
          this.targetX = null;
          this.pauseTimer = 1.6;
          this.hop('Ini bunganya, Vivi~ ✿');
        }
      } else {
        this.x += this.dir * this.speed * (dt * 60);
        if (this.x > width - margin) {
          this.x = width - margin;
          this.dir = -1;
        } else if (this.x < margin) {
          this.x = margin;
          this.dir = 1;
        }
      }

      // Animasi langkah waddle 4 frame
      if (this.pauseTimer <= 0) {
        this.frameTimer += dt;
        if (this.frameTimer >= 0.16) {
          this.frameTimer = 0;
          this.frame = (this.frame + 1) % 4;
        }
        this.bobOffset = (this.frame === 1 || this.frame === 2) ? -Math.round(this.scale) : 0;
      }

      // Kedip mata
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        if (!this.isBlinking) {
          this.isBlinking = true;
          this.blinkTimer = 0.15;
        } else {
          this.isBlinking = false;
          this.blinkTimer = 2.2 + Math.random() * 3.0;
        }
      }

      if (this.messageTimer > 0) {
        this.messageTimer -= dt;
      }

      // Bintang kecil sesekali dari bunga lily pink
      this.trailTimer += dt;
      if (this.trailTimer >= 0.75) {
        this.trailTimer = 0;
        const fx = this.x + this.dir * (this.spriteW * this.scale * 0.28);
        const fy = this.y - this.spriteH * this.scale * 0.78;
        spawnSparkles(fx, fy, 1, true);
      }
    }

    draw(context) {
      const sprite = buildAnggiSprite(this.frame, this.isBlinking);
      const s = this.scale;
      const w = this.spriteW * s;
      const h = this.spriteH * s;
      const groundY = getGroundY();

      // Bayangan oval pixel di rumput
      const shadowRatio = Math.max(0.55, 1 - (groundY - this.y) / 140);
      context.fillStyle = 'rgba(53, 35, 48, 0.18)';
      const sw = Math.round(w * 0.42 * shadowRatio);
      const sh = Math.round(s * 2 * shadowRatio);
      context.fillRect(
        Math.round(this.x - sw / 2 - this.dir * s * 3),
        Math.round(groundY - s * 1.2),
        sw,
        sh
      );

      // Gambar sprite pixel Anggi membawa bunga lily pink
      context.save();
      context.translate(Math.round(this.x), Math.round(this.y + this.bobOffset));
      if (this.dir < 0) {
        context.scale(-1, 1);
      }
      const offsetX = -Math.round(w / 2);
      const offsetY = -h;
      const px = Math.ceil(s);

      for (let r = 0; r < sprite.length; r++) {
        const line = sprite[r];
        for (let c = 0; c < line.length; c++) {
          const ch = line[c];
          if (ch === '.') continue;
          const color = PALETTE[ch];
          if (!color) continue;
          context.fillStyle = color;
          context.fillRect(
            Math.round(offsetX + c * s),
            Math.round(offsetY + r * s),
            px,
            px
          );
        }
      }
      context.restore();

      // Label nama Anggi di bawah kaki
      const labelText = '♂ Anggi';
      context.save();
      context.font = 'bold 11px "Silkscreen", monospace';
      const lw = Math.round(context.measureText(labelText).width + 14);
      const lh = 22;
      const lx = Math.round(this.x - lw / 2 - this.dir * s * 2);
      const ly = Math.round(groundY + 6);

      context.fillStyle = '#cde9ff';
      context.fillRect(lx, ly, lw, lh);
      context.strokeStyle = '#352330';
      context.lineWidth = 2.5;
      context.strokeRect(lx, ly, lw, lh);

      context.fillStyle = '#24527a';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(labelText, lx + lw / 2, ly + lh / 2 + 1);
      context.restore();

      // Gelembung ucapan untuk Vivi di atas kepala
      if (this.messageTimer > 0 && this.message) {
        const alpha = Math.min(1, this.messageTimer * 2);
        context.save();
        context.globalAlpha = alpha;
        context.font = 'bold 10px "Silkscreen", monospace';
        const tw = context.measureText(this.message).width;
        const boxW = Math.round(tw + 18);
        const boxH = 26;
        const bx = Math.max(8, Math.min(width - boxW - 8, Math.round(this.x - boxW / 2)));
        const by = Math.round(this.y - h - 30 + this.bobOffset);

        context.fillStyle = '#fffcf9';
        context.fillRect(bx, by, boxW, boxH);
        context.strokeStyle = '#352330';
        context.lineWidth = 2.5;
        context.strokeRect(bx, by, boxW, boxH);

        context.fillStyle = '#352330';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(this.message, bx + boxW / 2, by + boxH / 2 + 1);
        context.restore();
      }
    }
  }

  function drawMiniSprite(sprite, x, y, scale, palette) {
    for (let r = 0; r < sprite.length; r++) {
      const row = sprite[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row[c];
        if (ch === '.') continue;
        const color = palette[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x + c * scale), Math.round(y + r * scale), scale, scale);
      }
    }
  }

  function spawnSparkles(x, y, count = 8, soft = false) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = soft ? 0.35 + Math.random() * 0.5 : 1.2 + Math.random() * 2.4;
      particles.push({
        type: Math.random() > 0.4 ? 'star' : 'dot',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (soft ? 0.35 : 1.1),
        size: soft ? 2 : 2.5,
        color: Math.random() > 0.5 ? '#ff6fa5' : '#ffd859',
        life: soft ? 0.75 : 0.7 + Math.random() * 0.4,
        maxLife: 1.1,
      });
    }
  }

  function spawnHearts(x, y, count = 4) {
    for (let i = 0; i < count; i++) {
      particles.push({
        type: 'heart',
        x: x + (Math.random() - 0.5) * 46,
        y: y + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -0.9 - Math.random() * 0.8,
        scale: 2.5,
        life: 1.1 + Math.random() * 0.4,
        maxLife: 1.5,
      });
    }
  }

  function spawnLilyPetals(count = 14) {
    for (let i = 0; i < count; i++) {
      petals.push({
        x: Math.random() * width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.75 + Math.random() * 0.9,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 1.8 + Math.random() * 1.4,
        scale: Math.random() > 0.5 ? 2.5 : 2,
      });
    }
  }

  function spawnButterflies() {
    butterflies.length = 0;
    for (let i = 0; i < 3; i++) {
      butterflies.push({
        x: 40 + Math.random() * (width - 80),
        y: 120 + Math.random() * Math.max(120, height * 0.35),
        vx: (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.45),
        phase: Math.random() * Math.PI * 2,
        wingTimer: 0,
        wingFrame: 0,
      });
    }
  }

  function giveFlowerMoment() {
    if (!anggi) return;
    anggi.pauseTimer = 0;
    anggi.targetX = width / 2;
    anggi.hop('Buat Vivi tersayang~ ✿');
    spawnHearts(width / 2, getGroundY() - 150, 6);
    spawnLilyPetals(14);
    playChime();
  }

  function summonAnggi() {
    started = true;
    welcomeCard.classList.add('hidden');
    topBanner.classList.remove('hidden');
    bottomDock.classList.remove('hidden');

    anggi = new AnggiCat(width / 2);

    spawnSparkles(width / 2, getGroundY() - 95, 12);
    spawnHearts(width / 2, getGroundY() - 145, 6);
    spawnLilyPetals(16);
    spawnButterflies();
    playChime();
    setTimeout(() => playMeow(580), 180);
  }

  function resetScene() {
    started = false;
    anggi = null;
    particles.length = 0;
    petals.length = 0;
    butterflies.length = 0;
    tapMarker = null;
    welcomeCard.classList.remove('hidden');
    topBanner.classList.add('hidden');
    bottomDock.classList.add('hidden');
  }

  // Event tombol & sentuh layar HP
  summonBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!started) summonAnggi();
  });

  giftBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    giveFlowerMoment();
  });

  petalsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    spawnLilyPetals(16);
    spawnHearts(width / 2, height * 0.36, 4);
    playChime();
  });

  soundBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? '♪ ON' : '♪ OFF';
  });

  resetBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    resetScene();
  });

  stage.addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.closest('.bottom-dock')) return;

    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    if (!started) {
      summonAnggi();
      return;
    }

    if (!anggi) return;

    // Cek apakah menyentuh Anggi
    const b = anggi.getBounds();
    if (cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom) {
      anggi.hop();
      spawnSparkles(cx, cy, 8);
      return;
    }

    // Sentuh area kosong: panggil Anggi berjalan ke titik tap
    spawnSparkles(cx, cy, 8);
    tapMarker = { x: cx, y: getGroundY() - 10, life: 1.2 };
    const safeX = Math.max(72, Math.min(width - 72, cx));
    anggi.pauseTimer = 0;
    anggi.targetX = safeX;
    anggi.message = 'Otw ke Vivi~ 🐾';
    anggi.messageTimer = 1.4;
    playChime();
  });

  function drawMeadowDecor() {
    const baseY = height - 204;
    for (const d of meadowDecor) {
      const x = Math.round(d.xRatio * width);
      const y = Math.round(baseY - 4);
      ctx.fillStyle = '#352330';
      ctx.fillRect(x, y - 6, 3, 6);
      ctx.fillRect(x + 5, y - 9, 3, 9);
      ctx.fillRect(x + 10, y - 5, 3, 5);
      ctx.fillStyle = '#7dcd89';
      ctx.fillRect(x + 1, y - 5, 2, 5);
      ctx.fillRect(x + 6, y - 8, 2, 8);
      ctx.fillRect(x + 11, y - 4, 2, 4);

      if (d.hasFlower) {
        const fx = x + 6;
        const fy = y - 13;
        ctx.fillStyle = d.flowerColor;
        ctx.fillRect(fx - 3, fy, 3, 3);
        ctx.fillRect(fx + 3, fy, 3, 3);
        ctx.fillRect(fx, fy - 3, 3, 3);
        ctx.fillRect(fx, fy + 3, 3, 3);
        ctx.fillStyle = '#fff6a8';
        ctx.fillRect(fx, fy, 3, 3);
      }
    }
  }

  let lastTime = performance.now();

  function animate(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    ctx.clearRect(0, 0, width, height);
    drawMeadowDecor();

    // Kupu-kupu pixel beterbangan lembut
    for (const bf of butterflies) {
      bf.phase += dt * 3.2;
      bf.x += bf.vx * (dt * 60);
      bf.y += Math.sin(bf.phase) * 0.55;
      bf.wingTimer += dt;
      if (bf.wingTimer > 0.16) {
        bf.wingTimer = 0;
        bf.wingFrame = 1 - bf.wingFrame;
      }
      if (bf.x < 18) bf.vx = Math.abs(bf.vx);
      if (bf.x > width - 36) bf.vx = -Math.abs(bf.vx);

      drawMiniSprite(BUTTERFLY_FRAMES[bf.wingFrame], bf.x, bf.y, 2.5, PALETTE);
    }

    // Kelopak bunga lily pink jatuh lembut
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.swayPhase += p.swaySpeed * dt;
      p.x += (p.vx + Math.sin(p.swayPhase) * 0.55) * (dt * 60);
      p.y += p.vy * (dt * 60);

      drawMiniSprite(PETAL_SPRITE, p.x, p.y, p.scale, PALETTE);

      if (p.y > height + 24) {
        if (started && petals.length <= 12) {
          p.y = -20;
          p.x = Math.random() * width;
        } else {
          petals.splice(i, 1);
        }
      }
    }

    // Penanda titik tap
    if (tapMarker) {
      tapMarker.life -= dt;
      if (tapMarker.life <= 0) {
        tapMarker = null;
      } else {
        ctx.save();
        ctx.globalAlpha = Math.min(1, tapMarker.life);
        drawMiniSprite(
          PETAL_SPRITE,
          tapMarker.x - 8,
          tapMarker.y - 10 - Math.sin(now / 120) * 3,
          2.5,
          PALETTE
        );
        ctx.restore();
      }
    }

    // Update & gambar Anggi
    if (anggi) {
      anggi.update(dt);
      anggi.draw(ctx);
    }

    // Partikel hati & bintang kilau
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * (dt * 60);
      pt.y += pt.vy * (dt * 60);
      if (pt.type !== 'heart') {
        pt.vy += 0.05 * (dt * 60);
      }

      const alpha = Math.max(0, pt.life / pt.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      if (pt.type === 'heart') {
        drawMiniSprite(HEART_SPRITE, pt.x, pt.y, pt.scale, PALETTE);
      } else if (pt.type === 'star') {
        drawMiniSprite(STAR_SPRITE, pt.x, pt.y, pt.size, PALETTE);
      } else {
        ctx.fillStyle = pt.color;
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 4, 4);
      }
      ctx.restore();
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
