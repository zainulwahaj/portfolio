// Mercury. One body of liquid metal lives behind the page. It stands as a word
// at the head of each chapter: it gathers from loose drops as the word comes
// into view and runs off as the word leaves. A drop follows the pointer and
// joins whatever it touches. The canvas only ever draws the metal; every word
// a reader needs is ordinary markup above it.
(() => {
  const TW = 1536, TH = 512, DROPS = 16;
  // This file is also run as a worker. There it only does the arithmetic that turns a drawn word
  // into its two soft fields, which is the slow part of starting up: about 1.8 s on a phone-speed
  // processor. The page is then free to draw its text while the metal is prepared.
  if (typeof document === 'undefined') {
    self.onmessage = (e) => fields(e.data.ink, e.data.k, () => {}).then(({ f, span }) => self.postMessage({ id: e.data.id, f, span }, [f.buffer]));
    return;
  }
  const HERE = document.currentScript && document.currentScript.src;
  // the stylesheet sets the chapter words as plain type until this says the metal is on its way
  document.documentElement.classList.add('mx-js');

  const VS = `#version 300 es
void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

  // The metal is drawn in two passes. The first works out how much metal is at each pixel and how thick it stands;
  // the second lights it, reading its neighbours from the first instead of working them out again. The room it
  // mirrors never changes, so that is painted once into a map.
  const HEAD = `#version 300 es
precision highp float;
precision highp sampler2DArray;
const float PI = 3.14159265;
float hash(float n){ return fract(sin(n) * 43758.5453); }
`;

  const FIELD = `
uniform sampler2DArray uWords;
uniform vec2 uRes;
uniform float uTime, uPx, uUnit, uTop;
uniform vec4 uBox[2];
uniform vec4 uWord[2];   // layer, how far gathered, how far run, build
uniform vec3 uDrop[${DROPS}];
uniform int uDrops;
float vnoise(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }

// One word. x: how much metal there is here (above one half is inside the liquid).
// y: how thick it stands, so a stroke is domed from edge to edge.
vec2 word(vec4 b, vec4 w, vec2 p){
  if (w.w < 0.25) return vec2(0.0);
  vec2 q = (p - b.xy) / b.zw;
  if (q.x < -0.01 || q.x > 1.01 || q.y < -0.02 || q.y > 1.02 + w.z) return vec2(0.0);
  q.x += 0.0030 * sin(q.y * 8.0 + uTime * 0.9 + w.x) + 0.0018 * sin(q.y * 17.0 - uTime * 1.3);
  q.y += 0.008 * sin(q.x * 9.0 + uTime * 0.7 + w.x * 2.0);
  // leaving, the metal runs: the lower part of every letter is drawn down, some columns further than others
  q.y -= w.z * (0.3 + 0.7 * vnoise(q.x * 11.0 + 3.0 + w.x * 7.0)) * smoothstep(0.2, 1.15, q.y);
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return vec2(0.0);
  vec2 v = texture(uWords, vec3(q, floor(w.x + 0.5))).rg;
  // gathering: at first only the thickest places hold metal, as beads; then the strokes join up and fill
  float e = smoothstep(w.y - 0.10, w.y + 0.10, v.y);
  return vec2(v.x * e, smoothstep(max(0.42, w.y - 0.04), 0.95, v.y) * e * w.w);
}

vec2 field(vec2 p){
  vec2 f = word(uBox[0], uWord[0], p) + word(uBox[1], uWord[1], p);
  for (int i = 0; i < uDrops; i++) {
    vec3 d = uDrop[i];
    vec2 v = p - d.xy;
    float q = dot(v, v) / (d.z * d.z);
    if (q < 12.0) {
      float e = exp(-q);
      // a small drop stands lower than a large one
      f += vec2(e, e * 0.55 * clamp(d.z / (uUnit * 0.05), 0.2, 2.0));
    }
  }
  // nothing reaches the bar: the metal thins out under it
  f *= smoothstep(uTop * 0.3, uTop, p.y);
  return vec2(f.x, min(f.y, 2.4));
}
`;

  const FIELD_FS = `${HEAD}${FIELD}
out vec2 o;
void main(){ o = field(vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y)); }`;

  const ROOM = `
float rise(vec2 f){
  float x = clamp((f.x - 0.5) / 0.5, 0.0, 1.0);
  return sqrt(1.0 - (1.0 - x) * (1.0 - x)) * (0.3 + 0.7 * f.y);
}

float pane(vec2 p, vec2 c, vec2 h, float s){ vec2 d = abs(p - c) - h; return smoothstep(s, -s, max(d.x, d.y)); }

// The room the metal mirrors. Behind the camera it is lit: a wall that is white
// at the horizon and cools to steel overhead, a hard black line under the
// horizon, then a pale stage. A long box of light hangs overhead, two strips
// stand at the sides, two more behind the metal put a rim on every edge, three
// small lamps make the glints, and one light keeps walking round.
vec3 room(vec2 s){
  float lon = s.x, lat = s.y;
  float front = smoothstep(2.35, 1.0, abs(lon));
  vec3 c = vec3(0.005, 0.006, 0.009);
  vec3 wall = mix(vec3(1.0, 0.985, 0.955), vec3(0.08, 0.14, 0.27), smoothstep(0.0, 0.7, lat)) * (1.0 - 0.9 * smoothstep(0.75, 1.3, lat));
  c += wall * smoothstep(0.0, 0.035, lat) * front;
  c += vec3(0.60, 0.55, 0.50) * smoothstep(-0.07, -0.5, lat) * smoothstep(-1.45, -0.65, lat) * front;
  float key = pane(s, vec2(0.2, 1.02), vec2(0.85, 0.15), 0.04);
  key *= 1.0 - 0.45 * smoothstep(0.03, 0.012, abs(fract(lon * 1.7 + 0.2) - 0.5));
  c += vec3(1.5, 1.48, 1.44) * key;
  c += vec3(1.25, 1.3, 1.4) * pane(s, vec2(-1.62, 0.35), vec2(0.05, 0.65), 0.03);
  c += vec3(1.4, 1.3, 1.2) * pane(s, vec2(1.78, 0.3), vec2(0.04, 0.6), 0.03);
  c += vec3(0.62, 0.8, 1.0) * 2.6 * pane(s, vec2(-2.55, 0.25), vec2(0.09, 0.9), 0.06);
  c += vec3(1.0, 0.78, 0.55) * 2.4 * pane(s, vec2(2.7, 0.2), vec2(0.07, 0.9), 0.05);
  c += vec3(7.0) * smoothstep(0.03, 0.0, length(s - vec2(-0.55, 0.62)));
  c += vec3(6.0) * smoothstep(0.022, 0.0, length(s - vec2(0.95, 0.48)));
  c += vec3(5.0) * smoothstep(0.02, 0.0, length(s - vec2(0.1, -0.62)));
  return c;
}
const float LAT = 2.2;   // the map runs this far up and down, past the poles, because the room can tilt
`;

  const ROOM_FS = `${HEAD}${ROOM}
uniform vec2 uSize;
out vec4 o;
void main(){ vec2 u = gl_FragCoord.xy / uSize * 2.0 - 1.0; o = vec4(room(u * vec2(PI, LAT)), 1.0); }`;

  // two: read the first pass and the map. Otherwise, for a machine that cannot draw into float textures, work
  // everything out on the spot.
  const lightFS = (two) => `${HEAD}${two ? `
uniform highp sampler2D uField, uRoom;
uniform vec2 uRes;
uniform float uTime, uPx, uUnit;
vec2 at(vec2 p){ return texelFetch(uField, clamp(ivec2(p.x, uRes.y - p.y), ivec2(0), ivec2(uRes) - 1), 0).rg; }
` : `${FIELD}
vec2 at(vec2 p){ return field(p); }
`}${ROOM}
uniform vec2 uLook;
out vec4 o;

vec3 env(vec3 r){
  vec2 s = vec2(atan(r.x, r.z) + uLook.x, asin(clamp(r.y, -1.0, 1.0)) + uLook.y + 0.10);
  s.x = mod(s.x + PI, 2.0 * PI) - PI;
  vec3 c = ${two ? 'textureLod(uRoom, s / vec2(PI, LAT) * 0.5 + 0.5, 0.0).rgb' : 'room(s)'};
  float walk = mod(s.x - uTime * 0.2 + PI, 2.0 * PI) - PI;
  return c + vec3(1.6) * smoothstep(0.06, 0.0, abs(walk)) * smoothstep(1.1, 0.7, abs(s.y - 0.45));
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float f = at(p).x;
  float fw = fwidth(f);
  vec3 bg = vec3(0.00017, 0.00017, 0.00021);
  vec3 col = bg;
  float edge = max(fw * 0.9, 0.002);
  if (f > 0.5 - edge) {
    float e = max(1.0, floor(1.5 * uPx + 0.5));
    float hx = rise(at(p + vec2(e, 0.0))) - rise(at(p - vec2(e, 0.0)));
    float hy = rise(at(p + vec2(0.0, e))) - rise(at(p - vec2(0.0, e)));
    float S = uUnit * 0.046 / (2.0 * e);
    vec3 n = normalize(vec3(-hx * S, hy * S, 1.0));
    // the surface is never quite still
    n = normalize(n + 0.03 * vec3(sin(p.y * 0.008 / uPx + uTime * 0.7), cos(p.x * 0.007 / uPx - uTime * 0.5), 0.0));
    vec3 v = vec3(0.0, 0.0, -1.0);
    // each colour leaves the metal at a slightly different angle, which puts a thin fringe on every hard edge of light
    vec3 d = vec3(n.xy, 0.0) * 0.05;
    vec3 m = vec3(env(reflect(v, normalize(n + d))).r, env(reflect(v, n)).g, env(reflect(v, normalize(n - d))).b);
    col = mix(bg, m, smoothstep(0.5 - edge, 0.5 + edge, f));
  }
  col = pow(min(col, vec3(1.0)), vec3(1.0 / 2.2));
  col += (hash(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uTime) - 0.5) / 255.0;
  o = vec4(col, 1.0);
}`;

  function boxBlur(f, W, H, r) {
    const t = new Float32Array(W * H), n = 2 * r + 1;
    for (let y = 0; y < H; y++) {
      const o = y * W;
      let s = 0;
      for (let i = -r; i <= r; i++) s += f[o + Math.min(W - 1, Math.max(0, i))];
      for (let x = 0; x < W; x++) { t[o + x] = s / n; s += f[o + Math.min(W - 1, x + r + 1)] - f[o + Math.max(0, x - r)]; }
    }
    // down the columns a row at a time, which reads memory in order
    const sum = new Float64Array(W);
    for (let i = -r; i <= r; i++) { const o = Math.min(H - 1, Math.max(0, i)) * W; for (let x = 0; x < W; x++) sum[x] += t[o + x]; }
    for (let y = 0; y < H; y++) {
      const o = y * W, a = Math.min(H - 1, y + r + 1) * W, b = Math.max(0, y - r) * W;
      for (let x = 0; x < W; x++) { f[o + x] = sum[x] / n; sum[x] += t[a + x] - t[b + x]; }
    }
  }

  // A drawn word as two soft fields: blurred a little for the rounded outline and a lot for how
  // thick the metal stands inside it. `pause` lets whoever is running this rest between steps.
  async function fields(ink, k, pause) {
    const edge = new Float32Array(TW * TH), dome = new Float32Array(TW * TH);
    for (let i = 0; i < edge.length; i++) edge[i] = dome[i] = ink[i] / 255;
    for (let i = 0; i < 3; i++) {
      await pause(); boxBlur(edge, TW, TH, Math.round(17 * k));
      await pause(); boxBlur(dome, TW, TH, Math.round(34 * k));
    }
    await pause();
    const f = new Float32Array(TW * TH * 2);
    for (let i = 0; i < edge.length; i++) { f[i * 2] = edge[i]; f[i * 2 + 1] = dome[i]; }
    // the rows that hold any metal, as shares of the height
    let top = 0, foot = TH - 1;
    const bare = (y) => { for (let i = y * TW, z = i + TW; i < z; i++) if (edge[i] > 0.02) return false; return true; };
    while (top < foot && bare(top)) top++;
    while (foot > top && bare(foot)) foot--;
    return { f, span: [top / TH, (foot + 1) / TH] };
  }

  // The fields are made in a worker running this same file. If a worker cannot be had, they are
  // made here instead, resting between steps so the page keeps moving.
  const rest = () => new Promise((done) => setTimeout(done, 0));
  const waiting = new Map();
  let helper = null, asked = 0;
  function soften(ink, k) {
    if (helper === null) {
      try {
        helper = new Worker(HERE);
        helper.onmessage = (e) => { const done = waiting.get(e.data.id); waiting.delete(e.data.id); if (done) done(e.data); };
        helper.onerror = () => { helper = false; for (const done of waiting.values()) done(null); waiting.clear(); };
      } catch { helper = false; }
    }
    if (!helper) return null;
    return new Promise((done) => { const id = ++asked; waiting.set(id, done); helper.postMessage({ id, ink, k }); });
  }

  // A word is drawn once on a small canvas; the worker does the rest.
  async function wordField(text) {
    const c = document.createElement('canvas');
    c.width = TW; c.height = TH;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#000'; x.fillRect(0, 0, TW, TH);
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    const face = '"Unbounded", "Arial Black", "Segoe UI Black", sans-serif';
    x.font = `900 100px ${face}`;
    const m = x.measureText(text);
    const size = Math.min((100 * TW * 0.86) / m.width, (100 * TH * 0.62) / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
    x.font = `900 ${size}px ${face}`;
    const m2 = x.measureText(text);
    x.fillText(text, TW / 2, TH * 0.47 + (m2.actualBoundingBoxAscent - m2.actualBoundingBoxDescent) / 2);
    const px = x.getImageData(0, 0, TW, TH).data, ink = new Uint8Array(TW * TH);
    for (let i = 0; i < ink.length; i++) ink[i] = px[i * 4];
    // a longer word is set smaller, so it is softened less and stands lower, and keeps the same build
    const k = Math.max(0.5, Math.min(1, size / 350));
    const made = (await soften(ink, k)) || (await fields(ink, k, rest));
    return { f: made.f, k, span: made.span };
  }

  function scrollerOf(el) {
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      const flow = getComputedStyle(p).overflowY;
      if ((flow === 'auto' || flow === 'scroll') && p.scrollHeight > p.clientHeight + 1) return p;
    }
    return null;
  }
  // Compiling a shader takes about a quarter of a second. Asking how it went makes the page wait
  // for it, so where the browser can compile in the background the page asks only whether it is
  // done yet, and several programs are compiled side by side.
  function program(gl, vs, fs) {
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const v = make(gl.VERTEX_SHADER, vs), f = make(gl.FRAGMENT_SHADER, fs), p = gl.createProgram();
    gl.attachShader(p, v); gl.attachShader(p, f);
    gl.linkProgram(p);
    const made = () => {
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || gl.getShaderInfoLog(f) || gl.getShaderInfoLog(v));
      return p;
    };
    const aside = gl.getExtension('KHR_parallel_shader_compile');
    return new Promise((done, fail) => {
      const look = () => {
        try { if (!aside || gl.isContextLost() || gl.getProgramParameter(p, aside.COMPLETION_STATUS_KHR)) done(made()); else setTimeout(look, 12); } catch (e) { fail(e); }
      };
      look();
    });
  }
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const smooth = (v) => { const x = clamp01(v); return x * x * (3 - 2 * x); };

  let gen = 0;

  async function boot(root) {
    const me = ++gen;
    // Visitors who ask their system for less motion get a calmer profile: the name is already standing, no drops
    // fly in or fall away, the metal keeps a slower pace and text fades in where it stands. motion=full or
    // motion=calm in the address, or data-mx-profile on the root, settles it by hand.
    const asked = new URLSearchParams(window.location.search).get('motion') || root.dataset.mxProfile || '';
    const less = window.matchMedia('(prefers-reduced-motion: reduce)');
    let calm = false, playing = true;
    const settle = () => {
      calm = asked === 'calm' || (asked !== 'full' && less.matches);
      if (calm) root.dataset.mxCalm = '1'; else delete root.dataset.mxCalm;
    };
    settle();
    less.addEventListener('change', settle);

    // Blocks of text rise into place the first time they are seen.
    root.dataset.mxAnim = '1';
    const watched = new WeakSet();
    const io = new IntersectionObserver((list) => {
      for (const it of list) if (it.isIntersecting) { it.target.dataset.mxSeen = '1'; io.unobserve(it.target); }
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.05 });
    const watch = () => {
      for (const el of root.querySelectorAll('[data-mx-in]:not([data-mx-seen])')) if (!watched.has(el)) { watched.add(el); io.observe(el); }
    };
    watch();

    // The films beside the projects are moving pictures with no controls. One plays at a time: the
    // one most in view, once at least 60% of it is on screen, while the page is in front and its
    // motion has not been paused. A film is fetched shortly before it is needed, never on arrival.
    // A visitor who is saving data gets the stills, and a click on one plays it.
    const films = [...root.querySelectorAll('video[data-mx-film]')];
    const lean = !!(navigator.connection && navigator.connection.saveData);
    const shares = new Map(), tapped = new WeakSet();
    let showing = null;
    const pick = () => {
      let best = null;
      if (playing && !document.hidden) {
        const able = films.filter((v) => (shares.get(v) || 0) >= 0.6 && (!lean || tapped.has(v)));
        // two films on a tall screen: the one nearer the middle
        const off = (v) => { const r = v.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - window.innerHeight / 2); };
        best = able.length > 1 ? able.reduce((a, b) => (off(b) < off(a) ? b : a)) : able[0] || null;
      }
      if (showing && showing !== best) showing.pause();
      showing = best;
      // a browser may refuse to start a film (an iPhone in Low Power Mode does): the still stays
      if (best && best.paused) best.play().catch(() => {});
    };
    const filmSpy = new IntersectionObserver((list) => {
      for (const it of list) shares.set(it.target, it.intersectionRatio);
      pick();
    }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
    const filmNear = new IntersectionObserver((list) => {
      for (const it of list) if (it.isIntersecting) { it.target.preload = 'auto'; filmNear.unobserve(it.target); }
    }, { rootMargin: '75% 0px' });
    const filmStarts = new Map();
    for (const v of films) {
      const figure = v.closest('.mx-film');
      // the still stays until a frame of the film has really been drawn
      const live = () => { figure.dataset.mxLive = '1'; };
      v.addEventListener('playing', () => (v.requestVideoFrameCallback ? v.requestVideoFrameCallback(live) : live()), { once: true });
      const start = () => { tapped.add(v); pick(); };
      filmStarts.set(figure, start);
      figure.addEventListener('click', start);
      filmSpy.observe(v);
      if (!lean) filmNear.observe(v);
    }
    document.addEventListener('visibilitychange', pick);

    // The index at the side of a chapter marks the project being read.
    const spy = new IntersectionObserver((list) => {
      for (const it of list) {
        if (!it.isIntersecting) continue;
        const book = it.target.closest('[data-mx-book]');
        if (!book) continue;
        for (const a of book.querySelectorAll('[data-mx-jump]')) {
          if (a.dataset.mxJump === it.target.dataset.mxId) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        }
      }
    }, { rootMargin: '-35% 0px -60% 0px' });
    for (const el of root.querySelectorAll('[data-mx-case]')) spy.observe(el);

    const canvas = root.querySelector('[data-mx-canvas]');
    const gl = canvas && canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) { root.dataset.mxMode = 'plain'; return; }
    const wordEls = [...root.querySelectorAll('[data-mx-word]')];
    const face = '900 120px "Unbounded"';
    try { await Promise.race([document.fonts.load(face), new Promise((r) => setTimeout(r, 2500))]); } catch { /* the fallback face still makes letters */ }
    if (me !== gen) return;

    const uniforms = (p) => {
      const at = {};
      for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); at[n] = gl.getUniformLocation(p, n); }
      return at;
    };
    const target = (unit, format, tw, th, filter) => {
      const tex = gl.createTexture(), fbo = gl.createFramebuffer();
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texStorage2D(gl.TEXTURE_2D, 1, format, tw, th);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { tex, fbo, tw, th, ok: gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE };
    };
    let two = !!gl.getExtension('EXT_color_buffer_float'), fieldMap = null, map = null;
    if (two) {
      map = target(2, gl.RGBA16F, 2048, 1024, gl.LINEAR);
      two = map.ok;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    // A graphics card that turns the shaders down, or drops the page's context while they are
    // being made, leaves no metal to draw the name with: the page then shows it as plain text.
    let made;
    try {
      made = await Promise.all([two ? program(gl, VS, ROOM_FS) : null, program(gl, VS, lightFS(two)), two ? program(gl, VS, FIELD_FS) : null]);
    } catch { root.dataset.mxMode = 'plain'; return; }
    if (me !== gen) return;
    const [paint, light, apart] = made;
    if (two) {
      // the room is painted once into its map
      gl.bindFramebuffer(gl.FRAMEBUFFER, map.fbo);
      gl.useProgram(paint); gl.viewport(0, 0, map.tw, map.th);
      gl.uniform2f(gl.getUniformLocation(paint, 'uSize'), map.tw, map.th);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.deleteProgram(paint);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    const lightAt = uniforms(light);
    const field = two ? apart : light, fieldAt = two ? uniforms(field) : lightAt;
    gl.useProgram(light);
    if (two) { gl.uniform1i(lightAt.uField, 1); gl.uniform1i(lightAt.uRoom, 2); }
    gl.useProgram(field);
    gl.uniform1i(fieldAt.uWords, 0);
    gl.enable(gl.SCISSOR_TEST);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
    gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RG16F, TW, TH, Math.max(1, wordEls.length), 0, gl.RG, gl.FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    // The first word is needed at once; the others are made in the gaps so the page opens quickly.
    const ready = wordEls.map(() => false), build = wordEls.map(() => 1), spans = wordEls.map(() => [0, 1]);
    let faceIn = document.fonts.check(face);
    let round = 0;
    // A word's field is six megabytes of numbers. Sent to the graphics card in one go it holds a
    // phone up for a tenth of a second, so a word that is not on show yet goes in strips with a
    // rest between them. A word being cast again, because its typeface arrived, is on show and
    // goes in one piece so that it is never seen half changed.
    const STRIP = 128;
    const cast = async (i, mine) => {
      const { f, k, span } = await wordField(wordEls[i].dataset.mxWord || '');
      for (let y = 0; y < TH; y += ready[i] ? TH : STRIP) {
        if (y) await rest();
        if (me !== gen || mine !== round) return;
        gl.activeTexture(gl.TEXTURE0);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, y, i, TW, ready[i] ? TH : Math.min(STRIP, TH - y), 1, gl.RG, gl.FLOAT, f, y * TW * 2);
      }
      ready[i] = true; build[i] = k; spans[i] = span;
    };
    const castFrom = async (i, mine) => { for (; i < wordEls.length && me === gen && mine === round; i++) await cast(i, mine); };
    if (wordEls.length) await cast(0, round);
    if (me !== gen) return;
    setTimeout(() => castFrom(1, round), 350);
    const onFonts = () => { if (!faceIn && document.fonts.check(face)) { faceIn = true; castFrom(0, ++round); } };
    if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', onFonts);

    let w = 0, vh = 0, px = 1, quality = 1;
    const desk = window.matchMedia('(pointer: fine)').matches;
    function size() {
      const frame = scrollerOf(root), view = frame ? frame.clientHeight : window.innerHeight;
      const nw = Math.round(root.clientWidth) || window.innerWidth;
      // on a phone the address bar comes and goes as the page moves, and the layout should not follow it
      if (nw !== w || !vh || (desk && view !== vh) || Math.abs(view - vh) > 120) {
        w = nw; vh = view;
        root.style.setProperty('--w', `${w}px`); root.style.setProperty('--vh', `${vh}px`);
      }
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
      const cw = Math.max(1, Math.round(canvas.clientWidth * ratio)), ch = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      px = canvas.width / (canvas.clientWidth || 1);
    }
    // an element's box in the canvas's own CSS pixels
    const rel = (el) => {
      const c = canvas.getBoundingClientRect(), r = el.getBoundingClientRect(), k = canvas.clientWidth / (c.width || 1);
      return { x: (r.left - c.left) * k, y: (r.top - c.top) * k, w: r.width * k, h: r.height * k };
    };

    const ptr = { x: 0, y: 0, seen: -1e9, quiet: false, bx: 0, by: 0, vx: 0, vy: 0, r: 0, pulse: 0, lx: 0, ly: 0, placed: false };
    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      const c = canvas.getBoundingClientRect(), k = canvas.clientWidth / (c.width || 1);
      ptr.x = (e.clientX - c.left) * k; ptr.y = (e.clientY - c.top) * k; ptr.seen = performance.now();
      // over words that are being read the drop pulls in to a bead, so it never sits behind a sentence
      const el = e.target instanceof Element ? e.target : null;
      ptr.quiet = !!(el && el.closest('p, a, button, h3, h4, li, dl, code'));
    };
    const onDown = (e) => { if (e.pointerType !== 'touch' && !calm) ptr.pulse = 1; };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    const onClick = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el || !root.contains(el)) return;
      const motion = el.closest('[data-mx-motion]');
      if (motion) {
        playing = !playing;
        motion.setAttribute('aria-pressed', String(!playing));
        motion.textContent = playing ? 'Pause motion' : 'Play motion';
        pick();
        return;
      }
      const link = el.closest('a[href^="#"]');
      if (!link) return;
      const to = root.querySelector(`[data-mx-id="${link.getAttribute('href').slice(1)}"]`);
      if (!to) return;
      e.preventDefault();
      const frame = scrollerOf(root);
      // a project stops clear of the bar; a chapter starts at the very top
      const clear = parseFloat(getComputedStyle(to).scrollMarginTop) || 0;
      const top = to.getBoundingClientRect().top + (frame ? frame.scrollTop - frame.getBoundingClientRect().top : window.scrollY) - clear;
      (frame || window).scrollTo({ top: Math.max(0, top), behavior: calm ? 'auto' : 'smooth' });
    };
    document.addEventListener('click', onClick);

    const stop = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('click', onClick);
      less.removeEventListener('change', settle);
      if (document.fonts.removeEventListener) document.fonts.removeEventListener('loadingdone', onFonts);
      document.removeEventListener('visibilitychange', pick);
      for (const [figure, start] of filmStarts) figure.removeEventListener('click', start);
      io.disconnect(); spy.disconnect(); filmSpy.disconnect(); filmNear.disconnect();
    };

    const sats = Array.from({ length: 5 }, () => ({ x: 0, y: 0, r: 0, set: false }));
    const drops = new Float32Array(DROPS * 3), boxes = new Float32Array(8), state = new Float32Array(8);
    // where the loose drops join a word as it gathers, and where they let go of it as it leaves
    const IN = [[0.14, 0.38], [0.33, 0.6], [0.52, 0.34], [0.69, 0.58], [0.86, 0.4], [0.42, 0.5]], OUT = [0.2, 0.41, 0.63, 0.82];
    let t = 0, last = performance.now(), frames = 0, ema = 0.016, slow = 0, frozen = false, held = -1, shown = 0;
    const born = last;

    function step(now, auto) {
      if (me !== gen) return;
      if (!root.isConnected || !canvas.isConnected) { stop(); start(); return; }
      if (auto) { requestAnimationFrame(tick); if (frozen || document.hidden) { last = now; return; } }
      // frames can come far apart when the page is not in front: time keeps its pace, the springs keep short steps
      const real = Math.max(0, (now - last) / 1000), dt = Math.min(0.05, real);
      last = now;
      if (playing) t += Math.min(real, 0.5) * (calm ? 0.6 : 1);
      frames++;
      if (frames % 60 === 0) { watch(); if (wordEls.some((el) => !el.isConnected)) { stop(); start(); return; } }
      // a machine that cannot keep up gets a smaller picture, never a slower one
      if (auto && now - born > 3000 && real > 0.004 && real < 0.1) {
        ema += (real - ema) * 0.08;
        if (frames % 40 === 0) {
          slow = ema > 0.027 ? slow + 1 : 0;
          if (slow >= 2 && quality > 0.6) { quality = Math.max(0.6, quality * 0.85); slow = 0; }
        }
      }
      size();

      const intro = held >= 0 ? held : frozen || calm ? 1 : 1 - (1 - clamp01((now - born - 250) / 2600)) ** 3;
      const seen = [];
      for (let i = 0; i < wordEls.length; i++) {
        if (!ready[i]) continue;
        const r = rel(wordEls[i]);
        if (r.w < 8 || r.y + r.h * 1.35 < 0 || r.y > vh * 1.06) continue;
        const c = (r.y + r.h * 0.5) / vh;
        let g = smooth((1.18 - c) / 0.42);
        const x = smooth((0.2 - c) / 0.5);
        if (i === 0) g = Math.min(g, intro);
        seen.push({ i, r, c, g, x, p: g * (1 - x) });
      }
      seen.sort((a, b) => b.p - a.p);
      boxes.fill(0); state.fill(0);
      seen.slice(0, 2).forEach((s, k) => {
        boxes.set([s.r.x * px, s.r.y * px, s.r.w * px, s.r.h * px], k * 4);
        state.set([s.i, 1.08 - 0.8 * s.g + 0.7 * s.x, 0.62 * s.x ** 1.4, build[s.i]], k * 4);
      });
      const lead = seen[0] || null, focus = lead && lead.p > 0.02 ? lead : null;

      // every drop is sized against the page, so on a phone they stay smaller than the letters
      const s = Math.max(0.27, Math.min(1.3, w / 1440)), live = now - ptr.seen < 4000;
      let n = 0;
      drops.fill(0);
      // a drop that has shrunk to a speck is let go, so no dust is left hanging on the page
      const put = (x, y, r) => { if (n < DROPS && r > 4.5) { drops[n * 3] = x * px; drops[n * 3 + 1] = y * px; drops[n * 3 + 2] = r * px; n++; } };

      // the drop under the pointer; with no pointer about it keeps company with the word
      let tx = ptr.bx, ty = ptr.by, tr = 0;
      if (live) { tx = ptr.x; ty = ptr.y; tr = ptr.quiet ? 9 : 46 * s + 16; }
      else if (focus) {
        tx = focus.r.x + focus.r.w * (0.5 + 0.34 * Math.sin(t * 0.43)); ty = focus.r.y + focus.r.h * (0.47 + 0.4 * Math.sin(t * 0.71 + 1));
        tr = (50 * s + 3) * focus.p * build[focus.i];
      }
      if (!ptr.placed) { ptr.bx = tx; ptr.by = ty; ptr.placed = true; }
      // the calmer profile follows without the bounce
      const drag = calm ? 17 : 11;
      ptr.vx += ((tx - ptr.bx) * 70 - ptr.vx * drag) * dt; ptr.vy += ((ty - ptr.by) * 70 - ptr.vy * drag) * dt;
      ptr.bx += ptr.vx * dt; ptr.by += ptr.vy * dt;
      ptr.r += (tr - ptr.r) * (1 - Math.exp(-dt / 0.22));
      ptr.pulse *= Math.exp(-dt / 0.25);
      put(ptr.bx, ptr.by, ptr.r * (1 + 0.45 * ptr.pulse));

      // five loose drops: round the word while there is one, otherwise trailing the pointer through open space
      // (the calmer profile keeps them to the word)
      sats.forEach((d, k) => {
        let sx = d.x, sy = d.y, sr = 0;
        if (focus && focus.p > 0.05) {
          const r = focus.r, a = k * 1.7;
          sx = r.x + r.w * 0.5 + Math.sin(t * (0.19 + 0.03 * k) + a) * r.w * (0.2 + 0.05 * k);
          sy = r.y + r.h * 0.47 + Math.sin(t * (0.27 + 0.021 * k) + a * 2.3) * r.h * (0.3 + 0.035 * k);
          // beside a longer word, set smaller, the drops are smaller too, so they never swallow a letter
          sr = ((22 + 9 * (k % 3)) * s + 2) * Math.min(1, focus.p * 1.6) * build[focus.i];
        } else if (live && !ptr.quiet && !calm) {
          const a = t * (0.9 + 0.23 * k) * (k % 2 ? 1 : -1) + k * 1.3, rad = 60 + 17 * k;
          sx = ptr.bx + Math.cos(a) * rad; sy = ptr.by + Math.sin(a) * rad * 0.8; sr = 6 + 2.5 * (k % 3);
        }
        // in the calmer profile a drop is never seen crossing the page: it comes up where it belongs
        if (!d.set || (calm && d.r < 1)) { d.x = sx; d.y = sy; d.set = true; }
        const e = 1 - Math.exp(-dt / (0.22 + 0.07 * k));
        d.x += (sx - d.x) * e; d.y += (sy - d.y) * e; d.r += (sr - d.r) * (1 - Math.exp(-dt / 0.26));
        put(d.x, d.y, d.r);
      });

      if (lead && !calm) {
        const r = lead.r, far = Math.max(w, vh) * 0.75, b = build[lead.i];
        // gathering: drops come in from all round and are taken up by the letters
        IN.forEach(([u, v], k) => {
          const g = clamp01((lead.g - 0.04 * k) / 0.7);
          if (g <= 0 || g >= 1) return;
          // the name is joined from every side; a chapter word, coming up the page, only from below, clear of what is being read above it
          const a = lead.i === 0 ? k * 2.4 + 0.7 : 0.35 + ((k * 0.61 + lead.i * 0.37) % 1) * 2.44, out = (1 - g) ** 3 * far;
          put(r.x + r.w * u + Math.cos(a) * out, r.y + r.h * v + Math.sin(a) * out, ((24 + 7 * (k % 3)) * s + 2) * b * Math.sin(Math.PI * Math.min(1, g * 1.05)) ** 0.5);
        });
        // leaving: drops let go of the letters and fall
        OUT.forEach((u, k) => {
          const x = clamp01((lead.x - 0.08 * k) / 0.75);
          if (x <= 0 || x >= 1) return;
          put(r.x + r.w * u + Math.sin(k * 3.1 + lead.i) * 12, r.y + r.h * 0.74 + x * x * vh * 0.55, ((18 + 6 * (k % 2)) * s + 2) * b * Math.sin(Math.PI * x) ** 0.6);
        });
      }

      // the room turns a little with the pointer and with the page, so the lights never sit still on the metal
      const ease = 1 - Math.exp(-dt / 0.35);
      const turn = calm ? 0.5 : 1;
      ptr.lx += ((live ? (ptr.x / w - 0.5) * 0.9 * turn : 0) - ptr.lx) * ease;
      ptr.ly += ((live ? (ptr.y / vh - 0.5) * 0.4 * turn : 0) - ptr.ly) * ease;
      const drift = lead ? (lead.c - 0.42) * 0.55 : 0;

      // only the part of the canvas that can hold metal is drawn; the rest is the page's own black
      const W = canvas.width, H = canvas.height;
      let x0 = W, y0 = H, x1 = 0, y1 = 0;
      const cover = (l, u, r, d) => { x0 = Math.min(x0, l); y0 = Math.min(y0, u); x1 = Math.max(x1, r); y1 = Math.max(y1, d); };
      // a word that is running off reaches below its box
      for (let k = 0; k < 8; k += 4) if (boxes[k + 2]) {
        const [top, foot] = spans[state[k]];
        cover(boxes[k] - boxes[k + 2] * 0.01, boxes[k + 1] + boxes[k + 3] * (top - 0.02), boxes[k] + boxes[k + 2] * 1.01, boxes[k + 1] + boxes[k + 3] * (foot + 0.02 + state[k + 2]));
      }
      for (let k = 0; k < n; k++) { const r = drops[k * 3 + 2] * 2.6; cover(drops[k * 3] - r, drops[k * 3 + 1] - r, drops[k * 3] + r, drops[k * 3 + 1] + r); }
      x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1));

      gl.viewport(0, 0, W, H);
      gl.scissor(0, 0, W, H);
      gl.clearColor(5 / 255, 5 / 255, 6 / 255, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (x1 > x0 && y1 > y0) {
        gl.useProgram(field);
        gl.uniform2f(fieldAt.uRes, W, H);
        gl.uniform1f(fieldAt.uTime, t);
        gl.uniform1f(fieldAt.uUnit, w * px);
        gl.uniform1f(fieldAt.uTop, 84 * px);
        gl.uniform4fv(fieldAt.uBox, boxes);
        gl.uniform4fv(fieldAt.uWord, state);
        gl.uniform3fv(fieldAt.uDrop, drops);
        gl.uniform1i(fieldAt.uDrops, n);
        if (two) {
          if (!fieldMap || fieldMap.tw !== W || fieldMap.th !== H) {
            if (fieldMap) { gl.deleteFramebuffer(fieldMap.fbo); gl.deleteTexture(fieldMap.tex); }
            fieldMap = target(1, gl.RG32F, W, H, gl.NEAREST);
          }
          gl.bindFramebuffer(gl.FRAMEBUFFER, fieldMap.fbo);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.scissor(x0, H - y1, x1 - x0, y1 - y0);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.useProgram(light);
          gl.uniform2f(lightAt.uRes, W, H);
          gl.uniform1f(lightAt.uTime, t);
          gl.uniform1f(lightAt.uUnit, w * px);
        }
        gl.uniform1f(lightAt.uPx, px);
        gl.uniform2f(lightAt.uLook, ptr.lx + 0.22 * Math.sin(t * 0.21), ptr.ly + 0.06 * Math.sin(t * 0.17) + drift);
        gl.scissor(x0, H - y1, x1 - x0, y1 - y0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      shown = n;
    }
    const tick = (now) => step(now, true);
    requestAnimationFrame(tick);
    // one exact moment on demand, so a frame can be checked without waiting on the clock
    window.__mx = {
      at(sec, gathered = 1) {
        frozen = true; t = sec; held = gathered;
        delete root.dataset.mxAnim;
        const now = performance.now();
        last = now;
        for (let i = 0; i < 40; i++) step(now + i * 16, false);
        return { w, vh, px, quality, words: ready.filter(Boolean).length, calm, drops: shown };
      },
    };
  }

  function start() {
    const root = document.querySelector('[data-mx-root]');
    if (root) boot(root); else requestAnimationFrame(start);
  }
  start();
})();
