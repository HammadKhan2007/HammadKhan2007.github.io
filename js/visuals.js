/**
 * Procedural Canvas Visualizations
 * - Hero live inference telemetry wave
 * - Holographic neural avatar (fallback if no photoUrl provided)
 * - Unique AI art headers for every project card & modal
 * - Interactive Orbital Tech Constellation graph
 */
window.CyberVisuals = (() => {
  // 1. Hero Live Waveform Telemetry
  function initHeroWave() {
    const c = document.getElementById("hero-wave-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const W = c.width, H = c.height;
    let t = 0;

    function draw() {
      t += 0.055;
      ctx.clearRect(0, 0, W, H);

      // Subtle baseline
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.beginPath();
      ctx.moveTo(0, H / 2);
      ctx.lineTo(W, H / 2);
      ctx.stroke();

      // Secondary violet wave
      ctx.strokeStyle = "rgba(123,97,255,0.65)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 3) {
        const y = H / 2 + Math.sin(x * 0.05 - t * 1.1) * 14 + Math.cos(x * 0.11 + t) * 5;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Primary cyan wave with glow
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, "#00f0ff");
      grad.addColorStop(0.6, "#7b61ff");
      grad.addColorStop(1, "#00ff9d");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 3) {
        const y = H / 2 + Math.sin(x * 0.065 + t * 1.5) * 18 * Math.sin((x / W) * Math.PI) + Math.sin(x * 0.18 - t) * 4;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      requestAnimationFrame(draw);
    }
    draw();

    // Gently fluctuate GPU percentage readout
    const gpuEl = document.getElementById("hud-gpu-pct");
    if (gpuEl) {
      setInterval(() => {
        gpuEl.textContent = `${76 + Math.floor(Math.random() * 19)}%`;
      }, 1900);
    }
  }

  // 2. Holographic Neural Avatar (when no photoUrl is set)
  function initAvatar() {
    const frame = document.getElementById("holo-avatar-frame");
    const photoUrl = window.PORTFOLIO_CONFIG?.profile?.photoUrl;
    if (photoUrl && frame) {
      const c = document.getElementById("avatar-canvas");
      if (c) c.remove();
      const img = document.createElement("img");
      img.src = photoUrl;
      img.alt = window.PORTFOLIO_CONFIG?.profile?.name || "Profile photo";
      frame.prepend(img);
      return;
    }

    const c = document.getElementById("avatar-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    const W = c.width, H = c.height, cx = W / 2, cy = H / 2;
    let t = 0;

    function draw() {
      t += 0.018;
      ctx.clearRect(0, 0, W, H);

      // Ambient radial glow
      const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, 145);
      bg.addColorStop(0, "rgba(0,240,255,0.22)");
      bg.addColorStop(0.55, "rgba(123,97,255,0.12)");
      bg.addColorStop(1, "rgba(5,7,14,0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Rotating dashed rings
      [112, 88, 64].forEach((r, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (idx % 2 === 0 ? 0.5 : -0.7));
        ctx.strokeStyle = idx === 0 ? "rgba(0,240,255,0.38)" : idx === 1 ? "rgba(123,97,255,0.45)" : "rgba(0,255,157,0.42)";
        ctx.lineWidth = idx === 1 ? 2 : 1.3;
        ctx.setLineDash(idx === 0 ? [8, 8] : [18, 10]);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Orbiting data nodes
      for (let i = 0; i < 10; i++) {
        const a = t * 0.9 + (i * Math.PI * 2) / 10;
        const r = 88 + Math.sin(t * 2 + i) * 18;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        ctx.strokeStyle = "rgba(0,240,255,0.16)";
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = i % 3 === 0 ? "#00ff9d" : i % 2 === 0 ? "#00f0ff" : "#7b61ff";
        ctx.beginPath();
        ctx.arc(x, y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Center neural emblem
      ctx.fillStyle = "#080c18";
      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f3f6ff";
      ctx.font = "800 32px 'Syne', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(window.PORTFOLIO_CONFIG?.profile?.initials || "MH", cx, cy + 2);

      requestAnimationFrame(draw);
    }
    draw();
  }

  // 3. Procedural Project Art Renderer (supports 6 unique AI visualizers)
  function drawProjectVisual(canvas, type = "attention", seed = 0) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    let phase = seed * 1.7;

    function render() {
      phase += 0.02;
      ctx.fillStyle = "#05070e";
      ctx.fillRect(0, 0, W, H);

      // Base grid
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      if (type === "attention") {
        // Transformer attention heatmap grid
        const cols = 12, rows = 6;
        const cw = (W - 60) / cols, ch = (H - 50) / rows;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const v = 0.5 + 0.5 * Math.sin(r * 0.9 + c * 0.7 - phase * 1.2) * Math.cos(c * 0.4 + r * 0.5);
            const alpha = 0.08 + v * 0.72;
            ctx.fillStyle = v > 0.65 ? `rgba(0,255,157,${alpha})` : v > 0.35 ? `rgba(0,240,255,${alpha})` : `rgba(123,97,255,${alpha})`;
            ctx.fillRect(30 + c * cw + 2, 25 + r * ch + 2, cw - 4, ch - 4);
          }
        }
      } else if (type === "vision") {
        // Object detection radar & bounding boxes
        const scanY = ((phase * 58) % H);
        const sg = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24);
        sg.addColorStop(0, "rgba(0,240,255,0)");
        sg.addColorStop(0.5, "rgba(0,240,255,0.28)");
        sg.addColorStop(1, "rgba(0,240,255,0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, scanY - 24, W, 48);

        const boxes = [
          { x: 0.16, y: 0.24, w: 0.22, h: 0.48, label: "OBJ_01 98%", c: "#00f0ff" },
          { x: 0.46, y: 0.18, w: 0.26, h: 0.56, label: "OBJ_02 96%", c: "#00ff9d" },
          { x: 0.76, y: 0.34, w: 0.14, h: 0.4, label: "TRACK 94%", c: "#7b61ff" }
        ];
        boxes.forEach((b, i) => {
          const jx = Math.sin(phase + i * 2) * 5;
          const x = b.x * W + jx, y = b.y * H, w = b.w * W, h = b.h * H;
          ctx.strokeStyle = b.c;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, w, h);
          ctx.fillStyle = b.c;
          ctx.font = "700 10px 'JetBrains Mono', monospace";
          ctx.fillText(b.label, x + 4, y - 6);
        });
      } else if (type === "timeseries") {
        // Forecast ribbon + confidence band
        ctx.fillStyle = "rgba(0,240,255,0.12)";
        ctx.beginPath();
        for (let x = 20; x < W - 20; x += 10) {
          const y = H * 0.52 - Math.sin(x * 0.025 + phase * 0.5) * 34 - (x / W) * 26;
          if (x === 20) ctx.moveTo(x, y - 18 - (x / W) * 16);
          else ctx.lineTo(x, y - 18 - (x / W) * 16);
        }
        for (let x = W - 20; x >= 20; x -= 10) {
          const y = H * 0.52 - Math.sin(x * 0.025 + phase * 0.5) * 34 - (x / W) * 26;
          ctx.lineTo(x, y + 18 + (x / W) * 16);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "#00f0ff";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let x = 20; x < W - 20; x += 8) {
          const y = H * 0.52 - Math.sin(x * 0.025 + phase * 0.5) * 34 - (x / W) * 26;
          if (x === 20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Split forecast marker
        const sx = W * 0.62;
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = "rgba(0,255,157,0.65)";
        ctx.beginPath(); ctx.moveTo(sx, 16); ctx.lineTo(sx, H - 16); ctx.stroke();
        ctx.setLineDash([]);
      } else if (type === "clusters") {
        // UMAP embedding scatter clusters
        const centers = [
          { x: W * 0.28, y: H * 0.48, c: "#00f0ff" },
          { x: W * 0.62, y: H * 0.36, c: "#7b61ff" },
          { x: W * 0.72, y: H * 0.68, c: "#00ff9d" }
        ];
        centers.forEach((ctr, ci) => {
          for (let i = 0; i < 20; i++) {
            const ang = i * 2.39 + phase * (0.25 + ci * 0.08);
            const r = 10 + (i % 6) * 10;
            const x = ctr.x + Math.cos(ang) * r;
            const y = ctr.y + Math.sin(ang) * r * 0.78;
            ctx.fillStyle = ctr.c;
            ctx.globalAlpha = 0.78;
            ctx.beginPath();
            ctx.arc(x, y, 2.8 + (i % 3), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        });
      } else if (type === "wave") {
        // Multi-agent harmonic signal graph
        const colors = ["#00f0ff", "#7b61ff", "#00ff9d"];
        colors.forEach((c, idx) => {
          ctx.strokeStyle = c;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let x = 0; x <= W; x += 6) {
            const y = H / 2 + Math.sin(x * (0.022 + idx * 0.008) + phase * (1.2 + idx * 0.4) + idx) * (32 + idx * 10);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
      } else {
        // MLOps streaming confusion / drift bars
        const count = 18;
        const bw = (W - 60) / count;
        for (let i = 0; i < count; i++) {
          const val = 0.25 + 0.7 * Math.abs(Math.sin(i * 0.55 + phase));
          const bh = val * (H - 56);
          const g = ctx.createLinearGradient(0, H - 24 - bh, 0, H - 24);
          g.addColorStop(0, i % 4 === 0 ? "#00ff9d" : "#00f0ff");
          g.addColorStop(1, "rgba(123,97,255,0.35)");
          ctx.fillStyle = g;
          ctx.fillRect(30 + i * bw + 3, H - 24 - bh, bw - 6, bh);
        }
      }

      if (canvas.isConnected) requestAnimationFrame(render);
    }
    render();
  }

  // 4. Interactive Orbital Tech Constellation
  function initConstellation() {
    const canvas = document.getElementById("constellation-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const hoverLabel = document.getElementById("constellation-hover");

    const tech = [
      { label: "Python", r: 22, col: "#00f0ff", orbit: 0, speed: 0, angle: 0 },
      { label: "PyTorch", r: 17, col: "#7b61ff", orbit: 84, speed: 0.005, angle: 0.2 },
      { label: "LLMs", r: 16, col: "#00ff9d", orbit: 84, speed: 0.005, angle: 2.3 },
      { label: "SQL", r: 14, col: "#00f0ff", orbit: 84, speed: 0.005, angle: 4.4 },
      { label: "RAG", r: 14, col: "#00ff9d", orbit: 134, speed: -0.0038, angle: 0.8 },
      { label: "OpenCV", r: 14, col: "#7b61ff", orbit: 134, speed: -0.0038, angle: 2.0 },
      { label: "XGBoost", r: 15, col: "#00f0ff", orbit: 134, speed: -0.0038, angle: 3.3 },
      { label: "Docker", r: 13, col: "#7b61ff", orbit: 134, speed: -0.0038, angle: 4.6 },
      { label: "FastAPI", r: 14, col: "#00ff9d", orbit: 134, speed: -0.0038, angle: 5.7 },
      { label: "CUDA", r: 12, col: "#00f0ff", orbit: 178, speed: 0.0028, angle: 0.4 },
      { label: "ONNX", r: 12, col: "#7b61ff", orbit: 178, speed: 0.0028, angle: 1.9 },
      { label: "SHAP", r: 12, col: "#00ff9d", orbit: 178, speed: 0.0028, angle: 3.6 },
      { label: "Polars", r: 12, col: "#00f0ff", orbit: 178, speed: 0.0028, angle: 5.1 }
    ];

    let mx = -999, my = -999;
    let hovered = null;

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mx = ((e.clientX - rect.left) / rect.width) * W;
      my = ((e.clientY - rect.top) / rect.height) * H;
    });
    canvas.addEventListener("pointerleave", () => {
      mx = -999; my = -999; hovered = null;
      if (hoverLabel) hoverLabel.textContent = "HOVER A NODE";
    });

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;

      // Orbit rings
      [84, 134, 178].forEach((r) => {
        ctx.strokeStyle = "rgba(255,255,255,0.065)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      hovered = null;
      tech.forEach((n) => {
        n.angle += n.speed;
        n.x = cx + Math.cos(n.angle) * n.orbit;
        n.y = cy + Math.sin(n.angle) * n.orbit;
        if (Math.hypot(mx - n.x, my - n.y) < n.r + 12) {
          hovered = n;
        }
      });

      if (hoverLabel) {
        hoverLabel.textContent = hovered ? `NODE :: ${hovered.label.toUpperCase()}` : "HOVER A NODE";
      }

      // Edges
      for (let i = 0; i < tech.length; i++) {
        for (let j = i + 1; j < tech.length; j++) {
          const d = Math.hypot(tech[i].x - tech[j].x, tech[i].y - tech[j].y);
          const connected = d < 145 || (hovered && (hovered === tech[i] || hovered === tech[j]) && d < 240);
          if (connected) {
            const strong = hovered && (hovered === tech[i] || hovered === tech[j]);
            ctx.strokeStyle = strong ? "rgba(0,240,255,0.48)" : "rgba(123,97,255,0.14)";
            ctx.lineWidth = strong ? 1.8 : 0.9;
            ctx.beginPath();
            ctx.moveTo(tech[i].x, tech[i].y);
            ctx.lineTo(tech[j].x, tech[j].y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      tech.forEach((n) => {
        const isH = hovered === n;
        const rad = isH ? n.r + 6 : n.r;

        if (isH || n.orbit === 0) {
          const g = ctx.createRadialGradient(n.x, n.y, 4, n.x, n.y, rad + 18);
          g.addColorStop(0, "rgba(0,240,255,0.42)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(n.x, n.y, rad + 18, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = "#080c18";
        ctx.strokeStyle = n.col;
        ctx.lineWidth = isH ? 3 : 1.8;
        ctx.beginPath();
        ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#f3f6ff";
        ctx.font = `${n.orbit === 0 ? 700 : 600} ${n.orbit === 0 ? 11 : 9.5}px 'JetBrains Mono', monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.label, n.x, n.y);
      });

      requestAnimationFrame(draw);
    }
    draw();
  }

  return { initHeroWave, initAvatar, drawProjectVisual, initConstellation };
})();
