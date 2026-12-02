/* Component qua cau hat vang SPART AI cho hero Git Library.
   Three.js thuan voi shader hat tron, cau Fibonacci, vong quy dao va nut relay.
   Khi three.js khong tai duoc hoac WebGL loi, component tu ve bang canvas 2D
   de hero khong bao gio trong. Cau hinh tap trung o DEFAULTS ben duoi.
   Ban truoc dot vang sang (relay tim dam, 6 vong quy dao, toc do relay 0,036)
   duoc luu o assets/orbital-sphere.backup-v79.js de quay lai khi can.
   Dot sua mau tiep theo: bang mau chuyen sang vang am bao hoa, nac sang nhat
   dung o #FFF1B8, khong con nac trang hay gan trang, va duong cong pow nang
   len 1.3 vi bang mau toan nac gan trang cong pow 0.92 lam hat rua thanh
   trang xam va chim vao nen xanh nhat.
   Dot tach theme: he mau va cau hinh shading cua cau tach rieng theo theme
   cua trang (thuoc tinh data-theme tren the html). Dark giu nguyen vang anh
   kim dang chay tot. Light chuyen rieng cau, vong quy dao, nut relay va
   quang sang sang bang indigo violet (paletteLight), duong cong mau rieng
   de indigo va tim trung binh chiem uu the, anh sang vien lavender han che,
   blending NormalBlending phu hop nen sang. Khi nguoi dung doi theme,
   MutationObserver cap nhat mau tai cho: khong khoi tao lai renderer,
   khong tao them vong lap animation.
   Dot chinh rieng Light tiep theo: mat do hat Light giam 10% (an deu moi
   hat thu 10, tuong duong ung vien desktop tu 40.000 xuong khoang 36.000,
   tablet va mobile giam cung ty le), co hat Light tang 10% (he so sizeFactor
   1.1 nhan vao uSize WebGL va ban kinh canvas 2D), bang mau Light nhat di
   khoang 10% (moi nac tron them 10% ve phia trang: #4338CA thanh #564CCF,
   #6366F1 thanh #7375F2, #8B5CF6 thanh #976CF7, #A78BFA thanh #B097FB,
   #C4B5FD thanh #CABCFD), mau vien, loi relay va quang cua Light nhat theo
   cung ty le. Ho so Dark giu nguyen moi hang so, mat do 1.0 va co hat 1.0.
   Dot chinh rieng Light lan nay: mat do giam tiep 10% (he so densityFactor
   tu 0,9 xuong 0,81, ung vien desktop tu khoang 36.000 xuong khoang 32.400,
   tablet va mobile giam cung ty le, phan bo an deu theo ti le tich luy de
   giu dung he so 0,81), co hat ve nhu cu (sizeFactor tu 1,1 ve 1,0, co hat
   ve 0,066), bang mau Light nhat them khoang 20% so voi bang truoc (moi nac
   tron them 20% ve phia trang: #564CCF thanh #7870D9, #7375F2 thanh
   #8F91F5, #976CF7 thanh #AC89F9, #B097FB thanh #C0ACFC, #CABCFD thanh
   #D5C9FD), mau vien, loi relay va quang cua Light nhat theo cung ti le,
   va duong kinh cau Light tang 10% (he so sphereScale 1,1 nhan vao scale
   cua nhom cau, tu khoang 68,4% len khoang 75,2% chieu cao khung hinh,
   tam cau giu nguyen, vong quy dao nam trong cung nhom nen co gian theo).
   Ho so Dark giu nguyen: densityFactor 1,0, sizeFactor 1,0, sphereScale 1,0
   va toan bo bang mau vang khong doi.
   Dot tuong tac: them keo de xoay va di chuot de day hat, dung Pointer
   Events tren mot lop bat cham hinh tron khop dung vi tri cau (nam tren
   canvas, duoi khoi chu nen nut bam va lien ket van bam duoc). Trang thai
   tuong tac dung chung cho ca duong WebGL va duong canvas 2D: goc lech
   xoay do keo cong quan tinh giam dan sau khi tha, va vi tri con tro da
   lam muot cong do manh day dan hoi. Ca hai duong deu doc trang thai nay
   trong vong lap animation hien co, khong tao vong lap moi, khong khoi
   tao lai renderer. Tuong tac chi doi goc xoay va vi tri hat, khong doi
   mau, nen hoat dong giong nhau o Light va Dark.
   Dot chinh rieng Dark lan nay: mat do hat Dark giam 10% (he so
   densityFactor tu 1,0 xuong 0,9, ung vien desktop tu 40.000 xuong khoang
   36.000, tablet va mobile giam cung ty le, phan bo an deu theo ti le de
   giu dung he so 0,9), co hat Dark giam 10% (sizeFactor tu 1,0 xuong 0,9,
   co hat tu 0,066 xuong khoang 0,0594), va duong kinh cau Dark tang 10%
   (he so sphereScale tu 1,0 len 1,1, tu khoang 68,4% len khoang 75,2%
   chieu cao khung hinh, tam cau giu nguyen, vong quy dao nam trong cung
   nhom nen co gian theo). Bang mau vang anh kim cua Dark giu nguyen.
   Ho so Light giu nguyen hoan toan: densityFactor 0,81, sizeFactor 1,0,
   sphereScale 1,1 va bang mau indigo violet khong doi. Ca hai duong
   WebGL va canvas 2D deu doc cac he so tu cung ho so theme nen ap dung
   dong bo. */
(function(){
  "use strict";

  var DEFAULTS = {
    seed: 0x9E3779B9,
    sphereRadius: 2.2,
    cullThreshold: -0.1,
    deformationAmplitude: 0.14,
    particleOpacity: 1.0,
    breathingAmplitude: 0.025,
    breathingFrequency: 0.25,
    orbitCount: 3,
    relayCount: 3,
    rotationSpeedY: 0.048,
    rotationSpeedX: 0.018,
    orbitSpeed: 0.024,
    relaySpeed: 0.072,
    maxDPR: 1.75,
    palette: ["#D8922E", "#E9A83B", "#F2B544", "#F5C962", "#FEE08A", "#FFF1B8"],
    paletteLight: ["#7870D9", "#8F91F5", "#AC89F9", "#C0ACFC", "#D5C9FD"]
  };

  /* Ngan sach hat theo be rong man hinh: desktop day nhat, mobile gon hon */
  function candidateCount(){
    var w = window.innerWidth || 1280;
    if (w < 700) return 11500;
    if (w < 1024) return 18000;
    return 40000;
  }

  /* PRNG xorshift co seed: bo cuc giong nhau o moi lan tai */
  function makeRnd(seed){
    var s = seed >>> 0;
    return function(){
      s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }

  function hexRgb(hex){
    return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  }
  function palRgb(stops, t){
    t = Math.max(0, Math.min(1, t));
    var seg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
    var f = t * (stops.length - 1) - seg;
    var a = stops[seg], b = stops[seg + 1];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  }

  function mergeCfg(opts){
    var cfg = {}, k;
    for (k in DEFAULTS) cfg[k] = DEFAULTS[k];
    if (opts) for (k in DEFAULTS) if (opts[k] !== undefined) cfg[k] = opts[k];
    return cfg;
  }

  /* Ho so render theo theme. Dark la thong so dang chay cho cau vang anh kim,
     giu nguyen tung hang so. Light la ho so indigo violet cho nen sang:
     duong cong pow 1.25 cong khoang mau rut gon 0.03 toi 0.85 khien indigo
     dam #4338CA, indigo chinh #6366F1 va tim #8B5CF6 chiem phan lon hat,
     nac lavender sang nhat chi xuat hien o mot so it hat noi khoi nhat;
     loi sang Fresnel giam manh (fresnelGain 0.35 thay vi 0.95, lightHi 1.02
     thay vi 1.14) de hat khong bi day sang thanh trang tren nen sang, anh
     sang vien chi tron nhe ve lavender #C4B5FD (rimMix 0.30), va san alpha
     cua lop hat sau nang len (alphaFace 0.62, alphaDepth 0.88) de hat sau
     giu sac indigo thay vi bi nen sang pha loang thanh tim nhat. */
  function themeProfile(cfg, name){
    if (name === "dark"){
      return {
        stops: cfg.palette, pow: 1.3, lo: 0.02, span: 0.96,
        rim: [1.0, 0.93, 0.66], rimMix: 0.38, fresnelGain: 0.95, lightHi: 1.14,
        alphaFace: 0.48, alphaDepth: 0.80, a2Base: 0.42, a2Gain: 0.76,
        densityFactor: 0.9, sizeFactor: 0.9, sphereScale: 1.1,
        node: 0xDDC3FF, nodeCss: "rgb(221,195,255)",
        rim2d: [255, 232, 150], rim2dMix: 0.32,
        halo: [[0, "rgba(253,252,255,0.48)"], [0.28, "rgba(232,210,254,0.31)"], [0.62, "rgba(203,153,250,0.13)"], [1, "rgba(188,133,242,0)"]],
        halo2d: [[0, "rgba(253,252,255,0.48)"], [0.3, "rgba(232,210,254,0.33)"], [1, "rgba(188,133,242,0)"]]
      };
    }
    return {
      stops: cfg.paletteLight, pow: 1.25, lo: 0.03, span: 0.82,
      rim: [0.835, 0.788, 0.992], rimMix: 0.30, fresnelGain: 0.35, lightHi: 1.02,
      alphaFace: 0.62, alphaDepth: 0.88, a2Base: 0.52, a2Gain: 0.62,
      densityFactor: 0.81, sizeFactor: 1.0, sphereScale: 1.1,
      node: 0xAC89F9, nodeCss: "rgb(172,137,249)",
      rim2d: [213, 201, 253], rim2dMix: 0.30,
      halo: [[0, "rgba(172,137,249,0.36)"], [0.28, "rgba(172,137,249,0.22)"], [0.62, "rgba(143,145,245,0.10)"], [1, "rgba(143,145,245,0)"]],
      halo2d: [[0, "rgba(172,137,249,0.36)"], [0.3, "rgba(172,137,249,0.22)"], [1, "rgba(143,145,245,0)"]]
    };
  }
  function currentThemeName(){
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  /* Theo doi data-theme: goi cb ngay voi theme hien tai roi goi lai moi khi
     nguoi dung doi theme, de cac duong render doi mau tai cho */
  function watchTheme(cb){
    var last = currentThemeName();
    cb(last);
    if (!window.MutationObserver) return { disconnect: function(){} };
    var mo = new MutationObserver(function(){
      var n = currentThemeName();
      if (n !== last){ last = n; cb(n); }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return mo;
  }

  function clamp(v, a, b){ return v < a ? a : (v > b ? b : v); }

  /* Trang thai tuong tac dung chung: keo xoay co quan tinh va con tro day hat.
     Lop bat cham la mot div trong suot hinh tron, kich thuoc va vi tri do
     tung duong render cap nhat theo bo cuc cau cua no (setSphere). Keo ngang
     xoay quanh truc doc, keo doc xoay quanh truc ngang, goc lech nam o offX
     va offY; van toc tha ra nam o velX va velY, duoc tich phan va giam dan
     trong update(dt) goi tu vong lap animation hien co cua moi duong render.
     Con tro co vi tri muc tieu tx, ty va vi tri da lam muot px, py cong do
     manh strength dan toi tStrength, tao chuyen dong day mem va dan hoi tro
     lai khi con tro roi khoi cau. Toa do deu tinh theo pixel trong san khau. */
  function createInteraction(stage){
    var hit = document.createElement("div");
    hit.setAttribute("aria-hidden", "true");
    hit.style.cssText = "position:absolute;border-radius:50%;touch-action:none;cursor:grab;z-index:1;background:transparent;-webkit-tap-highlight-color:transparent;";
    stage.appendChild(hit);
    var S = {
      offX: 0, offY: 0, velX: 0, velY: 0,
      dragging: false, pointerId: null, lastX: 0, lastY: 0, lastT: 0,
      hasPointer: false, px: 0, py: 0, tx: 0, ty: 0, strength: 0, tStrength: 0,
      cx: 0, cy: 0, radius: 0,
      onInvalidate: null,
      hit: hit,
      setSphere: function(cx, cy, r){
        S.cx = cx; S.cy = cy; S.radius = r;
        hit.style.left = (cx - r) + "px";
        hit.style.top = (cy - r) + "px";
        hit.style.width = (r * 2) + "px";
        hit.style.height = (r * 2) + "px";
      },
      update: function(dt){
        if (!S.dragging && (S.velX !== 0 || S.velY !== 0)){
          S.offY += S.velY * dt;
          S.offX += S.velX * dt;
          if (S.offX > 1.15){ S.offX = 1.15; S.velX = 0; }
          if (S.offX < -1.15){ S.offX = -1.15; S.velX = 0; }
          var dec = Math.exp(-2.6 * dt);
          S.velX *= dec; S.velY *= dec;
          if (Math.abs(S.velX) < 0.002) S.velX = 0;
          if (Math.abs(S.velY) < 0.002) S.velY = 0;
        }
        if (S.hasPointer){
          var kp = Math.min(1, dt * 16);
          S.px += (S.tx - S.px) * kp;
          S.py += (S.ty - S.py) * kp;
        }
        var ks = Math.min(1, dt * 7);
        S.strength += (S.tStrength - S.strength) * ks;
        if (S.tStrength === 0 && S.strength < 0.001) S.strength = 0;
      },
      destroy: function(){
        hit.removeEventListener("pointerdown", onDown);
        hit.removeEventListener("pointermove", onMove);
        hit.removeEventListener("pointerup", onUp);
        hit.removeEventListener("pointercancel", onCancel);
        hit.removeEventListener("pointerleave", onLeave);
        if (hit.parentNode) hit.parentNode.removeChild(hit);
      }
    };
    function stagePoint(e){
      var r = stage.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    }
    function distToCenter(p){
      var dx = p[0] - S.cx, dy = p[1] - S.cy;
      return Math.sqrt(dx * dx + dy * dy);
    }
    function onDown(e){
      if (S.radius <= 0) return;
      if (e.button !== undefined && e.button !== 0) return;
      var p = stagePoint(e);
      if (distToCenter(p) > S.radius * 1.03) return;
      S.dragging = true;
      S.pointerId = (e.pointerId !== undefined ? e.pointerId : null);
      S.lastX = e.clientX; S.lastY = e.clientY;
      S.lastT = e.timeStamp || performance.now();
      S.velX = 0; S.velY = 0;
      S.tx = p[0]; S.ty = p[1];
      if (!S.hasPointer){ S.px = p[0]; S.py = p[1]; S.hasPointer = true; }
      S.tStrength = 1;
      try { hit.setPointerCapture(e.pointerId); } catch (err) {}
      hit.style.cursor = "grabbing";
      e.preventDefault();
    }
    function onMove(e){
      var p = stagePoint(e);
      if (S.dragging && (S.pointerId === null || e.pointerId === S.pointerId)){
        var now = e.timeStamp || performance.now();
        var dtm = Math.max(1, now - S.lastT) / 1000;
        var dx = e.clientX - S.lastX, dy = e.clientY - S.lastY;
        var k = 0.0052;
        var dY = dx * k, dX = dy * k;
        S.offY += dY;
        S.offX = clamp(S.offX + dX, -1.15, 1.15);
        var ivY = clamp(dY / dtm, -7, 7), ivX = clamp(dX / dtm, -7, 7);
        S.velY = S.velY * 0.65 + ivY * 0.35;
        S.velX = S.velX * 0.65 + ivX * 0.35;
        S.lastX = e.clientX; S.lastY = e.clientY; S.lastT = now;
        S.tx = p[0]; S.ty = p[1]; S.tStrength = 1;
        if (S.onInvalidate) S.onInvalidate();
        e.preventDefault();
      } else if (distToCenter(p) <= S.radius * 1.03){
        if (!S.hasPointer){ S.px = p[0]; S.py = p[1]; S.hasPointer = true; }
        S.tx = p[0]; S.ty = p[1]; S.tStrength = 1;
      } else {
        S.tStrength = 0;
      }
    }
    function onUp(e){
      if (!S.dragging) return;
      if (S.pointerId !== null && e.pointerId !== S.pointerId) return;
      S.dragging = false;
      S.pointerId = null;
      S.velY = clamp(S.velY, -6, 6);
      S.velX = clamp(S.velX, -6, 6);
      hit.style.cursor = "grab";
      if (e.pointerType === "touch" || e.pointerType === "pen") S.tStrength = 0;
      if (S.onInvalidate) S.onInvalidate();
    }
    function onCancel(){
      S.dragging = false;
      S.pointerId = null;
      S.tStrength = 0;
      hit.style.cursor = "grab";
    }
    function onLeave(){ if (!S.dragging) S.tStrength = 0; }
    hit.addEventListener("pointerdown", onDown);
    hit.addEventListener("pointermove", onMove);
    hit.addEventListener("pointerup", onUp);
    hit.addEventListener("pointercancel", onCancel);
    hit.addEventListener("pointerleave", onLeave);
    return S;
  }

  function init(opts){
    opts = opts || {};
    var hero = document.getElementById(opts.heroId || "heroSec");
    var stage = document.getElementById(opts.stageId || "heroStage");
    var canvas = document.getElementById(opts.canvasId || "heroOrb");
    if (!hero || !stage || !canvas) return null;
    if (canvas.__orbHandle) return canvas.__orbHandle;
    var cfg = mergeCfg(opts);
    var interaction = createInteraction(stage);
    var handle = null;
    if (window.THREE){
      try { handle = initThree(hero, stage, canvas, cfg, interaction); } catch (e) { handle = null; }
    }
    if (!handle) handle = initFallback2D(hero, stage, canvas, cfg, interaction);
    if (handle && handle.destroy){
      var origDestroy = handle.destroy;
      handle.destroy = function(){
        origDestroy();
        interaction.destroy();
      };
    } else {
      interaction.destroy();
    }
    canvas.__orbHandle = handle;
    return handle;
  }

  /* ================= Duong WebGL: three.js + ShaderMaterial ================= */
  function initThree(hero, stage, canvas, cfg, interaction){
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) { return null; }
    var DPR = Math.min(window.devicePixelRatio || 1, cfg.maxDPR);
    renderer.setPixelRatio(DPR);
    renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 8.5);
    var group = new THREE.Group();
    scene.add(group);

    var rnd = makeRnd(cfg.seed);
    var appliedTheme = currentThemeName();
    var prof = themeProfile(cfg, appliedTheme);
    var stops = prof.stops.map(function(h){ return new THREE.Color(h); });
    function palColor(t){
      t = Math.max(0, Math.min(1, t));
      var seg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
      var f = t * (stops.length - 1) - seg;
      return new THREE.Color().copy(stops[seg]).lerp(stops[seg + 1], f);
    }

    /* Cau Fibonacci: diem ung vien, loai bo theo truong luong giac, dich chuyen huong tam */
    var R = cfg.sphereRadius, N = candidateCount();
    var posArr = [], colArr = [], scaleArr = [], phaseArr = [], radArr = [], depArr = [], tArr = [], vArr = [];
    for (var i = 0; i < N; i++){
      var phi = Math.acos(-1 + 2 * i / N);
      var theta = Math.sqrt(N * Math.PI) * phi;
      var ux = Math.sin(phi) * Math.cos(theta), uy = Math.cos(phi), uz = Math.sin(phi) * Math.sin(theta);
      var x = ux * R, y = uy * R, z = uz * R;
      var noise = Math.sin(x * 3.5) * Math.cos(y * 3.5) * Math.sin(z * 3.5) + Math.cos(x * 6) * 0.4;
      if (noise <= cfg.cullThreshold) continue;
      var d = 1 + noise * cfg.deformationAmplitude;
      radArr.push(R * d);
      /* Do sau noi khoi chuan hoa: hat nam sau trong khoi (ban kinh nho) bang 0,
         hat o be mat ngoai bang 1, dung de tach lop loi khoi mo sau khoi lop be mat */
      depArr.push(Math.max(0, Math.min(1, (d - 0.97) / 0.2)));
      posArr.push(x * d, y * d, z * d);
      var t = Math.max(0, Math.min(1, (noise - cfg.cullThreshold) / 1.5));
      /* Bang mau vang am bao hoa, khong co nac trang hay gan trang: nac sang
         nhat dung o #FFF1B8, vang nhat doc ro la vang. Cac nac giu kenh xanh
         la thap so voi do va xanh la cay nen hat doc ro la vang, khong rua
         thanh trang xam. Duong cong pow 1.3 giu tong giua o vung vang dam bao
         hoa, chi hat co t cao nhat moi cham cac nac sang nhat #FEE08A va
         #FFF1B8 lam diem nhan lap lanh. He so sang v toi da 1.03 de mau khong
         bi day qua nguong cat thanh trang khi nhan voi anh sang trong shader. */
      var c = palColor(prof.lo + prof.span * Math.pow(t, prof.pow));
      var v = 0.97 + rnd() * 0.06;
      tArr.push(t); vArr.push(v);
      colArr.push(c.r * v, c.g * v, c.b * v);
      var sc = 0.8 + rnd() * 0.5;
      if (t > 0.78) sc *= 1.18;
      scaleArr.push(sc);
      phaseArr.push(rnd());
    }
    /* Ban kinh hieu dung cua than cau: phan vi 93 cua ban kinh hat sau bien dang,
       nhan he so hieu chuan 0,968 do truc tiep tren anh chup that (than cau do
       duoc nho hon bong chieu ly thuyet vi hat o ria cau thua va mo dan).
       Layout ben duoi dung gia tri nay chu khong dung ban kinh danh nghia R,
       vi be mat loi lom lam than cau render to hon R. */
    var radSorted = radArr.slice().sort(function(a, b){ return a - b; });
    var effR = (radSorted.length ? radSorted[Math.min(radSorted.length - 1, Math.floor(radSorted.length * 0.93))] : R) * 0.968;
    var pCount = tArr.length;
    var colAttr = new THREE.Float32BufferAttribute(colArr, 3);
    var scaleOrig = scaleArr.slice();
    var scaleAttr = new THREE.Float32BufferAttribute(scaleArr, 1);
    var posOrig = posArr.slice();
    var posAttr = new THREE.Float32BufferAttribute(posArr, 3);
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", posAttr);
    pGeo.setAttribute("aColor", colAttr);
    pGeo.setAttribute("aScale", scaleAttr);
    pGeo.setAttribute("aPhase", new THREE.Float32BufferAttribute(phaseArr, 1));
    pGeo.setAttribute("aDepth", new THREE.Float32BufferAttribute(depArr, 1));
    var pMat = new THREE.ShaderMaterial({
      uniforms: {
        uSize: { value: 0.066 * prof.sizeFactor },
        uScale: { value: 300 },
        uTime: { value: 0 },
        uOpacity: { value: cfg.particleOpacity },
        uBreathAmp: { value: cfg.breathingAmplitude },
        uBreathFreq: { value: cfg.breathingFrequency },
        uRimColor: { value: new THREE.Color(prof.rim[0], prof.rim[1], prof.rim[2]) },
        uRimMix: { value: prof.rimMix },
        uFresnelGain: { value: prof.fresnelGain },
        uLightHi: { value: prof.lightHi },
        uAlphaFace: { value: prof.alphaFace },
        uAlphaDepth: { value: prof.alphaDepth },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uPush: { value: 0 },
        uAspect: { value: 1 },
        uPushRadius: { value: 0.38 },
        uPushStrength: { value: 0.06 }
      },
      vertexShader: [
        "uniform float uSize;",
        "uniform float uScale;",
        "uniform float uTime;",
        "uniform float uBreathAmp;",
        "uniform float uBreathFreq;",
        "uniform vec3 uRimColor;",
        "uniform float uRimMix;",
        "uniform float uFresnelGain;",
        "uniform float uLightHi;",
        "uniform float uAlphaFace;",
        "uniform float uAlphaDepth;",
        "uniform vec2 uPointer;",
        "uniform float uPush;",
        "uniform float uAspect;",
        "uniform float uPushRadius;",
        "uniform float uPushStrength;",
        "attribute vec3 aColor;",
        "attribute float aScale;",
        "attribute float aPhase;",
        "attribute float aDepth;",
        "varying vec3 vColor;",
        "varying float vAlpha;",
        "varying float vLight;",
        "void main(){",
        "  vec3 nrm0 = normalize(position);",
        "  float breath = 1.0 + uBreathAmp * sin(uTime * uBreathFreq * 6.28318 + aPhase * 6.28318);",
        "  vec3 pos = position * breath;",
        "  vec4 mv = modelViewMatrix * vec4(pos, 1.0);",
        "  vec3 nrm = normalize(normalMatrix * nrm0);",
        "  vec3 viewDir = normalize(-mv.xyz);",
        "  float facing = dot(nrm, viewDir);",
        "  float faceMix = smoothstep(-1.0, 1.0, facing);",
        "  float fres = pow(1.0 - abs(facing), 3.0);",
        "  vec3 L = normalize(vec3(-0.45, 0.75, 0.65));",
        "  float dif = max(dot(nrm, L), 0.0);",
        "  vLight = (0.86 + 0.46 * dif) * mix(0.60, uLightHi, faceMix) * mix(0.82, 1.03, aDepth) * (1.0 + uFresnelGain * fres);",
        "  vAlpha = mix(uAlphaFace, 1.0, faceMix) * mix(uAlphaDepth, 1.0, aDepth);",
        "  vColor = mix(aColor * mix(0.86, 1.06, faceMix), uRimColor, fres * uRimMix);",
        "  gl_PointSize = uSize * aScale * uScale / max(0.1, -mv.z);",
        "  vec4 clip = projectionMatrix * mv;",
        "  if (uPush > 0.003) {",
        "    vec2 ndcP = clip.xy / max(0.0001, clip.w);",
        "    vec2 dvec = vec2((ndcP.x - uPointer.x) * uAspect, ndcP.y - uPointer.y);",
        "    float pdist = length(dvec);",
        "    float fall = 1.0 - smoothstep(0.0, uPushRadius, pdist);",
        "    fall = fall * fall * (3.0 - 2.0 * fall);",
        "    vec2 dirC = pdist > 0.0001 ? dvec / pdist : vec2(0.0);",
        "    vec2 offC = dirC * fall * uPushStrength * uPush;",
        "    clip.xy += vec2(offC.x / uAspect, offC.y) * clip.w;",
        "  }",
        "  gl_Position = clip;",
        "}"
      ].join("\n"),
      fragmentShader: [
        "uniform float uOpacity;",
        "varying vec3 vColor;",
        "varying float vAlpha;",
        "varying float vLight;",
        "void main(){",
        "  vec2 uv = gl_PointCoord - vec2(0.5);",
        "  float d = length(uv) * 2.0;",
        "  float a = smoothstep(1.0, 0.42, d);",
        "  if (a < 0.02) discard;",
        "  gl_FragColor = vec4(vColor * vLight, a * vAlpha * uOpacity);",
        "}"
      ].join("\n"),
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.NormalBlending
    });
    var points = new THREE.Points(pGeo, pMat);
    points.frustumCulled = false;
    group.add(points);
    /* Mat do theo theme: so diem ung vien luon tao o muc Dark (desktop
       40.000), rieng Light an deu theo ti le tich luy cua densityFactor
       0,81 de mat do hieu dung con 81% (tuong duong khoang 32.400 ung vien
       desktop, tablet va mobile giam cung ty le), phan bo Fibonacci van
       deu vi hat an rai deu theo thu tu tao. Dark khoi phuc lai toan bo
       hat, khong doi gi. Mot hat duoc giu lai khi floor((i+1)*f) lon hon
       floor(i*f), cach nay giu dung he so cho moi gia tri f. */
    function applyDensity(p){
      var f = p.densityFactor;
      for (var j = 0; j < pCount; j++){
        var keep = f >= 1 || Math.floor((j + 1) * f) > Math.floor(j * f);
        if (keep){
          scaleAttr.setX(j, scaleOrig[j]);
          posAttr.setXYZ(j, posOrig[j * 3], posOrig[j * 3 + 1], posOrig[j * 3 + 2]);
        } else {
          scaleAttr.setX(j, 0);
          posAttr.setXYZ(j, 0, 0, -999);
        }
      }
      scaleAttr.needsUpdate = true;
      posAttr.needsUpdate = true;
    }
    applyDensity(prof);

    /* Halo cho nut relay: gradient theo ho so theme. Dark giu gradient tim
       nhat hien tai (da nhat di 40%, do dam giam mot nua so voi ban truoc);
       Light dung quang tim bao hoa vua phai de thay duoc tren nen sang */
    function haloTexture(p){
      var c = document.createElement("canvas"); c.width = c.height = 128;
      var g = c.getContext("2d");
      var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      p.halo.forEach(function(s){ gr.addColorStop(s[0], s[1]); });
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }
    var haloTex = haloTexture(prof);

    /* 3 vong quy dao, moi vong mang mot nut relay, ban kinh va huong nghieng
       phan bo deu quanh cau, khong con vong trong khong co nut relay */
    var rings = [];
    var RING_OP = [0.72, 0.82, 0.64];
    for (var k = 0; k < cfg.orbitCount; k++){
      var ringR = R * (1.10 + 0.06 * k);
      var verts = [];
      for (var j = 0; j < 91; j++){
        var a = j / 91 * Math.PI * 2;
        var rr = ringR + Math.sin(4 * a) * 0.1;
        verts.push(Math.cos(a) * rr, Math.sin(a) * rr, 0);
      }
      var rGeo = new THREE.BufferGeometry();
      rGeo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
      var rMat = new THREE.LineBasicMaterial({ color: palColor(0.52 + k * 0.06), transparent: true, opacity: RING_OP[k % RING_OP.length], blending: THREE.NormalBlending, depthWrite: false });
      var line = new THREE.LineLoop(rGeo, rMat);
      var pivot = new THREE.Group();
      pivot.rotation.set(0.35 + k * 1.05, 0.2 + k * 1.05, k * 0.6);
      var spinner = new THREE.Group();
      spinner.add(line);
      pivot.add(spinner);
      group.add(pivot);
      var ring = { spinner: spinner, speed: (k % 2 === 0 ? 1 : -1) * cfg.orbitSpeed, radius: ringR, node: null, angle: k * Math.PI * 2 / 3, mat: rMat, nodeMat: null, haloMat: null };
      if (k < cfg.relayCount){
        var nodeMat = new THREE.MeshBasicMaterial({ color: prof.node });
        var node = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), nodeMat);
        var haloMat = new THREE.SpriteMaterial({ map: haloTex, transparent: true, opacity: 1.0, blending: THREE.NormalBlending, depthWrite: false });
        var halo = new THREE.Sprite(haloMat);
        halo.scale.set(0.46, 0.46, 1);
        node.add(halo);
        spinner.add(node);
        ring.node = node;
        ring.nodeMat = nodeMat;
        ring.haloMat = haloMat;
      }
      rings.push(ring);
    }
    function placeNodes(){
      rings.forEach(function(rg){
        if (!rg.node) return;
        var rr = rg.radius + Math.sin(4 * rg.angle) * 0.1;
        rg.node.position.set(Math.cos(rg.angle) * rr, Math.sin(rg.angle) * rr, 0);
      });
    }
    placeNodes();

    /* Doi palette tai cho khi theme thay doi: tinh lai mau hat tu tham so t
       va he so sang v da luu, cap nhat uniforms shading, mau vong quy dao,
       loi nut relay va texture quang. Renderer, scene va vong lap animation
       giu nguyen, khong khoi tao lai gi ca. */
    function applyTheme(name){
      if (name === appliedTheme) return;
      appliedTheme = name;
      prof = themeProfile(cfg, name);
      stops = prof.stops.map(function(h){ return new THREE.Color(h); });
      for (var i = 0; i < pCount; i++){
        var c = palColor(prof.lo + prof.span * Math.pow(tArr[i], prof.pow));
        colAttr.setXYZ(i, c.r * vArr[i], c.g * vArr[i], c.b * vArr[i]);
      }
      colAttr.needsUpdate = true;
      pMat.uniforms.uRimColor.value.setRGB(prof.rim[0], prof.rim[1], prof.rim[2]);
      pMat.uniforms.uRimMix.value = prof.rimMix;
      pMat.uniforms.uFresnelGain.value = prof.fresnelGain;
      pMat.uniforms.uLightHi.value = prof.lightHi;
      pMat.uniforms.uAlphaFace.value = prof.alphaFace;
      pMat.uniforms.uAlphaDepth.value = prof.alphaDepth;
      pMat.uniforms.uSize.value = 0.066 * prof.sizeFactor;
      applyDensity(prof);
      var oldTex = haloTex;
      haloTex = haloTexture(prof);
      rings.forEach(function(rg, k){
        rg.mat.color.copy(palColor(0.52 + k * 0.06));
        if (rg.nodeMat) rg.nodeMat.color.setHex(prof.node);
        if (rg.haloMat){ rg.haloMat.map = haloTex; rg.haloMat.needsUpdate = true; }
      });
      if (oldTex) oldTex.dispose();
      layout();
      if (!running) renderer.render(scene, camera);
    }

    /* Bo cuc: desktop cau lon nam phai, cat mep phai va duoi; duoi 1024px cau can giua phia tren */
    var baseScale = 1;
    var hitCx = 0, hitCy = 0, hitR = 0;
    var HALF_H = Math.tan(45 * Math.PI / 360) * 8.5;
    function layout(){
      var w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      pMat.uniforms.uScale.value = renderer.domElement.height * 0.5;
      var halfW = HALF_H * camera.aspect;
      if (window.innerWidth < 1024){
        /* Mobile: chu dung truoc, cau nam duoi khoi chu trong dai dem o day san khau */
        var dPx = Math.min(w * 0.94, 360);
        baseScale = (dPx / h) * HALF_H / R;
        var centerTopPx = h - 20 - dPx / 2;
        hitCx = w / 2; hitCy = centerTopPx; hitR = dPx / 2;
        group.position.set(0, HALF_H - (centerTopPx / h) * 2 * HALF_H, 0);
      } else {
        /* Desktop theo anh mau 1672x941: duong kinh cau khoang 68,4% chieu cao khung nhin,
           tam cau o 72% chieu rong va 50,2% chieu cao khung nhin, cat nhe mep phai,
           noi dung trai khong bi cau che */
        var vh = window.innerHeight || h;
        var dPxD = vh * 0.684;
        /* Giai nguoc hinh non tiep tuyen cua camera: tim ban kinh the gioi rw sao cho
           duong kinh bong chieu cua qua cau ban kinh rw dung bang dPxD pixel.
           Cong thuc dia phang (dPxD / h) * HALF_H bo qua do phong dai phoi canh o
           ria cau nen cau render to hon muc tieu khoang 15%, day la goc loi cu. */
        var tanHalf = HALF_H / 8.5;
        var tanA = (dPxD / h) * tanHalf;
        var rw = 8.5 * tanA / Math.sqrt(1 + tanA * tanA);
        baseScale = rw / effR;
        var cxPx = w * 0.72;
        var cyPx = vh * 0.502 - stage.getBoundingClientRect().top;
        if (cyPx < h * 0.3) cyPx = h * 0.3;
        if (cyPx > h * 0.7) cyPx = h * 0.7;
        hitCx = cxPx; hitCy = cyPx; hitR = dPxD / 2;
        group.position.set(-halfW + (cxPx / w) * 2 * halfW, HALF_H - (cyPx / h) * 2 * HALF_H, 0);
      }
      /* Kich thuoc cau theo theme: Dark he so 1,0 giu nguyen duong kinh
         khoang 68,4% chieu cao khung hinh, Light he so 1,1 nang duong kinh
         len khoang 75,2%. Tam cau khong doi vi position da tinh rieng o
         tren, vong quy dao va nut relay nam trong cung group nen co gian
         theo dung ti le. */
      var ss = prof.sphereScale || 1;
      group.scale.set(baseScale * ss, baseScale * ss, baseScale * ss);
      /* Lop bat cham khop dung tam va duong kinh than cau tren san khau,
         co gian theo he so kich thuoc cau cua theme nhu nhom cau */
      interaction.setSphere(hitCx, hitCy, hitR * ss);
      pMat.uniforms.uAspect.value = camera.aspect || 1;
    }
    layout();
    var ro = null;
    if (window.ResizeObserver){
      ro = new ResizeObserver(function(){ layout(); });
      ro.observe(stage);
    } else {
      window.addEventListener("resize", layout);
    }

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var raf = 0, running = false, inView = true, last = 0, time = 0, io = null;
    var autoRotY = 0, autoRotX = 0;
    /* Dong bo con tro da lam muot tu trang thai tuong tac vao shader:
       toa do pixel trong san khau doi sang NDC, do manh day lay tu strength */
    function syncPointer(){
      var w = stage.clientWidth || 1, h = stage.clientHeight || 1;
      pMat.uniforms.uPointer.value.set((interaction.px / w) * 2 - 1, -((interaction.py / h) * 2 - 1));
      pMat.uniforms.uPush.value = interaction.hasPointer ? interaction.strength : 0;
      pMat.uniforms.uAspect.value = camera.aspect || 1;
    }
    function frame(now){
      if (!running) return;
      var dt = Math.min(0.05, Math.max(0.0001, (now - last) / 1000));
      last = now;
      time += dt;
      pMat.uniforms.uTime.value = time;
      /* Tu xoay tam dung trong luc keo de keo ghi de goc xoay; quan tinh
         tich phan trong interaction.update, giam dan roi chi con tu xoay */
      interaction.update(dt);
      if (!interaction.dragging){
        autoRotY += cfg.rotationSpeedY * dt;
        autoRotX += cfg.rotationSpeedX * dt;
      }
      group.rotation.y = autoRotY + interaction.offY;
      group.rotation.x = autoRotX + interaction.offX;
      syncPointer();
      rings.forEach(function(rg){
        rg.spinner.rotation.z += rg.speed * dt;
        if (rg.node){
          /* Chi rieng nut relay chay nhanh gap doi ban truoc (0,036 len 0,072):
             huong theo chieu vong cua no, toc do lay tu cfg.relaySpeed thay vi
             toc do quay vong quy dao */
          rg.angle += (rg.speed < 0 ? -cfg.relaySpeed : cfg.relaySpeed) * dt;
          var rr = rg.radius + Math.sin(4 * rg.angle) * 0.1;
          rg.node.position.set(Math.cos(rg.angle) * rr, Math.sin(rg.angle) * rr, 0);
        }
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }
    function start(){
      if (running || reduced) return;
      if (!inView || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop(){
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function onVis(){ if (document.hidden) stop(); else start(); }

    /* Ve ngay khung dau tien o trang thai chuan, khong cho mo dan dai */
    renderer.render(scene, camera);
    /* Khi vong lap dung (giam chuyen dong hoac ngoai tam nhin), keo van cap
       nhat goc xoay va ve lai mot khung tinh de cau phan hoi truc tiep */
    interaction.onInvalidate = function(){
      if (running) return;
      group.rotation.y = autoRotY + interaction.offY;
      group.rotation.x = autoRotX + interaction.offX;
      syncPointer();
      renderer.render(scene, camera);
    };
    var themeWatch = watchTheme(applyTheme);
    if (!reduced){
      if (window.IntersectionObserver){
        io = new IntersectionObserver(function(entries){
          inView = entries[0].isIntersecting;
          if (inView) start(); else stop();
        }, { threshold: 0.02 });
        io.observe(hero);
      }
      document.addEventListener("visibilitychange", onVis);
      start();
    }
    return {
      pause: stop,
      resume: start,
      setTheme: applyTheme,
      destroy: function(){
        stop();
        themeWatch.disconnect();
        if (ro) ro.disconnect();
        if (io) io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        pGeo.dispose(); pMat.dispose();
        rings.forEach(function(rg){
          rg.spinner.children.forEach(function(ch){
            if (ch.geometry) ch.geometry.dispose();
            if (ch.material) ch.material.dispose();
          });
        });
        haloTex.dispose();
        renderer.dispose();
        canvas.__orbHandle = null;
      }
    };
  }

  /* ================= Duong du phong: canvas 2D khi khong co WebGL ================= */
  function initFallback2D(hero, stage, canvas, cfg, interaction){
    var ctx = canvas.getContext("2d");
    if (!ctx) return { pause: function(){}, resume: function(){}, destroy: function(){} };
    canvas.style.opacity = "1";
    var appliedTheme = currentThemeName();
    var prof = themeProfile(cfg, appliedTheme);
    var stops = prof.stops.map(hexRgb);
    var rnd = makeRnd(cfg.seed);
    var R = cfg.sphereRadius, N = candidateCount();
    var pts = [], radArr = [];
    for (var i = 0; i < N; i++){
      var phi = Math.acos(-1 + 2 * i / N);
      var theta = Math.sqrt(N * Math.PI) * phi;
      var ux = Math.sin(phi) * Math.cos(theta), uy = Math.cos(phi), uz = Math.sin(phi) * Math.sin(theta);
      var x = ux * R, y = uy * R, z = uz * R;
      var nz = Math.sin(x * 3.5) * Math.cos(y * 3.5) * Math.sin(z * 3.5) + Math.cos(x * 6) * 0.4;
      if (nz <= cfg.cullThreshold) continue;
      var d = 1 + nz * cfg.deformationAmplitude;
      radArr.push(R * d);
      var t = Math.max(0, Math.min(1, (nz - cfg.cullThreshold) / 1.5));
      var c = palRgb(stops, prof.lo + prof.span * Math.pow(t, prof.pow));
      var sc = 0.8 + rnd() * 0.5;
      if (t > 0.78) sc *= 1.18;
      pts.push([x * d, y * d, z * d, Math.round(c[0]), Math.round(c[1]), Math.round(c[2]), sc, t]);
    }
    /* Ban kinh hieu dung cua than cau, cung dinh nghia va he so hieu chuan voi duong WebGL */
    var radSorted = radArr.slice().sort(function(a, b){ return a - b; });
    var effR = (radSorted.length ? radSorted[Math.min(radSorted.length - 1, Math.floor(radSorted.length * 0.93))] : R) * 0.968;
    var rings = [];
    for (var k = 0; k < cfg.orbitCount; k++){
      rings.push({
        radius: R * (1.10 + 0.06 * k),
        rx: 0.35 + k * 1.05, ry: 0.2 + k * 1.05, rz: k * 0.6,
        spin: 0, speed: (k % 2 === 0 ? 1 : -1) * cfg.orbitSpeed,
        angle: k * Math.PI * 2 / 3, node: k < cfg.relayCount,
        col: palRgb(stops, 0.52 + k * 0.06),
        op: [0.72, 0.82, 0.64][k % 3]
      });
    }
    function rotXYZ(px, py, pz, ax, ay, az){
      var c, s, t;
      c = Math.cos(az); s = Math.sin(az); t = px * c - py * s; py = px * s + py * c; px = t;
      c = Math.cos(ay); s = Math.sin(ay); t = px * c + pz * s; pz = -px * s + pz * c; px = t;
      c = Math.cos(ax); s = Math.sin(ax); t = py * c - pz * s; pz = py * s + pz * c; py = t;
      return [px, py, pz];
    }
    var DPR2 = Math.min(window.devicePixelRatio || 1, cfg.maxDPR);
    var W = 0, H = 0, cx = 0, cy = 0, radPx = 0, curS = 0;
    var CAM = 8.5, HALF = Math.tan(45 * Math.PI / 360) * CAM;
    function sizeCanvas(){
      W = stage.clientWidth; H = stage.clientHeight;
      if (!W || !H) return false;
      canvas.width = Math.round(W * DPR2);
      canvas.height = Math.round(H * DPR2);
      if (window.innerWidth < 1024){
        var dPx = Math.min(W * 0.94, 360);
        radPx = dPx / 2; cx = W / 2; cy = H - 20 - radPx;
        curS = (2 * radPx * HALF) / (R * H);
      } else {
        /* Cung ti le voi duong WebGL: duong kinh than cau 68,4% chieu cao khung nhin,
           tam 72% rong, 50,2% cao. He so ve giai nguoc hinh non tiep tuyen tren ban
           kinh hieu dung effR nhu duong WebGL, khong dung ban kinh danh nghia R. */
        var vh2 = window.innerHeight || H;
        radPx = vh2 * 0.684 / 2;
        cx = W * 0.72;
        cy = vh2 * 0.502 - stage.getBoundingClientRect().top;
        if (cy < H * 0.3) cy = H * 0.3;
        if (cy > H * 0.7) cy = H * 0.7;
        var q = radPx * 2 * HALF / (H * CAM);
        curS = (CAM * q / Math.sqrt(1 + q * q)) / effR;
      }
      /* Kich thuoc cau theo theme, cung he so sphereScale voi duong WebGL:
         Dark 1,0 giu nguyen, Light 1,1 tang duong kinh 10%, tam cau giu
         nguyen vi cx va cy da tinh rieng o tren */
      var ss2 = prof.sphereScale || 1;
      if (ss2 !== 1){ curS *= ss2; radPx *= ss2; }
      /* Lop bat cham khop tam va ban kinh cau cua duong du phong */
      interaction.setSphere(cx, cy, radPx);
      return true;
    }
    var rotY = 0, rotX = 0, drawRotY = 0, drawRotX = 0;
    function project(px, py, pz, s){
      var q = rotXYZ(px, py, pz, drawRotX, drawRotY, 0);
      var wx = q[0] * s, wy = q[1] * s, wz = q[2] * s;
      var persp = CAM / (CAM - wz);
      var unit = (H * DPR2) / (2 * HALF);
      return [cx * DPR2 + wx * persp * unit, cy * DPR2 - wy * persp * unit, wz, persp];
    }
    function draw(){
      if (canvas.width !== Math.round(stage.clientWidth * DPR2) || canvas.height !== Math.round(stage.clientHeight * DPR2)){
        if (!sizeCanvas()) return;
      }
      if (!W || !H) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      /* Goc ve = tu xoay cong goc lech keo va quan tinh tu trang thai chung */
      drawRotY = rotY + interaction.offY;
      drawRotX = rotX + interaction.offX;
      var s = curS;
      var unit = (H * DPR2) / (2 * HALF);
      var i, j, pr;
      /* Vong quy dao truoc, hat sau, nut relay tren cung */
      rings.forEach(function(rg){
        ctx.beginPath();
        for (j = 0; j <= 91; j++){
          var a = (j % 91) / 91 * Math.PI * 2;
          var rr = rg.radius + Math.sin(4 * a) * 0.1;
          var lp = rotXYZ(Math.cos(a) * rr, Math.sin(a) * rr, 0, rg.rx, rg.ry, rg.rz + rg.spin);
          pr = project(lp[0], lp[1], lp[2], s);
          if (j === 0) ctx.moveTo(pr[0], pr[1]); else ctx.lineTo(pr[0], pr[1]);
        }
        ctx.strokeStyle = "rgba(" + Math.round(rg.col[0]) + "," + Math.round(rg.col[1]) + "," + Math.round(rg.col[2]) + "," + rg.op + ")";
        ctx.lineWidth = Math.max(1, DPR2 * 0.8);
        ctx.stroke();
      });
      var proj = [];
      var densF = prof.densityFactor;
      for (i = 0; i < pts.length; i++){
        if (densF < 1 && Math.floor((i + 1) * densF) <= Math.floor(i * densF)) continue;
        pr = project(pts[i][0], pts[i][1], pts[i][2], s);
        /* Day hat ra xa con tro trong vung anh huong gioi han quanh con tro,
           do day mem theo duong cong va theo strength da lam muot nen hat
           dan hoi tro lai khi con tro roi di, khong giat */
        if (interaction.strength > 0.003 && interaction.hasPointer){
          var pdx = pr[0] - interaction.px * DPR2, pdy = pr[1] - interaction.py * DPR2;
          var pd = Math.sqrt(pdx * pdx + pdy * pdy);
          var prad = Math.max(70, radPx * 0.5) * DPR2;
          if (pd < prad && pd > 0.01){
            var pf = 1 - pd / prad;
            pf = pf * pf * (3 - 2 * pf);
            var pamt = pf * Math.min(30, radPx * 0.09) * DPR2 * interaction.strength;
            pr[0] += pdx / pd * pamt;
            pr[1] += pdy / pd * pamt;
          }
        }
        proj.push([pr[0], pr[1], pr[2], pr[3], pts[i][3], pts[i][4], pts[i][5], pts[i][6]]);
      }
      proj.sort(function(a, b){ return a[2] - b[2]; });
      var maxWz = R * s * 1.15;
      for (j = 0; j < proj.length; j++){
        var P = proj[j];
        var depth = Math.max(0, Math.min(1, (P[2] / maxWz + 1) / 2));
        var alpha = Math.min(1, (prof.a2Base + prof.a2Gain * depth) * cfg.particleOpacity);
        var rad = 0.066 * prof.sizeFactor * P[7] * (canvas.height * 0.5) / Math.max(0.1, CAM - P[2]) * 0.5 * (0.78 + 0.44 * depth);
        if (rad < 0.4) rad = 0.4;
        /* Anh sang vien theo ho so theme: hat cang gan mep cau tren man hinh
           cang sang ve mau vien cua theme (Dark vang sang, Light lavender),
           he so tron han che de hat khong bi rua mau */
        var dxs = P[0] / DPR2 - cx, dys = P[1] / DPR2 - cy;
        var rim = Math.max(0, Math.min(1, (Math.sqrt(dxs * dxs + dys * dys) / Math.max(1, radPx) - 0.78) / 0.22));
        var shade = 0.86 + 0.24 * depth;
        var rm = rim * prof.rim2dMix;
        var cr = Math.min(255, Math.round((P[4] * shade) * (1 - rm) + prof.rim2d[0] * rm));
        var cg = Math.min(255, Math.round((P[5] * shade) * (1 - rm) + prof.rim2d[1] * rm));
        var cb = Math.min(255, Math.round((P[6] * shade) * (1 - rm) + prof.rim2d[2] * rm));
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + cr + "," + cg + "," + cb + "," + alpha.toFixed(3) + ")";
        ctx.arc(P[0], P[1], rad, 0, 6.2832);
        ctx.fill();
      }
      rings.forEach(function(rg){
        if (!rg.node) return;
        var nrr = rg.radius + Math.sin(4 * rg.angle) * 0.1;
        var np = rotXYZ(Math.cos(rg.angle) * nrr, Math.sin(rg.angle) * nrr, 0, rg.rx, rg.ry, rg.rz + rg.spin);
        var npr = project(np[0], np[1], np[2], s);
        var haloR = 0.28 * unit * s * npr[3];
        var gr = ctx.createRadialGradient(npr[0], npr[1], 0, npr[0], npr[1], haloR);
        prof.halo2d.forEach(function(hs){ gr.addColorStop(hs[0], hs[1]); });
        ctx.beginPath(); ctx.fillStyle = gr; ctx.arc(npr[0], npr[1], haloR, 0, 6.2832); ctx.fill();
        ctx.beginPath(); ctx.fillStyle = prof.nodeCss;
        ctx.arc(npr[0], npr[1], Math.max(1.6, 0.05 * unit * s * npr[3]), 0, 6.2832); ctx.fill();
      });
    }
    sizeCanvas();
    /* Doi palette tai cho khi theme thay doi, cung co che voi duong WebGL:
       tinh lai mau hat va vong quy dao tu ho so theme moi roi ve lai */
    function applyTheme(name){
      if (name === appliedTheme) return;
      appliedTheme = name;
      prof = themeProfile(cfg, name);
      stops = prof.stops.map(hexRgb);
      for (var i = 0; i < pts.length; i++){
        var c = palRgb(stops, prof.lo + prof.span * Math.pow(pts[i][7], prof.pow));
        pts[i][3] = Math.round(c[0]); pts[i][4] = Math.round(c[1]); pts[i][5] = Math.round(c[2]);
      }
      rings.forEach(function(rg, k){ rg.col = palRgb(stops, 0.52 + k * 0.06); });
      sizeCanvas();
      if (!running) draw();
    }
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var raf = 0, running = false, inView = true, last = 0, io = null, ro = null;
    function tick(now){
      if (!running) return;
      var dt = Math.min(0.05, Math.max(0.0001, (now - last) / 1000));
      last = now;
      interaction.update(dt);
      if (!interaction.dragging){
        rotY += cfg.rotationSpeedY * dt;
        rotX += cfg.rotationSpeedX * dt;
      }
      rings.forEach(function(rg){
        rg.spin += rg.speed * dt;
        if (rg.node) rg.angle += (rg.speed < 0 ? -cfg.relaySpeed : cfg.relaySpeed) * dt;
      });
      draw();
      raf = requestAnimationFrame(tick);
    }
    function start(){
      if (running || reduced) return;
      if (!inView || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
    function stop(){
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function onVis(){ if (document.hidden) stop(); else start(); }
    draw();
    interaction.onInvalidate = function(){ if (!running) draw(); };
    var themeWatch = watchTheme(applyTheme);
    if (!reduced){
      if (window.ResizeObserver){
        ro = new ResizeObserver(function(){ sizeCanvas(); });
        ro.observe(stage);
      }
      if (window.IntersectionObserver){
        io = new IntersectionObserver(function(en){
          inView = en[0].isIntersecting;
          if (inView) start(); else stop();
        }, { threshold: 0.02 });
        io.observe(hero);
      }
      document.addEventListener("visibilitychange", onVis);
      start();
    }
    return {
      pause: stop,
      resume: start,
      setTheme: applyTheme,
      destroy: function(){
        stop();
        themeWatch.disconnect();
        if (ro) ro.disconnect();
        if (io) io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        canvas.__orbHandle = null;
      }
    };
  }

  window.SpartOrbitalSphere = { init: init, defaults: DEFAULTS };
})();
