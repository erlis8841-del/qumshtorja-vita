/**
 * Qumshtorja Vita — Quality Control Challenge
 * Pixel-art factory platformer with interactive mini-game tasks at each station.
 * Arrow keys to move, ENTER at a station to start its task.
 */

// ============================================================
// AUDIO
// ============================================================
const SFX = { ctx: null };
SFX.init = () => { if (!SFX.ctx) try { SFX.ctx = new AudioContext() } catch(e) {} };
SFX.beep = (f, t, d, v = 0.12) => {
  if (!SFX.ctx) return;
  const o = SFX.ctx.createOscillator(), g = SFX.ctx.createGain();
  o.type = t; o.frequency.value = f;
  g.gain.setValueAtTime(v, SFX.ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, SFX.ctx.currentTime + d);
  o.connect(g); g.connect(SFX.ctx.destination);
  o.start(); o.stop(SFX.ctx.currentTime + d);
};
SFX.click  = () => SFX.beep(800,'square',0.06);
SFX.fix    = () => { SFX.beep(523,'sine',0.1); setTimeout(()=>SFX.beep(784,'sine',0.12),100); };
SFX.wrong  = () => SFX.beep(180,'sawtooth',0.15);
SFX.lvlup  = () => { [523,659,784,1047].forEach((f,i)=>setTimeout(()=>SFX.beep(f,'sine',0.18),i*130)); };
SFX.win    = () => { [523,659,784,880,1047,1319].forEach((f,i)=>setTimeout(()=>SFX.beep(f,'triangle',0.22),i*100)); };
SFX.combo  = () => { SFX.beep(1000,'square',0.08); setTimeout(()=>SFX.beep(1200,'square',0.08),70); };
SFX.fill   = () => { for(let i=0;i<5;i++)setTimeout(()=>SFX.beep(200+i*50,'square',0.06,0.04),i*80); };

// ============================================================
// GAME STATE
// ============================================================
const S = {
  score: 0, level: 0, timer: 0, maxTime: 0,
  correct: 0, wrong: 0, combo: 0, maxCombo: 0,
  running: false, paused: false,
  get acc() { return this.correct + this.wrong === 0 ? 100 : Math.round(this.correct/(this.correct+this.wrong)*100); },
  reset() { this.score=0; this.level=0; this.correct=0; this.wrong=0; this.combo=0; this.maxCombo=0; },
  fix() { this.correct++; this.combo++; if(this.combo>this.maxCombo)this.maxCombo=this.combo; const m=this.combo>=5?2:1; this.score+=10*m; if(this.combo===5)SFX.combo(); return 10*m; },
  fail() { this.wrong++; this.combo=0; this.score=Math.max(0,this.score-5); },
  timeBonus(s) { const b=Math.floor(s*1.5); this.score+=b; return b; },
  perfectBonus() { if(this.wrong===0){this.score+=100;return 100;} return 0; },
  stars() { const a=this.acc; return a>=95&&this.wrong===0?3:a>=75?2:a>=50?1:0; }
};

// ============================================================
// MINI-GAME ENGINE — real interactions per station
// ============================================================
const MiniGame = {
  active: null, // { type, data, progress, ... }
  canvas: null, ctx: null,

  init(c) { this.canvas = c; this.ctx = c.getContext('2d'); },

  /** Start a mini-game for a station */
  start(station) {
    const t = station.task;
    this.active = { type: t, station, progress: 0, target: t==='rapid'?15:t==='clickseq'?5:t==='dial'?50:t==='match'?1:t==='sweep'?8:t==='drag'?1:6, done: false, cx:0, cy:0, data: {} };
    S.paused = true;
    // Position overlay centered on screen
    this.active.cx = this.canvas.width/2;
    this.active.cy = this.canvas.height/2;

    // Init type-specific data
    if (t === 'match') {
      const opts = station.options || ['Option A','Option B','Option C'];
      const correct = station.correctOption || 0;
      // Shuffle
      const shuffled = opts.map((o,i)=>({text:o, correct:i===correct})).sort(()=>Math.random()-0.5);
      this.active.data.options = shuffled;
    }
    if (t === 'dial') {
      this.active.data.current = 10 + Math.floor(Math.random()*80);
      this.active.data.target = 45 + Math.floor(Math.random()*10); // target zone 45-55
      this.active.data.min = 0; this.active.data.max = 100;
    }
    if (t === 'clickseq') {
      this.active.data.spots = [];
      for (let i=0;i<5;i++) {
        this.active.data.spots.push({
          x: this.active.cx - 100 + i*50, y: this.active.cy,
          clicked: false, order: i
        });
      }
      // Shuffle order
      this.active.data.spots.sort(()=>Math.random()-0.5);
    }
  },

  end(success) {
    if (!this.active) return;
    const st = this.active.station;
    if (success) {
      st.fixed = true;
      const pts = S.fix();
      SFX.fix();
      Renderer.float(st.x, st.y, `+${pts}`, '#4caf50');
      Renderer.spark(st.x, st.y);
      setTimeout(() => Game.checkComplete(), 300);
    } else {
      S.fail();
      SFX.wrong();
    }
    S.paused = false;
    this.active = null;
  },

  handleClick(mx, my) {
    if (!this.active || this.active.done) return;
    const a = this.active;
    const t = a.type;

    if (t === 'rapid') {
      a.progress++;
      SFX.beep(300+a.progress*20, 'square', 0.04, 0.05);
      if (a.progress >= a.target) { a.done = true; this.end(true); }
    }
    else if (t === 'clickseq') {
      const next = a.data.spots.find(s => !s.clicked);
      if (!next) return;
      const dx = mx - next.x, dy = my - next.y;
      if (Math.sqrt(dx*dx+dy*dy) < 25) {
        next.clicked = true; a.progress++;
        SFX.click();
        if (a.progress >= a.target) { a.done = true; this.end(true); }
      }
    }
    else if (t === 'match') {
      const opts = a.data.options;
      const btnH = 36, startY = a.cy - opts.length*22;
      opts.forEach((o,i) => {
        const by = startY + i*44;
        if (mx > a.cx-120 && mx < a.cx+120 && my > by && my < by+btnH) {
          if (o.correct) { a.done = true; this.end(true); }
          else { this.end(false); }
        }
      });
    }
    else if (t === 'dial') {
      // Click left half = decrease, right half = increase
      if (mx < a.cx) a.data.current = Math.max(a.data.min, a.data.current - 10);
      else a.data.current = Math.min(a.data.max, a.data.current + 10);
      SFX.beep(200+a.data.current*2,'square',0.04);
      if (Math.abs(a.data.current - a.data.target) <= 5) { a.done = true; this.end(true); }
    }
    else if (t === 'sweep') {
      a.progress++;
      SFX.beep(400+a.progress*30,'triangle',0.05);
      const pct = a.progress/a.target;
      a.data.dots = a.data.dots || [];
      a.data.dots.push({x:mx, y:my});
      if (a.progress >= a.target) { a.done = true; this.end(true); }
    }
    else if (t === 'drag') {
      // Simplified: click target area
      const tgt = a.data.targetPos || {x:a.cx+80, y:a.cy};
      const dx = mx-tgt.x, dy = mx-tgt.y;
      if (Math.abs(mx-tgt.x)<40 && Math.abs(my-tgt.y)<40) {
        a.progress++;
        if (a.progress >= a.target) { a.done = true; this.end(true); }
      }
    }
  },

  render() {
    if (!this.active) return;
    const a = this.active, ctx = this.ctx, cx = a.cx, cy = a.cy;

    // Dim background
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Panel
    const pw = 340, ph = 180;
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#2d8a4e'; ctx.lineWidth = 3;
    const rx = cx-pw/2, ry = cy-ph/2;
    ctx.beginPath(); ctx.roundRect(rx, ry, pw, ph, 12); ctx.fill(); ctx.stroke();

    // Title
    ctx.fillStyle = '#333';
    ctx.font = 'bold 15px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(a.station.defect || 'Fix This!', cx, ry+28);

    // Type-specific rendering
    ctx.font = '13px Inter, sans-serif';
    ctx.fillStyle = '#666';

    if (a.type === 'rapid') {
      const pct = a.progress/a.target;
      ctx.fillText(`Click rapidly! ${a.progress}/${a.target}`, cx, cy-10);
      // Progress bar
      ctx.fillStyle = '#eee'; ctx.fillRect(cx-100, cy+10, 200, 20);
      ctx.fillStyle = pct>0.7?'#4caf50':pct>0.3?'#ff9800':'#f44336';
      ctx.fillRect(cx-100, cy+10, 200*pct, 20);
      ctx.strokeStyle = '#999'; ctx.strokeRect(cx-100, cy+10, 200, 20);
    }
    else if (a.type === 'clickseq') {
      ctx.fillText('Click the glowing spots in order!', cx, cy-50);
      a.data.spots.forEach((s,i) => {
        ctx.fillStyle = s.clicked ? '#4caf50' : '#f44336';
        ctx.beginPath(); ctx.arc(s.x, s.y, 18, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Inter';
        ctx.fillText(s.clicked?'✓':(i+1), s.x, s.y+5);
      });
    }
    else if (a.type === 'match') {
      ctx.fillText('Pick the correct option:', cx, cy-60);
      const opts = a.data.options;
      const btnH = 36, startY = cy - opts.length*22;
      opts.forEach((o,i) => {
        const by = startY + i*44;
        ctx.fillStyle = '#e8f5e9'; ctx.fillRect(cx-120, by, 240, btnH);
        ctx.strokeStyle = '#2d8a4e'; ctx.strokeRect(cx-120, by, 240, btnH);
        ctx.fillStyle = '#333'; ctx.fillText(o.text, cx, by+24);
      });
    }
    else if (a.type === 'dial') {
      const cur = a.data.current, tgt = a.data.target;
      ctx.fillText('Adjust to correct range: '+(tgt-5)+'–'+(tgt+5), cx, cy-55);
      // Dial bar
      ctx.fillStyle = '#eee'; ctx.fillRect(cx-130, cy-5, 260, 30);
      ctx.fillStyle = cur>=tgt-5&&cur<=tgt+5?'#4caf50':'#f44336';
      ctx.fillRect(cx-130+(cur/100)*260-5, cy-10, 10, 40);
      ctx.fillStyle = '#ffd700'; ctx.fillRect(cx-130+(tgt/100)*260-2, cy-8, 4, 36);
      ctx.fillStyle = '#666'; ctx.font = '11px Inter';
      ctx.fillText('← Click left/right to adjust →', cx, cy+40);
    }
    else if (a.type === 'sweep') {
      const pct = a.progress/a.target;
      ctx.fillText('Drag across the dirty area! '+a.progress+'/'+a.target, cx, cy-10);
      ctx.fillStyle = '#eee'; ctx.fillRect(cx-100, cy+10, 200, 12);
      ctx.fillStyle = '#4caf50'; ctx.fillRect(cx-100, cy+10, 200*pct, 12);
      // Draw sweep dots
      if (a.data.dots) a.data.dots.forEach(d => {
        ctx.fillStyle = 'rgba(76,175,80,0.3)'; ctx.beginPath(); ctx.arc(d.x, d.y, 6, 0, Math.PI*2); ctx.fill();
      });
    }
    else if (a.type === 'drag') {
      ctx.fillText('Click the target area!', cx, cy-40);
      ctx.fillStyle = '#f44336'; ctx.fillRect(cx+50, cy, 50, 50);
      ctx.strokeStyle = '#333'; ctx.strokeRect(cx+50, cy, 50, 50);
      ctx.fillStyle = '#666'; ctx.font = '11px Inter';
      ctx.fillText('← Drag item here', cx+75, cy+70);
      // Source item
      ctx.fillStyle = '#2196F3'; ctx.fillRect(cx-100, cy, 50, 50);
      ctx.fillText('Item', cx-75, cy+30);
    }

    // Hint
    ctx.fillStyle = '#999'; ctx.font = '11px Inter';
    ctx.fillText('Press ESC to cancel', cx, ry+ph-12);
  }
};

// ============================================================
// LEVEL DEFINITIONS — each station has a task type
// ============================================================
const LEVELS = [
  { // 0: Farm
    name:'Farm Inspection', icon:'🐄', time:85, bg:'#87CEEB', floor:'#7ec850', floorY:0.70,
    stations: [
      {x:100, y:0.58, label:'Cow Pen',  emoji:'🐄', defect:'Sick Cow — give medicine!',    task:'rapid',    fixMsg:'Treated!'},
      {x:300, y:0.55, label:'Machine',   emoji:'⚙️', defect:'Dirty Machine — clean it!',    task:'clickseq', fixMsg:'Sanitized!'},
      {x:500, y:0.60, label:'Water',     emoji:'💧', defect:'Empty Trough — pump water!',   task:'rapid',    fixMsg:'Filled!'},
      {x:700, y:0.56, label:'Feed',      emoji:'🌾', defect:'Spoiled Feed — pick good one!',task:'match',    fixMsg:'Replaced!', options:['Fresh Hay','Moldy Grain','Rotten Silage'], correctOption:0},
      {x:900, y:0.59, label:'Barn Floor',emoji:'🧹', defect:'Dirty Floor — sweep it!',     task:'sweep',    fixMsg:'Cleaned!'},
      {x:1100,y:0.57, label:'Hay Bale',  emoji:'🌿', defect:'Moldy Hay — drag to trash!',  task:'drag',     fixMsg:'Replaced!'},
    ], defectCount: 3
  },
  { // 1: Factory
    name:'Factory Inspection', icon:'🏭', time:80, bg:'#b8c8d8', floor:'#8899aa', floorY:0.68,
    stations: [
      {x:100, y:0.55, label:'Pasteurizer',emoji:'🔥', defect:'Overheating — adjust dial!', task:'dial',     fixMsg:'Calibrated!'},
      {x:300, y:0.50, label:'Milk Tank',  emoji:'🛢️', defect:'Dirty Tank — scrub it!',     task:'sweep',    fixMsg:'Sanitized!'},
      {x:500, y:0.56, label:'Worker',     emoji:'👷', defect:'No gloves — equip worker!',  task:'clickseq', fixMsg:'Equipped!'},
      {x:700, y:0.53, label:'Temp Gauge', emoji:'🌡️', defect:'Wrong temp — set correctly!',task:'dial',     fixMsg:'Adjusted!'},
      {x:900, y:0.57, label:'Cleaning Bay',emoji:'🧼',defect:'Dirty — spray & wipe!',      task:'sweep',    fixMsg:'Cleaned!'},
      {x:1100,y:0.54, label:'Storage',    emoji:'📦', defect:'Messy — sort items!',        task:'match',    fixMsg:'Organized!', options:['Proper Storage','Spilled Chemicals','Open Containers'], correctOption:0},
    ], defectCount: 4
  },
  { // 2: Packaging
    name:'Packaging Inspection', icon:'📦', time:75, bg:'#e8d5c4', floor:'#c4a882', floorY:0.68,
    stations: [
      {x:100, y:0.54, label:'Labeler',    emoji:'🏷️', defect:'Wrong label — pick correct!',task:'match',    fixMsg:'Corrected!', options:['Vita Milk Label','Competitor Label','Blank Label'], correctOption:0},
      {x:300, y:0.56, label:'Date Stamp', emoji:'📅', defect:'Expired — stamp new date!',  task:'rapid',    fixMsg:'Fixed!'},
      {x:500, y:0.53, label:'Capper',     emoji:'🧢', defect:'Missing cap — drag it on!',  task:'drag',     fixMsg:'Capped!'},
      {x:700, y:0.57, label:'Box Sealer', emoji:'📦', defect:'Torn box — tape it up!',     task:'clickseq', fixMsg:'Sealed!'},
      {x:900, y:0.55, label:'Scanner',    emoji:'📋', defect:'No barcode — scan item!',    task:'rapid',    fixMsg:'Labeled!'},
      {x:1100,y:0.56, label:'QC Check',   emoji:'🔍', defect:'Wrong flavor — sort!',       task:'match',    fixMsg:'Sorted!', options:['Strawberry Yogurt','Plain Yogurt','Vanilla Yogurt'], correctOption:1},
    ], defectCount: 5
  },
  { // 3: Truck Bay
    name:'Truck Inspection', icon:'🚛', time:78, bg:'#8b9db5', floor:'#6b7d95', floorY:0.68,
    stations: [
      {x:100, y:0.53, label:'Fridge',     emoji:'❄️', defect:'Broken — reconnect wires!',  task:'clickseq', fixMsg:'Repaired!'},
      {x:300, y:0.56, label:'Fuel',       emoji:'⛽', defect:'Low fuel — pump it!',        task:'rapid',    fixMsg:'Filled!'},
      {x:500, y:0.54, label:'Cargo',      emoji:'📦', defect:'Wrong items — load correct!',task:'match',    fixMsg:'Corrected!', options:['Vita Products','Empty Boxes','Unknown Goods'], correctOption:0},
      {x:700, y:0.57, label:'Wash Bay',   emoji:'🧹', defect:'Dirty truck — scrub!',       task:'sweep',    fixMsg:'Washed!'},
      {x:900, y:0.55, label:'Checklist',  emoji:'📋', defect:'Incomplete — check all!',    task:'clickseq', fixMsg:'Done!'},
      {x:1100,y:0.56, label:'GPS',        emoji:'🗺️', defect:'No route — set destination!',task:'dial',     fixMsg:'Route Set!'},
    ], defectCount: 5
  },
  { // 4: Delivery Run
    name:'Delivery Run', icon:'🏁', time:40, bg:'#5599cc', floor:'#4488aa', floorY:0.65,
    driving: true
  }
];

// ============================================================
// PIXEL ART PLAYER (3x scale)
// ============================================================
const Player = {
  x: 80, y: 0, w: 36, h: 48, vx: 0, vy: 0, onGround: false,
  facing: 1, frame: 0, frameTime: 0, speed: 180, jumpVel: -280, gravity: 600,

  reset() { this.x=80; this.y=0; this.vx=0; this.vy=0; this.onGround=false; this.facing=1; this.frame=0; },

  update(dt, keys) {
    if (MiniGame.active) return;
    this.vx = 0;
    if (keys.ArrowLeft||keys.KeyA) { this.vx=-this.speed; this.facing=-1; }
    if (keys.ArrowRight||keys.KeyD) { this.vx=this.speed; this.facing=1; }
    if ((keys.Space||keys.ArrowUp||keys.KeyW) && this.onGround) { this.vy=this.jumpVel; this.onGround=false; SFX.beep(300,'square',0.06,0.05); }
    this.vy += this.gravity * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    const lvl=LEVELS[S.level], ch=Renderer.canvas?Renderer.canvas.height:600;
    const floorY=(lvl.floorY||0.70)*ch;
    if(this.y+this.h>=floorY){this.y=floorY-this.h;this.vy=0;this.onGround=true;}
    this.x=Math.max(30,Math.min(1250,this.x));
    if(Math.abs(this.vx)>10){this.frameTime+=dt;if(this.frameTime>0.12){this.frame=(this.frame+1)%4;this.frameTime=0;}}
    else{this.frame=0;this.frameTime=0;}
  },

  draw(ctx, camX) {
    const sx=this.x-camX, sy=this.y, f=this.facing;
    ctx.save(); ctx.translate(sx+this.w/2,sy);
    if(f===-1)ctx.scale(-1,1); ctx.translate(-this.w/2,0);
    const t=Date.now()*0.003, bob=this.onGround&&Math.abs(this.vx)>10?Math.sin(t*10)*2:0;
    const px=0,py=bob,s=3;
    ctx.fillStyle='#f4c430'; ctx.fillRect(px+4*s,py,8*s,2*s); ctx.fillRect(px+2*s,py+2*s,12*s,2*s);
    ctx.fillStyle='#fddcb5'; ctx.fillRect(px+4*s,py+4*s,8*s,3*s);
    ctx.fillStyle='#333'; ctx.fillRect(px+6*s,py+5*s,2*s,1*s); ctx.fillRect(px+10*s,py+5*s,2*s,1*s);
    ctx.fillStyle='#2196F3'; ctx.fillRect(px+4*s,py+7*s,8*s,4*s);
    ctx.fillStyle='#fff'; ctx.fillRect(px+7*s,py+8*s,2*s,3*s);
    ctx.fillStyle='#fddcb5';
    if(!this.onGround){ctx.fillRect(px,py+5*s,3*s,1*s);ctx.fillRect(px+13*s,py+5*s,3*s,1*s);}
    else if(this.frame%2===0){ctx.fillRect(px,py+8*s,3*s,1*s);ctx.fillRect(px+13*s,py+8*s,3*s,1*s);}
    else{ctx.fillRect(px,py+9*s,3*s,1*s);ctx.fillRect(px+13*s,py+9*s,3*s,1*s);}
    ctx.fillStyle='#1565C0';
    if(this.frame===0||this.frame===2||!this.onGround){ctx.fillRect(px+5*s,py+11*s,3*s,4*s);ctx.fillRect(px+9*s,py+11*s,3*s,4*s);}
    else{ctx.fillRect(px+6*s,py+11*s,3*s,4*s);ctx.fillRect(px+8*s,py+11*s,3*s,4*s);}
    ctx.fillStyle='#5D4037'; ctx.fillRect(px+4*s,py+15*s,4*s,1*s); ctx.fillRect(px+8*s,py+15*s,4*s,1*s);
    ctx.fillStyle='#8D6E63'; ctx.fillRect(px+13*s,py+7*s,3*s,4*s);
    ctx.fillStyle='#fff'; ctx.fillRect(px+14*s,py+8*s,1*s,1*s);
    ctx.restore();
  }
};

// ============================================================
// RENDERER
// ============================================================
const Renderer = {
  canvas: null, ctx: null, camX: 0, floatingTexts: [], sparkles: [],

  init(c) { this.canvas=c; this.ctx=c.getContext('2d'); MiniGame.init(c); },
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },

  clear() { this.ctx.fillStyle=LEVELS[S.level].bg||'#87CEEB'; this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height); },

  drawSky() {
    const w=this.canvas.width,h=this.canvas.height,lvl=LEVELS[S.level],fy=(lvl.floorY||0.68)*h;
    const grad=this.ctx.createLinearGradient(0,0,0,fy); grad.addColorStop(0,lvl.bg); grad.addColorStop(1,lvl.floor);
    this.ctx.fillStyle=grad; this.ctx.fillRect(0,0,w,fy);
    const cx=this.camX*0.3;
    for(let i=0;i<4;i++){const px=((i*500+100-cx)%(w+400))-200; this.ctx.fillStyle='rgba(255,255,255,0.7)';
      this.ctx.beginPath(); this.ctx.arc(px,40+i*25,20,0,Math.PI*2); this.ctx.arc(px+18,32+i*25,15,0,Math.PI*2); this.ctx.arc(px+32,40+i*25,18,0,Math.PI*2); this.ctx.fill(); }
  },

  drawFloor() {
    const w=this.canvas.width,h=this.canvas.height,lvl=LEVELS[S.level],fy=(lvl.floorY||0.68)*h;
    this.ctx.fillStyle=lvl.floor; this.ctx.fillRect(0,fy,w,h-fy);
    this.ctx.strokeStyle='rgba(0,0,0,0.2)'; this.ctx.lineWidth=2; this.ctx.beginPath(); this.ctx.moveTo(0,fy); this.ctx.lineTo(w,fy); this.ctx.stroke();
    const tx=this.camX%48; this.ctx.strokeStyle='rgba(0,0,0,0.06)'; this.ctx.lineWidth=1;
    for(let x=-tx;x<w;x+=48){this.ctx.beginPath();this.ctx.moveTo(x,fy);this.ctx.lineTo(x,h);this.ctx.stroke();}
  },

  drawStation(st) {
    const w=this.canvas.width,h=this.canvas.height,sx=st.x-this.camX,sy=(LEVELS[S.level].floorY||0.68)*h-75;
    if(sx<-80||sx>w+80)return;
    const bw=70,bh=60;
    this.ctx.fillStyle='#e0e0e0'; this.ctx.fillRect(sx-bw/2,sy,bw,bh);
    this.ctx.strokeStyle='#999'; this.ctx.lineWidth=2; this.ctx.strokeRect(sx-bw/2,sy,bw,bh);
    this.ctx.fillStyle='#c62828'; this.ctx.beginPath(); this.ctx.moveTo(sx-bw/2-6,sy); this.ctx.lineTo(sx,sy-18); this.ctx.lineTo(sx+bw/2+6,sy); this.ctx.fill();
    this.ctx.font='26px sans-serif'; this.ctx.textAlign='center'; this.ctx.fillText(st.emoji,sx,sy+28);
    this.ctx.font='bold 10px Inter'; this.ctx.fillStyle='#333'; this.ctx.fillText(st.label,sx,sy+bh-8);
    if(st.isDefect&&!st.fixed){
      const pulse=0.5+Math.sin(Date.now()*0.006)*0.5;
      this.ctx.strokeStyle=`rgba(244,67,54,${0.4+pulse*0.6})`; this.ctx.lineWidth=3; this.ctx.strokeRect(sx-bw/2-4,sy-4,bw+8,bh+24);
      this.ctx.fillStyle='#f44336'; this.ctx.font='bold 24px Inter'; this.ctx.fillText('❗',sx,sy-8);
    }
    if(st.fixed){this.ctx.fillStyle='#4caf50'; this.ctx.font='bold 20px Inter'; this.ctx.fillText('✅',sx+bw/2+10,sy+10);}
    const px=Player.x-this.camX;
    if(Math.abs(px-sx)<70&&st.isDefect&&!st.fixed&&!MiniGame.active){
      this.ctx.fillStyle='#fff'; this.ctx.font='bold 12px Inter'; const txt='Press ENTER to inspect';
      const tw=this.ctx.measureText(txt).width,py2=sy-30;
      this.ctx.fillStyle='rgba(0,0,0,0.7)'; this.ctx.fillRect(sx-tw/2-8,py2-14,tw+16,20);
      this.ctx.fillStyle='#fff'; this.ctx.fillText(txt,sx,py2);
    }
  },

  drawFloatingTexts() {
    const now=Date.now();
    this.floatingTexts=this.floatingTexts.filter(ft=>{const age=(now-ft.t)/1000;if(age>=0.8)return false;
      this.ctx.font='bold 16px Inter'; this.ctx.fillStyle=ft.c; this.ctx.globalAlpha=1-age; this.ctx.textAlign='center';
      this.ctx.fillText(ft.txt,ft.x-this.camX,ft.y-age*25-40); this.ctx.globalAlpha=1; return true;});
    this.sparkles=this.sparkles.filter(sp=>{const age=(now-sp.t)/800;if(age>=1)return false;
      this.ctx.fillStyle=`rgba(255,215,0,${1-age})`; this.ctx.font=`${8+age*8}px sans-serif`; this.ctx.textAlign='center';
      this.ctx.fillText('✨',sp.x-this.camX,sp.y+Math.sin(age*15)*8-40); return true;});
  },
  float(x,y,txt,color){this.floatingTexts.push({x,y,txt,c:color,t:Date.now()});},
  spark(x,y){for(let i=0;i<4;i++)this.sparkles.push({x:x+(Math.random()-0.5)*20,y:y+(Math.random()-0.5)*20,t:Date.now()+i*60});},

  drawHUD() {
    const w=this.canvas.width; this.ctx.fillStyle='rgba(0,0,0,0.55)'; this.ctx.fillRect(0,0,w,28);
    this.ctx.font='bold 13px Inter'; this.ctx.fillStyle='#fff'; this.ctx.textAlign='left';
    this.ctx.fillText(`${LEVELS[S.level].icon} Level ${S.level+1}: ${LEVELS[S.level].name}`,10,20);
    this.ctx.textAlign='center'; this.ctx.fillStyle='#ffd700'; this.ctx.fillText(`Score: ${S.score}`,w/2-60,20);
    if(S.combo>=5){this.ctx.fillStyle='#ff6b35'; this.ctx.fillText(`🔥 x${Math.floor(S.combo/5)+1}`,w/2+40,20);}
    this.ctx.textAlign='right'; this.ctx.fillStyle=S.timer<=10?'#f44336':'#fff';
    this.ctx.fillText(`⏱ ${Math.ceil(S.timer)}s`,w-150,20);
    this.ctx.fillStyle='#4caf50'; this.ctx.fillText(`🎯 ${S.acc}%`,w-20,20);
    // Mini-game hint
    if(MiniGame.active){this.ctx.fillStyle='#ffd700'; this.ctx.font='bold 14px Inter'; this.ctx.textAlign='center';
      this.ctx.fillText(`🎯 Complete the task! (ESC to cancel)`,w/2,this.canvas.height-10);}
  },

  drawLevelIntro() {
    if(S.timer<S.maxTime-2)return;
    const w=this.canvas.width,h=this.canvas.height,alpha=Math.min(1,(S.maxTime-S.timer)/1.5);
    this.ctx.fillStyle=`rgba(0,0,0,${alpha*0.5})`; this.ctx.fillRect(0,0,w,h);
    const lvl=LEVELS[S.level]; this.ctx.fillStyle='#fff'; this.ctx.font='bold 28px Inter'; this.ctx.textAlign='center';
    this.ctx.fillText(`${lvl.icon} ${lvl.name}`,w/2,h/2-15);
    this.ctx.font='15px Inter'; this.ctx.fillText('Arrow keys to move • ENTER to inspect stations',w/2,h/2+20);
  },

  drawDriving() {
    const w=this.canvas.width,h=this.canvas.height;
    this.ctx.fillStyle='#444'; this.ctx.fillRect(0,h*0.5,w,h*0.22);
    const off=(Date.now()*0.3)%60; this.ctx.strokeStyle='#ffd700'; this.ctx.lineWidth=3; this.ctx.setLineDash([25,35]);
    this.ctx.beginPath();this.ctx.moveTo(0,h*0.61);this.ctx.lineTo(w,h*0.61);this.ctx.stroke();this.ctx.setLineDash([]);
    this.ctx.fillStyle='#7ec850'; this.ctx.fillRect(0,0,w,h*0.5); this.ctx.fillRect(0,h*0.72,w,h*0.28);
    const tx=Player.x%w,ty=h*0.42;
    this.ctx.fillStyle='#e74c3c'; this.ctx.fillRect(tx-28,ty-10,56,30);
    this.ctx.fillStyle='#fff'; this.ctx.fillRect(tx-24,ty-7,48,18);
    this.ctx.fillStyle='#2d8a4e'; this.ctx.font='bold 11px Inter'; this.ctx.textAlign='center'; this.ctx.fillText('VITA',tx,ty+8);
    this.ctx.fillStyle='#333'; this.ctx.beginPath(); this.ctx.arc(tx-18,ty+20,8,0,Math.PI*2);this.ctx.fill(); this.ctx.arc(tx+18,ty+20,8,0,Math.PI*2);this.ctx.fill();
    if(Player.obstacles)Player.obstacles.forEach(o=>{this.ctx.fillStyle=o.type==='pothole'?'#333':o.type==='traffic'?'#e74c3c':'#ff9800';this.ctx.fillRect(o.x,o.y,o.w,o.h);});
    this.ctx.font='bold 14px Inter';this.ctx.fillStyle='#fff';this.ctx.textAlign='center';this.ctx.fillText(`Distance: ${Math.floor((Player.distance||0))}m`,w/2,22);
  },

  render(stations) {
    this.clear(); const lvl=LEVELS[S.level];
    if(lvl.driving){this.drawDriving(); this.drawHUD(); return;}
    this.drawSky(); this.drawFloor();
    stations.forEach(st=>this.drawStation(st));
    Player.draw(this.ctx,this.camX);
    this.drawFloatingTexts(); this.drawHUD(); this.drawLevelIntro();
    if(MiniGame.active) MiniGame.render();
    const targetCX=Player.x-this.canvas.width*0.35;
    this.camX+=(targetCX-this.camX)*0.08; this.camX=Math.max(0,this.camX);
  }
};

// ============================================================
// GAME ENGINE
// ============================================================
const Game = {
  stations: [], animFrame: null, keys: {}, lastTime: 0, drivingState: null,

  init() {
    Renderer.init(document.getElementById('gameCanvas'));
    const c = document.getElementById('gameCanvas');
    window.addEventListener('keydown', e => { this.keys[e.code]=true; if(e.code==='Enter'||e.code==='Space')e.preventDefault(); });
    window.addEventListener('keyup', e => { this.keys[e.code]=false; });
    window.addEventListener('resize', () => Renderer.resize());
    c.addEventListener('click', e => {
      SFX.init();
      const rect=c.getBoundingClientRect(), mx=(e.clientX-rect.left)*(c.width/rect.width), my=(e.clientY-rect.top)*(c.height/rect.height);
      if(MiniGame.active){ MiniGame.handleClick(mx,my); return; }
    });
    c.addEventListener('touchstart', e => {
      e.preventDefault(); SFX.init();
      const t=e.touches[0],rect=c.getBoundingClientRect(),mx=(t.clientX-rect.left)*(c.width/rect.width),my=(t.clientY-rect.top)*(c.height/rect.height);
      if(MiniGame.active) MiniGame.handleClick(mx,my);
    },{passive:false});
    this.updateMenuStats();
  },

  start() { S.reset(); S.level=0; this.startLevel(); this.showScreen('gameScreen'); setTimeout(()=>Renderer.resize(),100); },

  startLevel() {
    const lvl=LEVELS[S.level]; if(!lvl)return this.victory();
    S.timer=lvl.time; S.maxTime=lvl.time; S.running=true; S.paused=false; S.combo=0; S.correct=0; S.wrong=0;
    Renderer.camX=0;
    if(lvl.driving){ this.setupDriving(); } else { this.stations=lvl.stations.map(s=>({...s,isDefect:false,fixed:false}));
      const indices=[]; while(indices.length<(lvl.defectCount||3)){const r=Math.floor(Math.random()*this.stations.length);if(!indices.includes(r))indices.push(r);}
      indices.forEach(i=>{this.stations[i].isDefect=true;}); }
    Player.reset(); this.showScreen('gameScreen'); Renderer.resize();
    this.updateHUD(); this.lastTime=0; this.loop();
  },

  setupDriving() { this.drivingState={obstacles:[],timer:0}; Player.obstacles=[]; Player.distance=0; },

  handleInteract() {
    if(!S.running||S.paused||MiniGame.active)return;
    const lvl=LEVELS[S.level]; if(lvl.driving)return;
    SFX.init();
    const st=this.stations.find(s=>!s.fixed&&s.isDefect&&Math.abs(Player.x-s.x)<55);
    if(st){ MiniGame.start(st); }
  },

  checkComplete() {
    if(this.stations.filter(s=>s.isDefect).every(s=>s.fixed)){
      S.running=false; const tb=S.timeBonus(S.timer),pb=S.perfectBonus(),stars=S.stars(); SFX.lvlup();
      document.getElementById('lcScore').textContent=S.score;
      document.getElementById('lcAccuracy').textContent=S.acc+'%';
      document.getElementById('lcBonus').textContent=`+${tb+pb}`;
      document.getElementById('levelStars').textContent='⭐'.repeat(stars)+'☆'.repeat(3-stars);
      document.getElementById('levelCompleteOverlay').classList.remove('hidden');
    }
  },

  nextLevel() { S.level++; if(S.level>=LEVELS.length)return this.victory();
    document.getElementById('levelCompleteOverlay').classList.add('hidden'); this.startLevel(); },

  victory() {
    S.running=false; SFX.win(); Storage.saveBestScore(S.score); Storage.saveBestAccuracy(S.acc); Storage.saveRewardPoints(S.score);
    Storage.incrementGamesPlayed(); Storage.unlockAchievement('Delivery Hero');
    document.getElementById('victoryScore').textContent=S.score;
    document.getElementById('victoryAccuracy').textContent=S.acc+'%';
    document.getElementById('playerNameInput').value=Storage.getPlayerName();
    this.showScreen('victoryOverlay'); this.spawnConfetti();
  },

  gameOver() {
    S.running=false; const missed=this.stations.filter(s=>s.isDefect&&!s.fixed).length;
    for(let i=0;i<missed;i++)S.fail();
    Storage.saveRewardPoints(S.score);
    document.getElementById('goScore').textContent=S.score;
    document.getElementById('goAccuracy').textContent=S.acc+'%';
    document.getElementById('gameOverOverlay').classList.remove('hidden');
  },

  loop(ts=0) {
    if(!S.running)return; this.animFrame=requestAnimationFrame(t=>this.loop(t));
    if(S.paused){ Renderer.render(this.stations); this.updateHUD(); return; }
    const dt=Math.min((this.lastTime?(ts-this.lastTime)/1000:0.016),0.05); this.lastTime=ts;
    S.timer=Math.max(0,S.timer-dt);
    if(S.timer<=0){ if(LEVELS[S.level].driving){this.nextLevel();return;} this.gameOver(); return; }
    if(this.keys.Enter && !this._enterDown){ this.handleInteract(); this._enterDown=true; } else if(!this.keys.Enter){ this._enterDown=false; }
    if(this.keys.Escape && MiniGame.active){ MiniGame.end(false); }
    const lvl=LEVELS[S.level];
    if(lvl.driving) this.updateDriving(dt); else Player.update(dt,this.keys);
    Renderer.render(this.stations); this.updateHUD();
  },

  updateDriving(dt) {
    const w=Renderer.canvas.width,h=Renderer.canvas.height;
    Player.x+=(this.keys.ArrowRight?250:this.keys.ArrowLeft?-250:0)*dt; Player.x=Math.max(40,Player.x);
    Player.distance=(Player.distance||0)+120*dt; this.drivingState.timer+=dt;
    if(this.drivingState.timer>0.9){this.drivingState.timer=0;
      const types=['pothole','traffic','roadblock'],type=types[Math.floor(Math.random()*types.length)];
      (Player.obstacles=Player.obstacles||[]).push({x:Math.random()*(w-80)+40,y:h*0.5+(type==='pothole'?20:0),w:type==='pothole'?35:45,h:type==='pothole'?12:25,type});}
    Player.obstacles.forEach(o=>{o.y-=180*dt;});
    Player.obstacles=Player.obstacles.filter(o=>{if(o.y<-50)return false;
      const px=Player.x%w; if(Math.abs(o.x-px)<40&&Math.abs(o.y-h*0.42)<30){S.fail();SFX.wrong();return false;} return true;});
  },

  updateHUD() {
    document.getElementById('hudLevel').textContent=`L${S.level+1}: ${LEVELS[S.level].name}`;
    document.getElementById('hudScore').textContent=`Score: ${S.score}`;
    document.getElementById('hudTimer').textContent=`⏱ ${Math.ceil(S.timer)}s`;
    document.getElementById('hudAccuracy').textContent=`🎯 ${S.acc}%`;
    const combo=document.getElementById('hudCombo');
    if(S.combo>=5){combo.classList.remove('hidden');combo.textContent=`🔥 x${Math.floor(S.combo/5)+1}`;}else combo.classList.add('hidden');
    document.getElementById('hudTimer').style.color=S.timer<=10?'#f44336':'#fff';
  },

  updateMenuStats() {
    if(document.getElementById('menuBestScore'))document.getElementById('menuBestScore').textContent=Storage.getBestScore().toLocaleString();
    if(document.getElementById('menuBestAccuracy'))document.getElementById('menuBestAccuracy').textContent=Storage.getBestAccuracy()+'%';
    if(document.getElementById('menuGamesPlayed'))document.getElementById('menuGamesPlayed').textContent=Storage.getGamesPlayed();
  },

  showScreen(id) {
    ['menuScreen','howToPlayScreen','gameScreen','pauseOverlay','levelCompleteOverlay','gameOverOverlay','victoryOverlay']
      .forEach(s=>document.getElementById(s).classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if(id==='menuScreen')this.updateMenuStats();
  },

  pause() { S.paused=true; document.getElementById('pauseOverlay').classList.remove('hidden'); },
  resume() { S.paused=false; this.lastTime=0; document.getElementById('pauseOverlay').classList.add('hidden'); },
  restartLevel() { cancelAnimationFrame(this.animFrame); document.getElementById('gameOverOverlay').classList.add('hidden'); this.startLevel(); },
  quit() { S.running=false; S.paused=false; cancelAnimationFrame(this.animFrame); this.showScreen('menuScreen'); },

  spawnConfetti() {
    const c=document.getElementById('confettiContainer'); if(!c)return;
    const colors=['#ffd700','#2d8a4e','#1e5fbb','#f44336','#ff9800','#9c27b0','#00bcd4'];
    for(let i=0;i<50;i++){const p=document.createElement('div');p.className='confetti-piece';
      p.style.cssText=`left:${Math.random()*100}%;top:-${Math.random()*30+10}px;background:${colors[Math.floor(Math.random()*colors.length)]};animation-delay:${Math.random()*2}s;animation-duration:${2+Math.random()*2}s`;
      c.appendChild(p);setTimeout(()=>p.remove(),4000);}
  }
};

// ============================================================
// BUTTON WIRING
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  Game.init();
  document.getElementById('startGameBtn').addEventListener('click',()=>{SFX.init();Game.start();});
  document.getElementById('howToPlayBtn').addEventListener('click',()=>Game.showScreen('howToPlayScreen'));
  document.getElementById('backToMenuBtn').addEventListener('click',()=>Game.showScreen('menuScreen'));
  document.getElementById('pauseBtn').addEventListener('click',()=>Game.pause());
  document.getElementById('restartBtn').addEventListener('click',()=>Game.restartLevel());
  document.getElementById('resumeBtn').addEventListener('click',()=>Game.resume());
  document.getElementById('quitToMenuBtn').addEventListener('click',()=>Game.quit());
  document.getElementById('nextLevelBtn').addEventListener('click',()=>Game.nextLevel());
  document.getElementById('retryBtn').addEventListener('click',()=>Game.restartLevel());
  document.getElementById('goToMenuBtn').addEventListener('click',()=>Game.quit());
  document.getElementById('saveScoreBtn').addEventListener('click',()=>{const n=document.getElementById('playerNameInput').value.trim()||'Anonymous';Storage.savePlayerName(n);Storage.addScore(n,S.score,S.acc);if(typeof VitaAPI!=='undefined')VitaAPI.saveScore({name:n,score:S.score,accuracy:S.acc});alert('Score saved!');});
  document.getElementById('playAgainBtn').addEventListener('click',()=>{Game.showScreen('menuScreen');});
});
