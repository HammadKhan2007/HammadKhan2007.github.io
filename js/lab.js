/**
 * Interactive AI Playground / Live Lab
 * 1. Live Neural Network Forward-Pass Visualizer
 * 2. Real-Time Gradient Descent Optimizer Arena (SGD / Momentum / Adam)
 * 3. Interactive AI Terminal CLI
 */
window.initAILab = function () {
  const tabs = document.querySelectorAll(".lab-tab");
  const panels = {
    nn: document.getElementById("panel-nn"),
    gd: document.getElementById("panel-gd"),
    cli: document.getElementById("panel-cli")
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      Object.entries(panels).forEach(([k, el]) => {
        if (el) el.classList.toggle("active", k === target);
      });
      window.CyberAudio?.click();
      if (target === "cli") {
        setTimeout(() => document.getElementById("terminal-input")?.focus(), 120);
      }
    });
  });

  // =========================================================================
  // 1. NEURAL NETWORK FORWARD-PASS VISUALIZER
  // =========================================================================
  (function initNN() {
    const canvas = document.getElementById("nn-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    let hiddenWidth = 6;
    let speed = 1.4;
    let activation = "ReLU";
    let passCount = 0;

    let layers = [];
    let weights = [];
    let pulses = [];
    let nodeGlow = [];

    const archEl = document.getElementById("nn-arch-label");
    const actEl = document.getElementById("nn-act-label");
    const passEl = document.getElementById("nn-pass-count");
    const probRows = document.querySelectorAll("#nn-probs > div");

    const actFn = {
      ReLU: (x) => Math.max(0, x),
      Sigmoid: (x) => 1 / (1 + Math.exp(-x)),
      Tanh: (x) => Math.tanh(x),
      GELU: (x) => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x * x * x)))
    };

    function buildNetwork() {
      const counts = [4, hiddenWidth, hiddenWidth, 3];
      if (archEl) archEl.textContent = counts.join("-");

      layers = counts.map((n, li) => {
        const x = 95 + li * ((W - 190) / (counts.length - 1));
        const span = Math.min(H - 96, n * 52);
        const startY = H / 2 - span / 2;
        return Array.from({ length: n }, (_, ni) => ({
          x,
          y: n === 1 ? H / 2 : startY + ni * (span / (n - 1)),
          val: Math.random() * 0.6
        }));
      });

      weights = [];
      for (let l = 0; l < layers.length - 1; l++) {
        const mat = [];
        for (let i = 0; i < layers[l].length; i++) {
          mat[i] = [];
          for (let j = 0; j < layers[l + 1].length; j++) {
            mat[i][j] = (Math.random() - 0.5) * 1.9;
          }
        }
        weights.push(mat);
      }
      nodeGlow = layers.map((arr) => arr.map(() => 0));
      pulses = [];
    }

    function computeForward(inputs) {
      const fn = actFn[activation] || actFn.ReLU;
      let a = inputs.slice();
      layers[0].forEach((n, i) => (n.val = a[i]));

      for (let l = 0; l < weights.length; l++) {
        const next = [];
        for (let j = 0; j < layers[l + 1].length; j++) {
          let sum = 0;
          for (let i = 0; i < layers[l].length; i++) {
            sum += a[i] * weights[l][i][j];
          }
          const out = l === weights.length - 1 ? sum : fn(sum);
          next.push(out);
          layers[l + 1][j].val = Math.min(1, Math.max(0, Math.abs(out) / 2.2));
        }
        a = next;
      }

      // Softmax output probabilities
      const maxLogit = Math.max(...a);
      const exps = a.map((v) => Math.exp(v - maxLogit));
      const sumExp = exps.reduce((s, v) => s + v, 0);
      const probs = exps.map((v) => Math.round((v / sumExp) * 100));

      probRows.forEach((row, i) => {
        const p = probs[i] ?? 0;
        const bar = row.querySelector("b");
        const em = row.querySelector("em");
        if (bar) bar.style.width = `${p}%`;
        if (em) em.textContent = `${p}%`;
      });
    }

    function firePulse() {
      const inputs = layers[0].map(() => +(0.2 + Math.random() * 0.8).toFixed(2));
      computeForward(inputs);
      passCount++;
      if (passEl) passEl.textContent = passCount;

      layers[0].forEach((_, i) => {
        nodeGlow[0][i] = 1;
        layers[1].forEach((__, j) => {
          pulses.push({ l: 0, i, j, t: 0, color: weights[0][i][j] >= 0 ? "#00f0ff" : "#7b61ff" });
        });
      });
      window.CyberAudio?.pulse();
    }

    function drawNN() {
      ctx.clearRect(0, 0, W, H);

      // Background subtle grid
      ctx.strokeStyle = "rgba(255,255,255,0.025)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 38) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 38) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Edges
      for (let l = 0; l < layers.length - 1; l++) {
        for (let i = 0; i < layers[l].length; i++) {
          for (let j = 0; j < layers[l + 1].length; j++) {
            const w = weights[l][i][j];
            const alpha = Math.min(0.45, Math.abs(w) * 0.24 + 0.05);
            ctx.strokeStyle = w >= 0 ? `rgba(0,240,255,${alpha})` : `rgba(123,97,255,${alpha})`;
            ctx.lineWidth = Math.max(0.7, Math.abs(w) * 1.1);
            ctx.beginPath();
            ctx.moveTo(layers[l][i].x, layers[l][i].y);
            ctx.lineTo(layers[l + 1][j].x, layers[l + 1][j].y);
            ctx.stroke();
          }
        }
      }

      // Signal Pulses
      const nextPulses = [];
      for (const p of pulses) {
        p.t += 0.025 * speed;
        const from = layers[p.l][p.i];
        const to = layers[p.l + 1][p.j];
        const x = from.x + (to.x - from.x) * p.t;
        const y = from.y + (to.y - from.y) * p.t;

        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (p.t >= 1) {
          nodeGlow[p.l + 1][p.j] = 1;
          if (p.l + 1 < layers.length - 1 && Math.random() < 0.42) {
            const nj = Math.floor(Math.random() * layers[p.l + 2].length);
            nextPulses.push({
              l: p.l + 1,
              i: p.j,
              j: nj,
              t: 0,
              color: p.l + 1 === layers.length - 2 ? "#00ff9d" : "#7b61ff"
            });
          }
        } else {
          nextPulses.push(p);
        }
      }
      pulses = nextPulses;

      // Layer labels
      const names = ["INPUT", "HIDDEN 1", "HIDDEN 2", "OUTPUT"];
      const outLabels = ["LLM", "CV", "TAB"];
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      layers.forEach((arr, l) => {
        ctx.fillStyle = "rgba(152,163,189,0.7)";
        ctx.fillText(names[l], arr[0].x, H - 16);

        arr.forEach((n, i) => {
          nodeGlow[l][i] *= 0.94;
          const glow = nodeGlow[l][i];
          const r = 13 + glow * 4;

          if (glow > 0.05) {
            const grad = ctx.createRadialGradient(n.x, n.y, 2, n.x, n.y, r + 14);
            const c = l === layers.length - 1 ? "0,255,157" : "0,240,255";
            grad.addColorStop(0, `rgba(${c},${0.55 * glow})`);
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(n.x, n.y, r + 14, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = "#080c18";
          ctx.strokeStyle = l === layers.length - 1 ? "#00ff9d" : l === 0 ? "#00f0ff" : "#7b61ff";
          ctx.lineWidth = 2 + glow * 1.4;
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#f3f6ff";
          ctx.font = "600 9px 'JetBrains Mono', monospace";
          ctx.fillText(n.val.toFixed(1), n.x, n.y + 3);

          if (l === layers.length - 1) {
            ctx.fillStyle = "#00ff9d";
            ctx.font = "700 10px 'JetBrains Mono', monospace";
            ctx.textAlign = "left";
            ctx.fillText(outLabels[i], n.x + 24, n.y + 4);
            ctx.textAlign = "center";
          }
        });
      });

      requestAnimationFrame(drawNN);
    }

    // Controls
    document.getElementById("nn-depth")?.addEventListener("input", (e) => {
      hiddenWidth = Number(e.target.value);
      document.getElementById("nn-depth-val").textContent = `${hiddenWidth} neurons`;
      buildNetwork();
      firePulse();
    });
    document.getElementById("nn-speed")?.addEventListener("input", (e) => {
      speed = Number(e.target.value);
      document.getElementById("nn-speed-val").textContent = `${speed.toFixed(1)}x`;
    });
    document.querySelectorAll("#nn-activations .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#nn-activations .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activation = chip.dataset.act;
        if (actEl) actEl.textContent = activation;
        firePulse();
      });
    });
    document.getElementById("nn-pulse-btn")?.addEventListener("click", firePulse);
    document.getElementById("nn-randomize-btn")?.addEventListener("click", () => {
      buildNetwork();
      firePulse();
    });

    buildNetwork();
    firePulse();
    drawNN();

    // Gentle auto-pulse every 3.4s when visible
    setInterval(() => {
      if (panels.nn?.classList.contains("active") && pulses.length < 4) {
        firePulse();
      }
    }, 3400);
  })();

  // =========================================================================
  // 2. GRADIENT DESCENT OPTIMIZER ARENA
  // =========================================================================
  (function initGD() {
    const canvas = document.getElementById("gd-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    const minX = -3.2, maxX = 3.2;
    const minY = -2.2, maxY = 2.2;
    const target = { x: 1.0, y: -0.45 };

    // Smooth non-convex ravine loss surface
    function lossFn(x, y) {
      const dx = x - target.x;
      const dy = y - target.y;
      return 0.28 * dx * dx + 2.4 * (dy - 0.18 * dx * dx) ** 2 + 0.18 * Math.sin(x * 2.2) * Math.cos(y * 2.2) + 0.2;
    }

    function gradFn(x, y) {
      const eps = 0.001;
      return {
        gx: (lossFn(x + eps, y) - lossFn(x - eps, y)) / (2 * eps),
        gy: (lossFn(x, y + eps) - lossFn(x, y - eps)) / (2 * eps)
      };
    }

    // Pre-render heatmap contour image for ultra-smooth 60 FPS
    const bgCanvas = document.createElement("canvas");
    bgCanvas.width = W;
    bgCanvas.height = H;
    const bgCtx = bgCanvas.getContext("2d");
    const img = bgCtx.createImageData(W, H);
    for (let py = 0; py < H; py++) {
      const y = maxY - (py / H) * (maxY - minY);
      for (let px = 0; px < W; px++) {
        const x = minX + (px / W) * (maxX - minX);
        const l = Math.log1p(lossFn(x, y) * 1.4);
        const norm = Math.min(1, l / 3.2);
        const contour = Math.abs((l * 6) % 1 - 0.5) < 0.045 ? 28 : 0;

        const r = Math.min(255, Math.floor(8 + norm * 74 + contour));
        const g = Math.min(255, Math.floor(14 + (1 - norm) * 70 + contour * 1.4));
        const b = Math.min(255, Math.floor(32 + (1 - norm) * 108 + norm * 55 + contour * 1.6));

        const idx = (py * W + px) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    bgCtx.putImageData(img, 0, 0);

    const toPx = (x, y) => ({
      px: ((x - minX) / (maxX - minX)) * W,
      py: ((maxY - y) / (maxY - minY)) * H
    });
    const toWorld = (px, py) => ({
      x: minX + (px / W) * (maxX - minX),
      y: maxY - (py / H) * (maxY - minY)
    });

    let activeOpt = "Adam";
    let lr = 0.08;
    let runners = [];
    let epoch = 0;

    function makeRunner(opt, startX, startY, color) {
      return {
        opt,
        color,
        x: startX,
        y: startY,
        vx: 0,
        vy: 0,
        mx: 0,
        my: 0,
        t: 0,
        path: [{ x: startX, y: startY }]
      };
    }

    function spawn(raceAll = false, sx = -2.35, sy = 1.35) {
      epoch = 0;
      if (raceAll) {
        runners = [
          makeRunner("SGD", sx, sy, "#ff5f7e"),
          makeRunner("Momentum", sx, sy, "#7b61ff"),
          makeRunner("Adam", sx, sy, "#00f0ff")
        ];
      } else {
        const col = activeOpt === "SGD" ? "#ff5f7e" : activeOpt === "Momentum" ? "#7b61ff" : "#00f0ff";
        runners = [makeRunner(activeOpt, sx, sy, col)];
      }
    }

    function stepRunner(r) {
      if (r.path.length > 160) return;
      const { gx, gy } = gradFn(r.x, r.y);
      const clip = 4.5;
      const cx = Math.max(-clip, Math.min(clip, gx));
      const cy = Math.max(-clip, Math.min(clip, gy));

      if (r.opt === "SGD") {
        r.x -= lr * cx * 0.48;
        r.y -= lr * cy * 0.48;
      } else if (r.opt === "Momentum") {
        r.vx = 0.82 * r.vx - lr * cx * 0.36;
        r.vy = 0.82 * r.vy - lr * cy * 0.36;
        r.x += r.vx;
        r.y += r.vy;
      } else {
        r.t += 1;
        const b1 = 0.9, b2 = 0.999, eps = 1e-8;
        r.mx = b1 * r.mx + (1 - b1) * cx;
        r.my = b1 * r.my + (1 - b1) * cy;
        r.vx = b2 * r.vx + (1 - b2) * cx * cx;
        r.vy = b2 * r.vy + (1 - b2) * cy * cy;
        const mxh = r.mx / (1 - Math.pow(b1, r.t));
        const myh = r.my / (1 - Math.pow(b1, r.t));
        const vxh = r.vx / (1 - Math.pow(b2, r.t));
        const vyh = r.vy / (1 - Math.pow(b2, r.t));
        r.x -= (lr * 1.45) * (mxh / (Math.sqrt(vxh) + eps));
        r.y -= (lr * 1.45) * (myh / (Math.sqrt(vyh) + eps));
      }

      r.x = Math.max(minX, Math.min(maxX, r.x));
      r.y = Math.max(minY, Math.min(maxY, r.y));
      r.path.push({ x: r.x, y: r.y });
    }

    let frame = 0;
    function drawGD() {
      ctx.drawImage(bgCanvas, 0, 0);
      frame++;

      // Global minimum marker
      const tp = toPx(target.x, target.y);
      ctx.strokeStyle = "#00ff9d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tp.px, tp.py, 10 + Math.sin(frame * 0.08) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#00ff9d";
      ctx.beginPath();
      ctx.arc(tp.px, tp.py, 4, 0, Math.PI * 2);
      ctx.fill();

      if (panels.gd?.classList.contains("active") && frame % 3 === 0 && epoch < 150) {
        runners.forEach(stepRunner);
        epoch++;
        document.getElementById("gd-epoch").textContent = epoch;
        const lead = runners[runners.length - 1];
        if (lead) {
          document.getElementById("gd-loss").textContent = lossFn(lead.x, lead.y).toFixed(3);
        }
      }

      runners.forEach((r) => {
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        r.path.forEach((pt, i) => {
          const p = toPx(pt.x, pt.y);
          if (i === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        });
        ctx.stroke();

        const head = toPx(r.x, r.y);
        ctx.fillStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(head.px, head.py, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(drawGD);
    }

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * W;
      const py = ((e.clientY - rect.top) / rect.height) * H;
      const w = toWorld(px, py);
      spawn(runners.length > 1, w.x, w.y);
      window.CyberAudio?.click();
    });

    document.querySelectorAll("#gd-optimizers .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#gd-optimizers .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeOpt = chip.dataset.opt;
        document.getElementById("gd-opt-label").textContent = activeOpt;
        spawn(false);
        window.CyberAudio?.click();
      });
    });

    document.getElementById("gd-lr")?.addEventListener("input", (e) => {
      lr = Number(e.target.value);
      document.getElementById("gd-lr-val").textContent = lr.toFixed(2);
    });

    document.getElementById("gd-reset-btn")?.addEventListener("click", () => {
      spawn(false, -2.8 + Math.random() * 1.4, -1.6 + Math.random() * 3.2);
      window.CyberAudio?.pulse();
    });
    document.getElementById("gd-race-btn")?.addEventListener("click", () => {
      document.getElementById("gd-opt-label").textContent = "ALL 3";
      spawn(true, -2.4, 1.38);
      window.CyberAudio?.pulse();
    });

    spawn(true, -2.4, 1.38);
    drawGD();
  })();

  // =========================================================================
  // 3. INTERACTIVE AI TERMINAL CLI
  // =========================================================================
  (function initCLI() {
    const out = document.getElementById("terminal-output");
    const form = document.getElementById("terminal-form");
    const input = document.getElementById("terminal-input");
    if (!out || !form || !input) return;

    const cfg = window.PORTFOLIO_CONFIG || {};
    const history = [];
    let histIdx = -1;

    function print(html) {
      const div = document.createElement("div");
      div.innerHTML = html;
      out.appendChild(div);
      out.scrollTop = out.scrollHeight;
    }

    const banner = `<div class="term-banner">MH-AI RUNTIME v2.6  ::  NEURAL PORTFOLIO CLI</div><div class="t-dim">Type 'help' or click a command chip below to inspect Muhammad Hammad's profile.</div>`;
    print(banner);

    const commands = {
      help: () => `<span class="t-ok">Available Commands:</span>
  <span class="t-cmd">whoami</span>      — Identity & mission summary
  <span class="t-cmd">neofetch</span>    — System specs & AI stack overview
  <span class="t-cmd">skills</span>      — Core ML / LLM / Data Science capabilities
  <span class="t-cmd">projects</span>    — Featured AI systems directory
  <span class="t-cmd">github</span>      — Live repository profile link
  <span class="t-cmd">contact</span>     — Email & social channels
  <span class="t-cmd">matrix</span>      — Trigger neural token rain
  <span class="t-cmd">clear</span>       — Clear terminal buffer`,
      whoami: () => `<span class="t-ok">${cfg.profile?.name || "Muhammad Hammad"}</span> — AI Engineer & Data Scientist\n${cfg.profile?.tagline || ""}`,
      about: () => commands.whoami(),
      neofetch: () => `<span class="t-cmd">    ███╗   ███╗██╗  ██╗</span>   <span class="t-ok">hammad@ai-lab</span>
<span class="t-cmd">    ████╗ ████║██║  ██║</span>   ---------------------
<span class="t-cmd">    ██╔████╔██║███████║</span>   OS: NeuralOS x86_64
<span class="t-cmd">    ██║╚██╔╝██║██╔══██║</span>   Role: AI Engineer / Data Scientist
<span class="t-cmd">    ██║ ╚═╝ ██║██║  ██║</span>   Core: PyTorch • Transformers • XGBoost
<span class="t-cmd">    ╚═╝     ╚═╝╚═╝  ╚═╝</span>   Status: <span class="t-ok">ONLINE & READY</span>`,
      skills: () => (cfg.skillCategories || [])
        .map((cat) => `<span class="t-accent">[${cat.label}]</span>\n  ${cat.skills.map((s) => `${s.name} (${s.level}%)`).join("  •  ")}`)
        .join("\n"),
      projects: () => (cfg.projects || [])
        .map((p, i) => `  <span class="t-cmd">${String(i + 1).padStart(2, "0")}.</span> <strong>${p.title}</strong> <span class="t-dim">[${p.category}]</span>`)
        .join("\n"),
      github: () => `<span class="t-ok">→</span> https://github.com/${cfg.profile?.githubUsername || "HammadKhan2007"}`,
      contact: () => `Email: <span class="t-cmd">${cfg.profile?.email || "muhammadhammad@example.com"}</span>\nLocation: ${cfg.profile?.location || "Pakistan"}\nUse the Contact Command Center below to transmit a signal.`,
      matrix: () => {
        const chars = "01アイウエオカキクケコ∑λ∇θ";
        let rain = "";
        for (let r = 0; r < 6; r++) {
          let line = "";
          for (let c = 0; c < 46; c++) line += chars[Math.floor(Math.random() * chars.length)] + " ";
          rain += `<span class="t-ok">${line}</span>\n`;
        }
        return rain + `<span class="t-dim">Matrix burst complete. Welcome to the latent space.</span>`;
      }
    };

    function run(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      history.unshift(raw.trim());
      histIdx = -1;

      print(`<span class="t-ok">hammad@ai-lab:~$</span> ${raw.replace(/</g, "&lt;")}`);
      if (cmd === "clear") {
        out.innerHTML = "";
        print(banner);
        return;
      }
      const fn = commands[cmd];
      if (fn) {
        print(fn() + "\n");
        window.CyberAudio?.click();
      } else {
        print(`<span class="t-err">command not found:</span> ${cmd}  <span class="t-dim">(type 'help')</span>\n`);
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      run(input.value);
      input.value = "";
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && history.length) {
        histIdx = Math.min(history.length - 1, histIdx + 1);
        input.value = history[histIdx];
      } else if (e.key === "ArrowDown") {
        histIdx = Math.max(-1, histIdx - 1);
        input.value = histIdx === -1 ? "" : history[histIdx];
      }
    });

    document.querySelectorAll("#term-chips button").forEach((b) => {
      b.addEventListener("click", () => {
        run(b.dataset.cmd);
        input.focus();
      });
    });
  })();
};
