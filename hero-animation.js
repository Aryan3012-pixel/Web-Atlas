/**
 * ATLAS Hero Section - Architectural Building & Infrastructure Shader Engine
 * Features:
 * 1. WebGL 3D Architectural City Skyline & Infrastructure Grid Shader
 * 2. Blueprint Node & Structural Beam Particle System
 * 3. Interactive Mouse Parallax Camera Controller
 * 4. Live Rupee (₹) Portfolio Allocation Ticker Engine
 */

(function () {
  'use strict';

  // --- 1. WebGL Architectural Skyline Shader Engine ---
  function initHeroShader() {
    const canvas = document.getElementById('shader-hero-canvas');
    if (!canvas) return;

    function resizeCanvas() {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      new ResizeObserver(resizeCanvas).observe(canvas.parentElement);
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // WebGL Shader: Architectural 3D City Wireframe & Blueprint Infrastructure
    const fsSource = `
      precision highp float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;

      // Box distance function for skyscraper blocks
      float sdBox(vec3 p, vec3 b) {
        vec3 q = abs(p) - b;
        return length(max(q,0.0)) + min(max(q.x,max(q.y,q.z)),0.0);
      }

      // City scene map
      float map(vec3 p) {
        vec3 q = p;
        // Repeat building grid
        vec2 gridId = floor((q.xz + 2.5) / 5.0);
        q.xz = mod(q.xz + 2.5, 5.0) - 2.5;
        
        // Procedural building heights based on grid position
        float h = sin(gridId.x * 3.1 + gridId.y * 1.7) * 2.5 + 3.5;
        float b = sdBox(q, vec3(1.2, h, 1.2));
        
        // Ground plane
        float plane = p.y + 0.5;
        return min(b, plane);
      }

      void main() {
        vec2 st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);
        vec2 m = (u_mouse - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);

        // Camera setup
        vec3 ro = vec3(m.x * 4.0, 4.0 + m.y * 2.0, -9.0 + u_time * 0.6);
        vec3 ta = vec3(0.0, 1.5, ro.z + 10.0);
        
        vec3 ww = normalize(ta - ro);
        vec3 uu = normalize(cross(vec3(0.0, 1.0, 0.0), ww));
        vec3 vv = normalize(cross(ww, uu));
        vec3 rd = normalize(st.x * uu + st.y * vv + 1.2 * ww);

        // Raymarching
        float t = 0.0;
        float d = 0.0;
        for (int i = 0; i < 48; i++) {
          vec3 p = ro + rd * t;
          d = map(p);
          if (d < 0.01 || t > 35.0) break;
          t += d * 0.75;
        }

        vec3 cyan = vec3(0.0, 0.85, 1.0);
        vec3 darkSlate = vec3(0.04, 0.07, 0.11);
        vec3 gold = vec3(0.98, 0.75, 0.15);

        vec3 color = darkSlate;

        if (t < 35.0) {
          vec3 p = ro + rd * t;
          vec2 gridUv = fract(p.xz * 2.0);
          
          // Wireframe grid lines on building facades
          float lines = step(0.94, gridUv.x) + step(0.94, gridUv.y);
          
          // Glowing windows pattern
          float winX = step(0.4, fract(p.x * 3.0)) * step(fract(p.x * 3.0), 0.8);
          float winY = step(0.3, fract(p.y * 4.0)) * step(fract(p.y * 4.0), 0.7);
          float windows = winX * winY * step(0.2, sin(floor(p.y * 4.0) * 12.0 + floor(p.x * 3.0) * 7.0 + u_time * 0.5));

          color = mix(darkSlate * 1.5, cyan * 0.7, lines * 0.6);
          color += gold * windows * 0.85;

          // Edge blueprint glow
          float edge = smoothstep(0.0, 0.2, d);
          color += cyan * (1.0 - edge) * 0.5;

          // Fog fade
          float fog = exp(-t * 0.06);
          color = mix(darkSlate, color, fog);
        } else {
          // Sky gradient & horizon blueprint lines
          float skyLine = step(0.98, fract(st.y * 20.0 + u_time * 0.1));
          color = mix(darkSlate, cyan * 0.15, skyLine * 0.3);
        }

        // Atmosphere vignette
        float vignette = smoothstep(1.2, 0.4, length(st));
        color *= vignette;

        gl_FragColor = vec4(color, 0.85);
      }
    `;

    function compileShader(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const program = gl.createProgram();
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vsSource));
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fsSource));
    gl.linkProgram(program);
    gl.useProgram(program);

    const positionBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');

    let mousePos = { x: canvas.width / 2, y: canvas.height / 2 };
    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.x = e.clientX - rect.left;
      mousePos.y = canvas.height - (e.clientY - rect.top);
    });

    function render(t) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, t * 0.001);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      if (uMouse) gl.uniform2f(uMouse, mousePos.x, mousePos.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  // --- 2. Blueprint Structural Node Particle Field ---
  function initParticleOverlay() {
    const canvas = document.getElementById('particle-overlay-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = canvas.parentElement.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement.clientHeight || window.innerHeight;
    });

    const particles = [];
    const count = 40;
    let mouse = { x: width / 2, y: height / 2, active: false };

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
      mouse.active = false;
    });

    class BlueprintNode {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 3 + 1;
        this.isGold = Math.random() > 0.75;
        this.alpha = Math.random() * 0.6 + 0.2;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            this.x -= (dx / dist) * 1.2;
            this.y -= (dy / dist) * 1.2;
          }
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.isGold ? `rgba(251, 191, 36, ${this.alpha})` : `rgba(0, 217, 255, ${this.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.isGold ? '#fbbf24' : '#00d9ff';
        ctx.fill();
      }
    }

    for (let i = 0; i < count; i++) {
      particles.push(new BlueprintNode());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connect structural blueprint nodes with thin grid lines
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].isGold 
              ? `rgba(251, 191, 36, ${0.2 * (1 - dist / 140)})`
              : `rgba(0, 217, 255, ${0.2 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  // --- 3. Mouse 3D Parallax Tilt Effect ---
  function init3dParallax() {
    const tiltElements = document.querySelectorAll('.tilt-card');
    if (!tiltElements.length) return;

    window.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      tiltElements.forEach((el) => {
        const factor = parseFloat(el.getAttribute('data-tilt-factor') || '12');
        const rotX = -dy * factor;
        const rotY = dx * factor;
        el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(${Math.sin(Date.now() / 1500) * 6}px)`;
      });
    });
  }

  // --- 4. Live Rupee Metrics Ticker Engine ---
  function initLiveTicker() {
    const poolEl = document.getElementById('hero-live-pool');
    if (!poolEl) return;

    let baseValue = 428502900; // ₹42,85,02,900 (INR)

    setInterval(() => {
      const increment = Math.floor(Math.random() * 12500 + 2500);
      baseValue += increment;

      // Format in Indian Rupee notation (e.g. ₹42,85,15,400)
      poolEl.innerText = `₹${baseValue.toLocaleString('en-IN')}`;
      
      poolEl.classList.add('neon-glow');
      setTimeout(() => poolEl.classList.remove('neon-glow'), 400);
    }, 3500);
  }

  // Initialize all hero controllers
  document.addEventListener('DOMContentLoaded', () => {
    initHeroShader();
    initParticleOverlay();
    init3dParallax();
    initLiveTicker();
  });

})();
