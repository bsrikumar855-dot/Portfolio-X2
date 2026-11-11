/* Page background: diagonal fluted-glass slats refracting a slow, flowing liquid.

   One fixed, full-screen WebGL fragment shader (no libraries) sits behind the whole page.
   - Hero: full strength. After the hero it settles to a quiet ambient version, so the dark
     sections keep the same look instead of going flat. It fades out when the page turns light.
   - The palette follows the page colour (js/main.js publishes --bg-lum), so light and dark sections both blend.
   - Hover: a light follows the cursor and the slats near it brighten and refract harder.
   - Ambient mode renders at lower resolution and 30fps; drawing stops when invisible or the tab is hidden.
   - Reduced motion: one still frame. No WebGL: a CSS-only version of the same look. */
(function () {
  'use strict';
  var canvas = document.querySelector('.bg-slats');
  var track = document.querySelector('.sticky-track.home-hero');
  if (!canvas || !track) return;

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desk = window.matchMedia('(min-width: 992px)');
  var AMBIENT = 0.3;                    /* strength after the hero */

  var el = canvas;                      /* element whose opacity is driven by scroll */
  var gl = null;
  try { gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); } catch (e) { gl = null; }

  var smooth = function (a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  var lum = function () { var v = parseFloat(root.style.getPropertyValue('--bg-lum')); return isNaN(v) ? (desk.matches ? 0.16 : 0.95) : v; };
  /* 0 = pure dark palette, 1 = pure light palette; dark olive (~0.16) must read as fully dark */
  var lightness = function () { return smooth(0.35, 0.7, lum()); };

  /* how strongly the background shows right now: hero strength, then ambient while the page is dark */
  function amount() {
    var r = track.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    var hero = 1 - smooth(0.06, 0.55, p);
    var dark = 1 - smooth(0.35, 0.7, lum());
    return { amt: Math.min(1, hero + AMBIENT * smooth(0.06, 0.55, p) * dark), hero: hero };
  }

  /* ---------------------------------------------------------------- CSS fallback */
  function useFallback() {
    var div = document.createElement('div');
    div.className = 'bg-slats bg-slats--css';
    div.setAttribute('aria-hidden', 'true');
    var lit = document.createElement('i');          /* bright slat edges + glow around the pointer */
    lit.className = 'bg-slats__lit';
    div.appendChild(lit);
    canvas.replaceWith(div);
    el = div;
    function update() { var a = amount(); el.style.opacity = a.amt.toFixed(3); el.classList.toggle('is-light', lightness() > 0.5); }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    if (reduce) return;
    var cx = 50, cy = 50, gx = 50, gy = 50, hv = 0, hvt = 0, raf = 0;
    function step() {
      cx += (gx - cx) * 0.16; cy += (gy - cy) * 0.16; hv += (hvt - hv) * 0.1;
      div.style.setProperty('--px', cx.toFixed(2) + '%'); div.style.setProperty('--py', cy.toFixed(2) + '%'); div.style.setProperty('--hov', hv.toFixed(3));
      raf = (Math.abs(gx - cx) + Math.abs(gy - cy) + Math.abs(hvt - hv) > 0.05) ? requestAnimationFrame(step) : 0;
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      gx = e.clientX / window.innerWidth * 100; gy = e.clientY / window.innerHeight * 100; hvt = 1;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    root.addEventListener('pointerleave', function () { hvt = 0; if (!raf) raf = requestAnimationFrame(step); });
  }
  if (!gl) { useFallback(); return; }

  /* ---------------------------------------------------------------- WebGL */
  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uLum; uniform float uIntro; uniform vec2 uPtr; uniform float uHot;',
    'float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
    'float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }',
    'float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= .5; } return s; }',
    /* liquid: domain-warped noise -> (density, hue shift) */
    'vec2 liquid(vec2 p, float t){',
    '  vec2 q = vec2(fbm(p * 1.1 + vec2(0., t * .06)), fbm(p * 1.1 + vec2(5.2, 1.3) - t * .05));',
    '  vec2 r = vec2(fbm(p * 1.5 + q * 2.2 + vec2(1.7, 9.2) + t * .08), fbm(p * 1.5 + q * 2.2 + vec2(8.3, 2.8) - t * .06));',
    '  return vec2(fbm(p * 1.25 + r * 2.0), r.x); }',
    'void main(){',
    '  vec2 uv = (gl_FragCoord.xy - .5 * uRes) / uRes.y;',
    '  float ang = -.5236;',                                   /* slats lean 30 degrees */
    '  mat2 R = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));',
    '  vec2 s = R * uv;',
    '  float W = uRes.x / uRes.y < .8 ? .085 : .105;',          /* slat width, narrower on portrait screens */
    '  float id = floor(s.x / W), t = fract(s.x / W);',
    '  float lens = t - .5;',
    '  float jit = hash(vec2(id, 7.));',
    /* hover: slats near the pointer light up and refract harder; a soft light follows the cursor */
    '  vec2 ps = R * uPtr;',
    '  float dx = (s.x - ps.x) / W, dy = s.y - ps.y;',
    '  float hot = uHot * exp(-dx * dx * .22) * exp(-dy * dy * 3.);',
    '  float spot = uHot * exp(-dot(uv - uPtr, uv - uPtr) * 7.);',
    /* refraction: each slat samples the liquid mirrored about its own centre, like fluted glass */
    '  vec2 sp = vec2((id + .5) * W - lens * W * (2.1 + hot * 1.5), s.y);',
    '  vec2 w = (sp * R) * 1.35 + uMouse * .18;',               /* sp * R == transpose(R) * sp */
    '  vec2 L = liquid(w + vec2(jit * .35, 0.), uTime);',
    '  float d = smoothstep(.30, .70, L.x);',                   /* hard threshold: distinct glowing streaks, no wide haze */
    '  d *= mix(.4, 1., smoothstep(.08, .55, length(uv)));',      /* calmer behind the name */
    '  d = clamp(d + hot * .3 + spot * .16, 0., 1.);',
    '  float edge = smoothstep(.0, .045, t) * smoothstep(1., .955, t);',
    '  float rim = (smoothstep(.035, 0., t) * .7 + smoothstep(.965, 1., t) * .25) * (1. + hot * 1.7);',
    /* dark palette */
    '  vec3 base = vec3(.05, .058, .04), olive = vec3(.16, .32, .06), lime = vec3(.84, 1., .0), amber = vec3(1., .72, .22);',
    '  vec3 c = mix(olive, lime, smoothstep(.25, .85, d));',
    '  c = mix(c, amber, smoothstep(.55, .95, L.y) * smoothstep(.45, .9, d) * .55);',
    '  vec3 colD = mix(base, c, d * edge * (.9 + .3 * jit));',
    '  colD += rim * vec3(.75, 1., .55) * .30 * (.25 + d);',
    '  colD *= 1. - .4 * smoothstep(.55, 1.25, length(uv));',   /* soft dark edges */
    '  colD += spot * vec3(.55, .75, .08) * .16;',
    /* light palette */
    '  vec3 paper = vec3(.957, .957, .929), limeL = vec3(.84, 1., .2), oliveL = vec3(.55, .68, .25);',
    '  vec3 cl = mix(oliveL, limeL, smoothstep(.2, .8, d));',
    '  vec3 colL = mix(paper, cl, d * edge * .8);',
    '  colL -= (1. - edge) * .09; colL += rim * .08; colL -= hot * .03;',
    '  vec3 col = mix(colD, colL, uLum);',                      /* palette follows the page colour */
    '  col += (hash(gl_FragCoord.xy + uTime) - .5) * .01;',    /* grain */
    '  vec3 start = mix(vec3(.157, .173, .125), vec3(.957, .957, .929), uLum);',
    '  gl_FragColor = vec4(mix(start, col, uIntro), 1.);',
    '}'
  ].join('\n');

  function shader(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('[bg-slats]', gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  var vs = shader(gl.VERTEX_SHADER, VERT), fs = shader(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) { useFallback(); return; }
  var prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { useFallback(); return; }
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {};
  ['uRes', 'uTime', 'uMouse', 'uLum', 'uIntro', 'uPtr', 'uHot'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

  var mx = 0, my = 0, tx = 0, ty = 0;                 /* slow parallax from the pointer */
  var px = 0, py = 0, gx = 0, gy = 0, hot = 0, hotTarget = 0;   /* smoothed pointer (shader units) and hover strength */
  var t0 = performance.now(), introStart = t0, running = false, visible = true, ambient = false, skip = false, curLum = lightness();

  function size() {
    var scale = Math.min(window.devicePixelRatio || 1, desk.matches ? 1.5 : 1) * (desk.matches ? 1 : 0.85) * (ambient ? 0.7 : 1);
    var w = Math.max(2, Math.round(canvas.clientWidth * scale)), h = Math.max(2, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }
  function draw(now) {
    size();
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    px += (gx - px) * 0.14; py += (gy - py) * 0.14; hot += (hotTarget - hot) * 0.07;
    curLum += (lightness() - curLum) * 0.25;
    var intro = reduce ? 1 : Math.min(1, (now - introStart) / 1800);
    intro = intro * intro * (3 - 2 * intro);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uTime, reduce ? 6 : (now - t0) / 1000);
    gl.uniform2f(U.uMouse, mx, my);
    gl.uniform2f(U.uPtr, px, py);
    gl.uniform1f(U.uHot, reduce ? 0 : hot);
    gl.uniform1f(U.uLum, curLum);
    gl.uniform1f(U.uIntro, intro);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) {
    if (!visible || document.hidden || reduce) { running = false; return; }
    skip = ambient ? !skip : false;                   /* ambient mode: every other frame (~30fps) */
    if (!skip) draw(now);
    requestAnimationFrame(loop);
  }
  function kick() { if (!running && visible && !document.hidden) { running = true; requestAnimationFrame(loop); } }

  function update() {
    var a = amount();
    el.style.opacity = a.amt.toFixed(3);
    ambient = a.hero < 0.35;
    var was = visible; visible = a.amt > 0.01;
    if (visible && !was) kick();
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', function () { size(); update(); if (reduce) draw(performance.now()); });
  document.addEventListener('visibilitychange', kick);
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX / window.innerWidth - 0.5; ty = 0.5 - e.clientY / window.innerHeight;
    gx = tx * (canvas.width / canvas.height); gy = ty; hotTarget = 1;
  }, { passive: true });
  root.addEventListener('pointerleave', function () { hotTarget = 0; });
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); visible = false; });

  update();
  size();
  if (reduce) draw(performance.now()); else kick();
})();
