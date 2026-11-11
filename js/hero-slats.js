/* Hero background: diagonal fluted-glass slats refracting a slow, flowing liquid.
   A single full-screen WebGL fragment shader (no libraries). It
   - picks a dark palette on desktop and a soft light palette on phone/tablet to match the page colour,
   - reacts to the pointer: a light follows the cursor, the slats under it brighten and refract harder,
   - fades out as the hero scrolls away and stops rendering when off screen or the tab is hidden,
   - draws one still frame for reduced-motion users, and leaves the plain page colour if WebGL is missing. */
(function () {
  'use strict';
  var canvas = document.querySelector('.hero-slats');
  var track = document.querySelector('.sticky-track.home-hero');
  if (!canvas || !track) return;

  var el = canvas;                       /* the element whose opacity follows the hero scroll */
  var gl = null;
  try { gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); } catch (e) { gl = null; }
  if (!gl) { useFallback(); return; }

  /* No WebGL (older/locked-down browsers, no GPU): swap in a CSS-only version of the same look. */
  function useFallback() {
    var div = document.createElement('div');
    div.className = 'hero-slats hero-slats--css is-on';
    div.setAttribute('aria-hidden', 'true');
    var lit = document.createElement('i');     /* bright slat edges + glow, revealed around the pointer */
    lit.className = 'hero-slats__lit';
    div.appendChild(lit);
    canvas.replaceWith(div);
    el = div;
    fadeWithScroll(function () {});
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cx = 50, cy = 50, gx2 = 50, gy2 = 50, hv = 0, hvt = 0, raf = 0;
    function step() {
      cx += (gx2 - cx) * 0.16; cy += (gy2 - cy) * 0.16; hv += (hvt - hv) * 0.1;
      div.style.setProperty('--px', cx.toFixed(2) + '%'); div.style.setProperty('--py', cy.toFixed(2) + '%'); div.style.setProperty('--hov', hv.toFixed(3));
      raf = (Math.abs(gx2 - cx) + Math.abs(gy2 - cy) + Math.abs(hvt - hv) > 0.05) ? requestAnimationFrame(step) : 0;
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      gx2 = e.clientX / window.innerWidth * 100; gy2 = e.clientY / window.innerHeight * 100; hvt = 1;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { hvt = 0; if (!raf) raf = requestAnimationFrame(step); });
  }

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uDark; uniform float uIntro; uniform vec2 uPtr; uniform float uHot;',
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
    '  float W = uRes.x / uRes.y < .8 ? .13 : .17;',           /* slat width, narrower on portrait screens */
    '  float id = floor(s.x / W), t = fract(s.x / W);',
    '  float lens = t - .5;',
    '  float jit = hash(vec2(id, 7.));',
    /* hover: the slats near the pointer light up and refract harder; a soft light follows the cursor */
    '  vec2 ps = R * uPtr;',
    '  float dx = (s.x - ps.x) / W, dy = s.y - ps.y;',
    '  float hot = uHot * exp(-dx * dx * .22) * exp(-dy * dy * 3.);',
    '  float spot = uHot * exp(-dot(uv - uPtr, uv - uPtr) * 7.);',
    /* refraction: each slat samples the liquid mirrored about its own centre, like fluted glass */
    '  vec2 sp = vec2((id + .5) * W - lens * W * (2.1 + hot * 1.5), s.y);',
    '  vec2 w = (sp * R) * .78 + uMouse * .18;',                       /* sp * R == transpose(R) * sp */
    '  vec2 L = liquid(w + vec2(jit * .35, 0.), uTime);',
    '  float d = pow(clamp(L.x * 1.9 - .42, 0., 1.), 1.5);',
    '  d = clamp(d + hot * .3 + spot * .16, 0., 1.);',
    '  float edge = smoothstep(0., .07, t) * smoothstep(1., .93, t);',
    '  float rim = (smoothstep(.05, 0., t) * .55 + smoothstep(.95, 1., t) * .2) * (1. + hot * 1.7);',
    '  vec3 col;',
    '  if (uDark > .5) {',
    '    vec3 base = vec3(.075, .085, .058), olive = vec3(.26, .46, .10), lime = vec3(.84, 1., .0), amber = vec3(1., .72, .22);',
    '    vec3 c = mix(olive, lime, smoothstep(.25, .85, d));',
    '    c = mix(c, amber, smoothstep(.55, .95, L.y) * smoothstep(.45, .9, d) * .55);',
    '    col = mix(base, c, clamp(d * 1.25, 0., 1.) * edge * (.85 + .4 * jit));',
    '    col += rim * vec3(.75, 1., .55) * .30 * (.25 + d);',   /* bright glass rim, stronger where liquid is behind it */
    '    col *= .55 + .45 * smoothstep(.0, .85, length(uv));',  /* keep the middle calm for the name */
    '    col += spot * vec3(.55, .75, .08) * .16;',
    '  } else {',
    '    vec3 paper = vec3(.957, .957, .929), lime = vec3(.84, 1., .2), olive = vec3(.55, .68, .25);',
    '    vec3 c = mix(olive, lime, smoothstep(.2, .8, d));',
    '    col = mix(paper, c, clamp(d * 1.2, 0., 1.) * edge * .85);',
    '    col -= (1. - edge) * .09;',
    '    col += rim * .08;',
    '    col -= hot * .03;',
    '  }',
    '  col += (hash(gl_FragCoord.xy + uTime) - .5) * .018;',    /* grain */
    '  vec3 start = uDark > .5 ? vec3(.157, .173, .125) : vec3(.957, .957, .929);',
    '  gl_FragColor = vec4(mix(start, col, uIntro), 1.);',
    '}'
  ].join('\n');

  function shader(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('[hero-slats]', gl.getShaderInfoLog(s)); return null; }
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
  ['uRes', 'uTime', 'uMouse', 'uDark', 'uIntro', 'uPtr', 'uHot'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desk = window.matchMedia('(min-width: 992px)');
  var mx = 0, my = 0, tx = 0, ty = 0;
  var px = 0, py = 0, gx = 0, gy = 0, hot = 0, hotTarget = 0;   /* smoothed pointer (shader units) and hover strength */
  var t0 = performance.now(), introStart = t0, fade = 1, visible = true, running = false;

  function size() {
    var scale = Math.min(window.devicePixelRatio || 1, desk.matches ? 1.25 : 1) * (desk.matches ? 0.85 : 0.7);
    var w = Math.max(2, Math.round(canvas.clientWidth * scale)), h = Math.max(2, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }
  function draw(now) {
    size();
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    px += (gx - px) * 0.14; py += (gy - py) * 0.14; hot += (hotTarget - hot) * 0.07;
    var intro = reduce ? 1 : Math.min(1, (now - introStart) / 1800);
    intro = intro * intro * (3 - 2 * intro);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uTime, reduce ? 6 : (now - t0) / 1000);
    gl.uniform2f(U.uMouse, mx, my);
    gl.uniform2f(U.uPtr, px, py);
    gl.uniform1f(U.uHot, reduce ? 0 : hot);
    gl.uniform1f(U.uDark, desk.matches ? 1 : 0);
    gl.uniform1f(U.uIntro, intro);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) {
    if (!visible || document.hidden || reduce) { running = false; return; }
    draw(now); requestAnimationFrame(loop);
  }
  function kick() { if (!running && visible && !document.hidden) { running = true; requestAnimationFrame(loop); } }

  /* fade out with hero progress; stop drawing when the hero has scrolled away */
  function fadeWithScroll(onVisible) {
    function update() {
      var r = track.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      fade = 1 - Math.min(1, Math.max(0, (p - 0.08) / 0.34));
      el.style.opacity = fade.toFixed(3);
      var was = visible; visible = fade > 0.01 && r.bottom > 0;
      if (visible && !was) onVisible();
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
    return update;
  }
  var onScroll = fadeWithScroll(kick);
  window.addEventListener('resize', function () { size(); onScroll(); if (reduce) draw(performance.now()); });
  document.addEventListener('visibilitychange', kick);
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX / window.innerWidth - 0.5; ty = 0.5 - e.clientY / window.innerHeight;
    gx = tx * (canvas.width / canvas.height); gy = ty; hotTarget = 1;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { hotTarget = 0; });
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); visible = false; });

  onScroll();
  size();
  canvas.classList.add('is-on');
  if (reduce) draw(performance.now()); else kick();
})();
