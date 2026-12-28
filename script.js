// the game size always matches the window's shape, so there are no empty bars
const gameSize = () => {
  const ratio = window.innerWidth / window.innerHeight || 1.6;
  return ratio >= 4 / 3 ? [Math.round(600 * ratio), 600] : [800, Math.round(800 / ratio)];
};
let [W, H] = gameSize();
const PAL = { k: '#2b1d3f', w: '#fff7f0', p: '#ff8fb1', d: '#e0607e', m: '#7be0b0', g: '#3fae8c',
  y: '#ffd866', o: '#ff9f5a', v: '#a98bff', u: '#6c51c9', r: '#ff5d6c', c: '#8fe3ff' };

const ART = {
  heart: ['.kk..kk.', 'krrkkrrk', 'krwrrrrk', 'krrrrrrk', '.krrrrk.', '..krrk..', '...kk...'],
  gem: ['..kkk..', '.kcwck.', 'kcwccck', '.kccck.', '..kck..', '...k...'],
  star: ['...k...', '..kyk..', 'kkywykk', 'kyyyyyk', '.kyyyk.', '.kykyk.', '.kk.kk.']
};

// shades: [light, base, dark]
const FUR = ['#ffffff', '#fff0e8', '#d9bcd8'], MINT = ['#c4ffe4', '#6fdcab', '#379c86'],
  PLUM = ['#cdb6ff', '#9a7af0', '#5b43ad'], RED = ['#ff9a9a', '#f4526a', '#b02f5c'],
  GOLD = ['#fff3b0', '#ffcf4d', '#d98a2b'], PINK = ['#ffd0de', '#ff8fb1', '#d65c86'],
  SKY = ['#e5fbff', '#8fe3ff', '#4a9fd8'];

// each painter draws one frame (f = 0 or 1); outlines are added automatically
const SPRITES = {
  hero: [22, 24, (a, f) => {
    const GRAY = ['#c3c5d3', '#8e90a3', '#65677b'], WHITE = ['#ffffff', '#f6f4fa', '#cfcbe0'];
    for (let i = 0; i < 6; i++) {
      a.box(3, 3 + i, 2 + i, 1, GRAY[1]); a.box(17 - i, 3 + i, 2 + i, 1, GRAY[1]);
    }
    a.box(4, 6, 2, 3, PINK[1]); a.box(16, 6, 2, 3, PINK[1]);
    a.ell(18.5, 18 - f, 2, 4.5, GRAY); a.ell(18.5, 15 - f, 1.8, 1.8, WHITE);
    a.ell(11, 19, 6, 4, GRAY); a.ell(11, 20, 3, 3, WHITE); a.ell(11, 12.5, 9, 6.5, GRAY);
    a.ell(11, 15.5, 5, 3.2, WHITE); a.box(10, 7, 2, 7, WHITE[1]);
    a.box(7, 7, 1, 3, GRAY[2]); a.box(14, 7, 1, 3, GRAY[2]);
    a.box(6, 11, 2, 3, PAL.k); a.box(14, 11, 2, 3, PAL.k); a.box(6, 11, 1, 1, '#ffffff'); a.box(14, 11, 1, 1, '#ffffff');
    a.box(10, 14, 2, 1, PINK[2]); a.box(5, 18, 12, 1, RED[1]); a.box(10, 19, 2, 2, GOLD[1]);
    a.ell(7 - f, 22.5, 2.5, 1.2, WHITE); a.ell(15 + f, 22.5, 2.5, 1.2, WHITE);
  }],
  slime: [20, 17, (a, f) => {
    a.ell(10, 10 + f * 0.6, 8 + f, 6 - f * 0.6, MINT); a.ell(10, 4 + f, 2, 2, MINT);
    a.box(6, 4, 5, 3, MINT[2]); a.box(5, 7, 3, 2, MINT[0]);
    a.box(6, 10, 2, 3, PAL.k); a.box(12, 10, 2, 3, PAL.k); a.box(6, 10, 1, 1, '#ffffff'); a.box(12, 10, 1, 1, '#ffffff');
    a.box(9, 13, 2, 1, PAL.k); a.box(4, 13, 2, 1, PINK[1]); a.box(14, 13, 2, 1, PINK[1]);
  }],
  bat: [26, 16, (a, f) => {
    const y = f ? 10 : 6;
    for (const s of [-1, 1]) {
      a.ell(13 + s * 8, y, 4.5, 3, PLUM); a.ell(13 + s * 5, y + 1, 3, 3, PLUM);
      a.box(13 + s * 8, y + 2, 1, 2, null);
    }
    a.ell(13, 9, 5, 5, PLUM); a.box(9, 2, 2, 4, PLUM[1]); a.box(15, 2, 2, 4, PLUM[1]);
    a.box(10, 7, 2, 2, GOLD[1]); a.box(14, 7, 2, 2, GOLD[1]);
    a.box(11, 11, 1, 2, '#ffffff'); a.box(14, 11, 1, 2, '#ffffff');
  }],
  shroom: [20, 20, (a, f) => {
    a.ell(10, 14, 5, 4.5, FUR); a.ell(10, 7 + f, 9, 6, RED);
    a.box(2, 11 + f, 16, 1, FUR[2]);
    a.ell(6, 5 + f, 2, 1.5, FUR); a.ell(14, 7 + f, 1.5, 1.5, FUR); a.ell(11, 2.5 + f, 1.2, 1, FUR);
    a.box(7, 14, 2, 2, PAL.k); a.box(12, 14, 2, 2, PAL.k); a.box(9, 17, 2, 1, PINK[2]);
    a.box(6 - f, 18, 3, 2, FUR[2]); a.box(11 + f, 18, 3, 2, FUR[2]);
  }],
  boss: [44, 40, (a, f) => {
    a.ell(22, 26 + f, 20 + f, 13 - f, PLUM); a.ell(22, 20 + f, 14, 10, PLUM);
    a.box(13, 7 + f, 18, 5, GOLD[1]); a.box(13, 11 + f, 18, 1, GOLD[2]);
    for (const x of [13, 20, 28]) { a.box(x, 3 + f, 3, 4, GOLD[1]); a.box(x + 1, 2 + f, 1, 1, GOLD[0]); }
    a.box(21, 8 + f, 2, 2, RED[1]); a.box(15, 9 + f, 2, 2, SKY[1]); a.box(27, 9 + f, 2, 2, SKY[1]);
    for (const x of [12, 27]) { a.box(x, 20, 5, 6, PAL.k); a.box(x + 1, 21, 2, 2, '#ffffff'); }
    a.box(11, 17, 5, 2, PLUM[2]); a.box(28, 17, 5, 2, PLUM[2]);
    a.ell(22, 31, 6, 3 + f, RED); a.box(18, 28, 2, 2, '#ffffff'); a.box(24, 28, 2, 2, '#ffffff');
    a.ell(8, 28, 2.5, 1.5, PINK); a.ell(36, 28, 2.5, 1.5, PINK); a.ell(10, 18, 2, 3, ['#ffffff', PLUM[0], PLUM[0]]);
  }],
  shot: [6, 6, a => { a.ell(3, 3, 2.5, 2.5, GOLD); a.box(2, 2, 1, 1, '#ffffff'); }],
  foe: [7, 7, a => { a.ell(3.5, 3.5, 2.8, 2.8, PINK); a.box(2, 2, 2, 2, '#ffffff'); }],
  tuft: [9, 6, a => { for (const [x, h] of [[1, 3], [3, 5], [5, 4], [7, 2]]) a.box(x, 6 - h, 1, h, '#4b6f8f'); }],
  flower: [9, 10, a => { a.box(4, 5, 1, 5, MINT[2]); for (const [x, y] of [[4, 2], [2, 4], [6, 4], [4, 6]]) a.ell(x + .5, y, 1.6, 1.6, PINK); a.box(4, 3, 1, 2, GOLD[1]); }],
  rock: [14, 9, a => { a.ell(7, 5.5, 6, 3.5, ['#8d86b8', '#675f94', '#453d6e']); a.ell(5, 4, 2, 1, MINT); }],
  lamp: [11, 18, a => { a.box(5, 8, 1, 10, '#6c51c9'); a.ell(5.5, 5, 4, 4, GOLD); a.box(3, 1, 5, 1, RED[2]); }]
};

const FOES = {
  slime:  { hp: 3,  speed: 75,  score: 10,  scale: 1, color: 0x7be0b0 },
  mini:   { hp: 1,  speed: 125, score: 5,   scale: 0.6, color: 0x7be0b0, art: 'slime' },
  big:    { hp: 10, speed: 50,  score: 30,  scale: 1.7, color: 0x7be0b0, art: 'slime' },
  bat:    { hp: 2,  speed: 135, score: 15,  scale: 1, color: 0xa98bff },
  shroom: { hp: 5,  speed: 60,  score: 25,  scale: 1, color: 0xff5d6c },
  boss:   { hp: 90, speed: 45,  score: 500, scale: 1, color: 0xffd866 }
};

const UPGRADES = [
  ['Rapid paws', 'Fire 18% faster', s => s.rate *= 0.82],
  ['Sugar punch', '+1 damage', s => s.dmg += 1],
  ['Split shot', '+1 projectile', s => s.shots += 1],
  ['Skewer', 'Shots pierce +1 foe', s => s.pierce += 1],
  ['Zoomies', 'Move 12% faster', s => s.speed *= 1.12],
  ['Slippery', 'Dash recharges 25% faster', s => s.dashCd *= 0.75],
  ['Big heart', '+1 max heart, full heal', s => { s.maxHp++; s.hp = s.maxHp; }],
  ['Star pouch', '+2 star bombs', s => s.bombs += 2]
];

let audio;
function beep(freq, dur = 0.08, type = 'square', vol = 0.04, slide = 0) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + dur);
  } catch (e) { /* sound is optional */ }
}

class Game extends Phaser.Scene {
  create() {
    this.makeTextures();
    this.scenery = this.hud2 = this.ui = null;
    this.layout();
    this.fireflies();
    this.shadows = this.add.graphics().setDepth(2);

    this.stats = { hp: 5, maxHp: 5, speed: 230, rate: 230, dmg: 1, shots: 1, pierce: 0, dashCd: 1100, bombs: 2 };
    this.state = 'title';
    this.wave = this.score = this.combo = this.comboT = 0;
    this.fireT = this.dashT = this.dashing = this.invuln = this.spawnT = 0;
    this.queue = [];
    this.pending = [];

    this.player = this.physics.add.sprite(W / 2, H / 2, 'hero').setDepth(5).setCollideWorldBounds(true);
    this.player.body.setSize(24, 28);
    this.shots = this.physics.add.group();
    this.foes = this.physics.add.group();
    this.bullets = this.physics.add.group();
    this.drops = this.physics.add.group();

    this.physics.add.overlap(this.shots, this.foes, (s, f) => this.hitFoe(s, f));
    this.physics.add.overlap(this.player, this.foes, () => this.hurt());
    this.physics.add.overlap(this.player, this.bullets, (p, b) => {
      if (this.dashing <= 0) { b.destroy(); this.hurt(); }
    });
    this.physics.add.overlap(this.player, this.drops, (p, d) => this.collect(d));

    this.keys = this.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE,Q,P,ENTER');
    this.input.keyboard.on('keydown-P', () => this.togglePause());
    this.input.keyboard.on('keydown-Q', () => this.bomb());
    this.input.keyboard.on('keydown-ENTER', () => this.advance());
    this.input.keyboard.on('keydown-F', () => this.scale.toggleFullscreen());
    this.input.on('pointerdown', () => this.advance());
    ['ONE', 'TWO', 'THREE'].forEach((k, i) =>
      this.input.keyboard.on('keydown-' + k, () => this.pick(i)));

    this.hud = this.text(16, 12, '', 22).setOrigin(0).setDepth(20);
    this.hud2 = this.text(W - 16, 12, '', 22).setOrigin(1, 0).setDepth(20).setAlign('right');
    this.hearts = [];
    this.panel('Santri Mayhem',
      'Defend the moon garden!\n\nWASD / arrows: move     Mouse: aim, hold to shoot\n' +
      'Space: dash through danger     Q: star bomb     P: pause     F: full screen\n\nClick or press Enter');
  }

  makeTextures() {
    if (this.textures.exists('hero')) return;
    const g = this.make.graphics({ add: false });
    const bake = (key, w, h, grid, px) => {
      g.clear();
      grid.forEach((col, i) => {
        if (!col) return;
        g.fillStyle(parseInt(col.slice(1), 16));
        g.fillRect((i % w) * px, Math.floor(i / w) * px, px, px);
      });
      g.generateTexture(key, w * px, h * px);
    };
    for (const [key, rows] of Object.entries(ART)) {
      bake(key, rows[0].length, rows.length, rows.flatMap(r => [...r].map(c => PAL[c])), 4);
    }
    for (const [key, [w, h, paint]] of Object.entries(SPRITES)) {
      for (let f = 0; f < 2; f++) {
        // 1px margin leaves room for the outline
        const W2 = w + 2, H2 = h + 2, grid = Array(W2 * H2).fill(null);
        const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < w && y < h) grid[(y + 1) * W2 + x + 1] = c; };
        paint({
          box: (x, y, bw, bh, c) => { for (let i = 0; i < bw; i++) for (let k = 0; k < bh; k++) set(x + i, y + k, c); },
          ell: (cx, cy, rx, ry, c) => {
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
              const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
              if (dx * dx + dy * dy > 1) continue;
              const light = dx + dy * 1.3;
              set(x, y, c[light < -0.8 ? 0 : light > 0.7 ? 2 : 1]);
            }
          }
        }, f);
        const out = grid.map((c, i) => c || ([i % W2 && grid[i - 1], i % W2 < W2 - 1 && grid[i + 1],
          grid[i - W2], grid[i + W2]].some(Boolean) ? PAL.k : null));
        bake(key + (f ? '2' : ''), W2, H2, out, 3);
      }
    }
    g.clear().fillStyle(0x2a2150).fillRect(0, 0, 128, 128);
    for (let i = 0; i < 90; i++) {
      g.fillStyle([0x30265a, 0x352a63, 0x251d47][i % 3]);
      g.fillRect(Phaser.Math.Between(0, 29) * 4, Phaser.Math.Between(0, 30) * 4, i % 3 ? 8 : 16, 4);
    }
    g.generateTexture('ground', 128, 128);
    g.destroy();
  }

  layout() {
    if (this.scenery) this.scenery.destroy();
    this.scenery = this.add.container(0, 0).setDepth(0);
    this.scenery.add(this.add.tileSprite(0, 0, W, H, 'ground').setOrigin(0));
    const rnd = new Phaser.Math.RandomDataGenerator(['moon']);
    for (let i = 0; i < W * H / 9000; i++) {
      this.scenery.add(this.add.image(rnd.between(20, W - 20), rnd.between(20, H - 20),
        rnd.weightedPick(['tuft', 'tuft', 'tuft', 'flower', 'rock'])).setAlpha(0.65));
    }
    for (const [x, y] of [[36, 120], [W - 36, 120], [36, H - 40], [W - 36, H - 40]]) {
      this.scenery.add([this.add.circle(x, y - 14, 60, 0xffcf4d, 0.1), this.add.image(x, y, 'lamp')]);
    }
    this.scenery.add(this.add.rectangle(W / 2, H / 2, W - 8, H - 8).setStrokeStyle(8, 0x6c51c9));
    this.physics.world.setBounds(0, 0, W, H);
    if (this.hud2) this.hud2.setX(W - 16);
    if (this.ui && this.ui.active) this.ui.setPosition((W - this.uiW) / 2, (H - this.uiH) / 2);
  }

  fireflies() {
    for (let i = 0; i < 22; i++) {
      const x = Phaser.Math.Between(0, W), y = Phaser.Math.Between(0, H);
      const fly = this.add.rectangle(x, y, 3, 3, 0xfff3b0).setDepth(9);
      this.tweens.add({ targets: fly, x: x + Phaser.Math.Between(-80, 80), y: y + Phaser.Math.Between(-60, 60),
        alpha: 0.1, duration: Phaser.Math.Between(1800, 4000), yoyo: true, repeat: -1 });
    }
  }

  drawShadows() {
    this.shadows.clear().fillStyle(0x000000, 0.3);
    [this.player, ...this.foes.getChildren()].forEach(e =>
      this.shadows.fillEllipse(e.x, e.y + e.displayHeight * (e.type_ === 'bat' ? 0.8 : 0.45), e.displayWidth * 0.7, e.displayHeight * 0.2));
  }

  text(x, y, str, size = 24, color = '#fff7f0') {
    return this.add.text(x, y, str, { fontFamily: '"Pixelify Sans", monospace', fontSize: size + 'px',
      shadow: { offsetY: 4, color: '#120c24', fill: true, stroke: true },
      color, align: 'center', stroke: '#2b1d3f', strokeThickness: 5 }).setOrigin(0.5);
  }

  panel(title, body) {
    this.ui = this.add.container(0, 0).setDepth(30);
    this.uiW = W;
    this.uiH = H;
    this.ui.add([this.add.rectangle(W / 2, H / 2, W * 4, H * 6, 0x1d1633, 0.82),
      this.text(W / 2, 150, title, 64, '#ff8fb1'), this.text(W / 2, 340, body, 22)]);
  }

  advance() {
    if (this.state === 'title') { this.ui.destroy(); this.state = 'play'; this.nextWave(); }
    else if (this.state === 'over' && this.time.now > this.lockUntil) this.scene.restart();
  }

  togglePause() {
    if (this.state === 'play') {
      this.state = 'pause'; this.physics.pause(); this.tweens.pauseAll(); this.panel('Paused', 'Press P to resume');
    } else if (this.state === 'pause') {
      this.state = 'play'; this.physics.resume(); this.tweens.resumeAll(); this.ui.destroy();
    }
  }

  nextWave() {
    const n = ++this.wave;
    if (n % 5 === 0) this.queue = ['boss'];
    else {
      const pool = ['slime', 'slime', 'slime'];
      if (n > 1) pool.push('bat', 'bat');
      if (n > 2) pool.push('shroom');
      if (n > 3) pool.push('big', 'shroom');
      this.queue = Array.from({ length: 6 + n * 3 }, () => Phaser.Utils.Array.GetRandom(pool));
    }
    this.spawnT = 900;
    this.banner(n % 5 === 0 ? 'King Jelly approaches!' : 'Wave ' + n);
  }

  banner(str) {
    const t = this.text(W / 2, H / 3, str, 48, '#ffd866').setDepth(15);
    this.tweens.add({ targets: t, alpha: 0, y: t.y - 50, delay: 800, duration: 600, onComplete: () => t.destroy() });
  }

  telegraph(type) {
    let x, y;
    do {
      x = Phaser.Math.Between(60, W - 60);
      y = Phaser.Math.Between(80, H - 60);
    } while (Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y) < 220);
    const mark = this.text(x, y, '!', 36, '#ff5d6c');
    this.pending.push({ type, x, y, mark, t: 700 });
  }

  spawn(type, x, y) {
    const d = FOES[type];
    const f = this.foes.create(x, y, d.art || type);
    f.setScale(d.scale).setDepth(type === 'boss' ? 3 : 4);
    f.setCollideWorldBounds(true);
    f.type_ = type;
    f.hp = f.maxHp = type === 'boss' ? d.hp * (this.wave / 5) : d.hp + Math.floor(this.wave / 6);
    f.cool = 1500;
    f.age = Math.random() * 9;
    return f;
  }

  update(time, delta) {
    if (this.state !== 'play') return;
    const k = this.keys, p = this.player, s = this.stats;
    this.fireT -= delta; this.dashT -= delta; this.dashing -= delta; this.invuln -= delta;
    if ((this.comboT -= delta) <= 0) this.combo = 0;

    // movement and dash
    const dir = new Phaser.Math.Vector2(
      (k.D.isDown || k.RIGHT.isDown) - (k.A.isDown || k.LEFT.isDown),
      (k.S.isDown || k.DOWN.isDown) - (k.W.isDown || k.UP.isDown)).normalize();
    if (Phaser.Input.Keyboard.JustDown(k.SPACE) && this.dashT <= 0 && dir.length()) {
      this.dashing = 160; this.dashT = s.dashCd;
      this.invuln = Math.max(this.invuln, 260);
      p.setVelocity(dir.x * 720, dir.y * 720);
      beep(300, 0.15, 'triangle', 0.08, 500);
    }
    if (this.dashing <= 0) p.setVelocity(dir.x * s.speed, dir.y * s.speed);
    else this.burst(p.x, p.y, 0x8fe3ff, 1);
    p.setAlpha(this.invuln > 0 && Math.floor(time / 70) % 2 ? 0.35 : 1);
    p.setFlipX(this.input.activePointer.worldX < p.x);
    p.setTexture(dir.length() && Math.floor(time / 120) % 2 ? 'hero2' : 'hero');
    p.setAngle(dir.length() ? Math.sin(time / 60) * 7 : 0);

    // shooting
    const ptr = this.input.activePointer;
    if (ptr.isDown && this.fireT <= 0) {
      this.fireT = s.rate;
      const aim = Phaser.Math.Angle.Between(p.x, p.y, ptr.worldX, ptr.worldY);
      for (let i = 0; i < s.shots; i++) {
        const a = aim + (i - (s.shots - 1) / 2) * 0.16;
        const b = this.shots.create(p.x, p.y, 'shot');
        b.setVelocity(Math.cos(a) * 620, Math.sin(a) * 620);
        b.pierce = s.pierce;
        b.seen = new Set();
      }
      beep(700, 0.05, 'square', 0.02, -300);
    }

    // spawning
    this.spawnT -= delta;
    if (this.queue.length && this.spawnT <= 0) {
      this.spawnT = Math.max(250, 900 - this.wave * 50);
      this.telegraph(this.queue.pop());
    }
    this.pending = this.pending.filter(q => {
      q.t -= delta;
      q.mark.setAlpha(Math.floor(q.t / 100) % 2 ? 1 : 0.3);
      if (q.t > 0) return true;
      q.mark.destroy();
      this.spawn(q.type, q.x, q.y);
      return false;
    });

    this.foes.getChildren().forEach(f => this.think(f, delta));

    [...this.shots.getChildren(), ...this.bullets.getChildren()].forEach(b => {
      if (b.x < 0 || b.x > W || b.y < 0 || b.y > H) b.destroy();
    });
    this.drops.getChildren().forEach(d => {
      if (Phaser.Math.Distance.Between(d.x, d.y, p.x, p.y) < 130) this.physics.moveToObject(d, p, 380);
      else d.setVelocity(0);
    });

    this.drawHud();
    this.drawShadows();
    if (!this.queue.length && !this.pending.length && !this.foes.countActive()) this.chooseUpgrade();
  }

  think(f, delta) {
    const p = this.player, d = FOES[f.type_];
    const a = Phaser.Math.Angle.Between(f.x, f.y, p.x, p.y);
    const dist = Phaser.Math.Distance.Between(f.x, f.y, p.x, p.y);
    f.age += delta / 1000;
    f.setTexture((d.art || f.type_) + (Math.floor(f.age * (f.type_ === 'bat' ? 10 : 4)) % 2 ? '2' : ''));
    f.cool -= delta;
    let angle = a, speed = d.speed;
    if (f.type_ === 'bat') angle += Math.sin(f.age * 6) * 1.1;
    else if (f.type_ === 'shroom') {
      if (dist < 180) angle += Math.PI;
      else if (dist < 300) angle += Math.PI / 2;
      if (f.cool <= 0) {
        f.cool = 1900;
        [-0.25, 0, 0.25].forEach(o => this.enemyShot(f, a + o, 220));
      }
    } else if (f.type_ === 'boss') {
      if (f.cool <= 0) {
        f.attack = ((f.attack || 0) + 1) % 3;
        f.cool = f.hp < f.maxHp / 2 ? 1000 : 1600;
        if (f.attack === 0) for (let i = 0; i < 18; i++) this.enemyShot(f, f.age + i * Math.PI / 9, 170);
        else if (f.attack === 1) for (let i = -3; i <= 3; i++) this.enemyShot(f, a + i * 0.14, 280);
        else for (let i = 0; i < 3; i++) this.spawn('mini', f.x + (i - 1) * 60, f.y + 60);
      }
    } else speed *= 0.7 + Math.abs(Math.sin(f.age * 4)) * 0.6; // slimes hop
    f.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
    f.setFlipX(p.x < f.x);
  }

  enemyShot(f, a, speed) {
    this.bullets.create(f.x, f.y, 'foe').setDepth(6).setVelocity(Math.cos(a) * speed, Math.sin(a) * speed);
  }

  hitFoe(shot, f) {
    if (!shot.active || !f.active || shot.seen.has(f)) return;
    shot.seen.add(f);
    if (shot.pierce-- <= 0) shot.destroy();
    this.damage(f, this.stats.dmg);
  }

  damage(f, amount) {
    f.hp -= amount;
    if (f.hp > 0) {
      f.setTintFill(0xffffff);
      this.time.delayedCall(60, () => f.active && f.clearTint());
      return;
    }
    const type = f.type_, d = FOES[type], x = f.x, y = f.y;
    f.destroy();
    this.combo++; this.comboT = 2200;
    const points = d.score * Math.min(5, 1 + Math.floor(this.combo / 8));
    this.score += points;
    this.burst(x, y, d.color, type === 'boss' ? 60 : 10);
    const t = this.text(x, y, '+' + points, 18, '#ffd866');
    this.tweens.add({ targets: t, y: y - 40, alpha: 0, duration: 600, onComplete: () => t.destroy() });
    beep(180, 0.12, 'sawtooth', 0.05, -120);
    if (type === 'big') [-30, 30].forEach(o => this.spawn('mini', x + o, y));
    if (type === 'boss') {
      this.cameras.main.shake(500, 0.02);
      ['heart', 'heart', 'star'].forEach((n, i) => this.drops.create(x + (i - 1) * 40, y, n));
    } else if (Math.random() < 0.16) {
      const r = Math.random();
      this.drops.create(x, y, r < 0.25 ? 'heart' : r < 0.35 ? 'star' : 'gem');
    }
  }

  burst(x, y, color, n) {
    for (let i = 0; i < n; i++) {
      const bit = this.add.rectangle(x, y, 6, 6, color).setDepth(8);
      this.tweens.add({ targets: bit, x: x + Phaser.Math.Between(-60, 60), y: y + Phaser.Math.Between(-60, 60),
        alpha: 0, scale: 0.3, duration: Phaser.Math.Between(200, 500), onComplete: () => bit.destroy() });
    }
  }

  bomb() {
    if (this.state !== 'play' || this.stats.bombs <= 0) return;
    this.stats.bombs--;
    this.cameras.main.flash(250, 255, 216, 102);
    this.cameras.main.shake(300, 0.015);
    this.bullets.clear(true, true);
    [...this.foes.getChildren()].forEach(f => this.damage(f, f.type_ === 'boss' ? 15 : 8));
    beep(90, 0.5, 'sawtooth', 0.15, 600);
  }

  hurt() {
    if (this.state !== 'play' || this.invuln > 0) return;
    this.stats.hp--;
    this.invuln = 1200;
    this.combo = 0;
    this.cameras.main.shake(200, 0.015);
    this.burst(this.player.x, this.player.y, 0xff8fb1, 16);
    beep(150, 0.3, 'square', 0.1, -100);
    if (this.stats.hp <= 0) this.gameOver();
  }

  collect(d) {
    const key = d.texture.key, s = this.stats;
    if (key === 'heart') s.hp = Math.min(s.maxHp, s.hp + 1);
    else if (key === 'star') s.bombs++;
    else this.score += 50;
    d.destroy();
    beep(600, 0.12, 'triangle', 0.1, 600);
  }

  drawHud() {
    const s = this.stats;
    while (this.hearts.length < s.maxHp)
      this.hearts.push(this.add.image(30 + this.hearts.length * 36, 62, 'heart').setDepth(20));
    this.hearts.forEach((h, i) => h.setAlpha(i < s.hp ? 1 : 0.2));
    const boss = this.foes.getChildren().find(f => f.type_ === 'boss');
    this.hud.setText(`Score ${this.score}` + (this.combo > 2 ? `   ${this.combo} combo!` : ''));
    this.hud2.setText(`Wave ${this.wave}   Bombs ${s.bombs}\nDash ${this.dashT <= 0 ? 'ready' : '...'}` +
      (boss ? `\nKing Jelly ${Math.ceil(100 * boss.hp / boss.maxHp)}%` : ''));
  }

  chooseUpgrade() {
    this.drops.getChildren().slice().forEach(d => this.collect(d));
    this.drawHud();
    this.state = 'upgrade';
    this.physics.pause();
    this.bullets.clear(true, true);
    this.shots.clear(true, true);
    this.player.setAlpha(1);
    this.lockUntil = this.time.now + 600;
    this.choices = Phaser.Utils.Array.Shuffle([...UPGRADES]).slice(0, 3);
    this.panel('Treat time!', '');
    this.choices.forEach(([name, desc], i) => {
      const x = W / 2 + (i - 1) * 270;
      const card = this.add.rectangle(x, 340, 240, 180, 0x6c51c9).setStrokeStyle(6, 0xfff7f0)
        .setInteractive({ useHandCursor: true });
      card.on('pointerover', () => card.setFillStyle(0xe0607e));
      card.on('pointerout', () => card.setFillStyle(0x6c51c9));
      card.on('pointerdown', () => this.pick(i));
      this.ui.add([card, this.text(x, 300, name, 26, '#ffd866'),
        this.text(x, 360, desc, 18).setWordWrapWidth(210), this.text(x, 405, `[${i + 1}]`, 18)]);
    });
  }

  pick(i) {
    if (this.state !== 'upgrade' || this.time.now < this.lockUntil) return;
    this.choices[i][2](this.stats);
    this.ui.destroy();
    this.physics.resume();
    this.state = 'play';
    this.invuln = 800;
    beep(500, 0.25, 'triangle', 0.1, 700);
    this.nextWave();
  }

  gameOver() {
    this.state = 'over';
    this.physics.pause();
    this.lockUntil = this.time.now + 900;
    let best = this.score;
    try {
      best = Math.max(best, Number(localStorage.getItem('mochiBest')) || 0);
      localStorage.setItem('mochiBest', best);
    } catch (e) { /* storage blocked */ }
    this.drawHud();
    this.panel('Squished!', `You reached wave ${this.wave}\nScore ${this.score}\nBest ${best}\n\nClick or press Enter to retry`);
  }
}

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  width: W,
  height: H,
  backgroundColor: '#3a3a42',
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: { gravity: { x: 0, y: 0 }, debug: false }
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [Game]
};

const game = new Phaser.Game(config);

// keep the canvas filling its container, whenever and however that changes size
function fitCanvas() {
  if (!window.innerWidth || !window.innerHeight) return;
  [W, H] = gameSize();
  game.scale.setGameSize(W, H);
  const scene = game.scene.getScene('default');
  if (scene && scene.player) scene.layout();
}
new ResizeObserver(() => game.isBooted && fitCanvas()).observe(document.getElementById('game'));
game.events.once('ready', fitCanvas);

// redraw the title text once the pixel font has loaded
document.fonts.load('24px "Pixelify Sans"').then(() => {
  const scene = game.scene.getScene('default');
  if (scene && scene.ui && scene.ui.active) scene.ui.list.forEach(o => o.updateText && o.updateText());
}).catch(() => {});
