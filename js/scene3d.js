/**
 * Interactive 3D WebGL Neural Core (Three.js)
 * Features icosahedral neural core, orbiting tensor rings, synaptic particle web,
 * deep-space dust field, pointer parallax distortion, and scroll-linked camera drift.
 * Includes a seamless pure-Canvas 3D fallback if WebGL or Three.js is unavailable.
 */
(function () {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const state = {
    mx: 0,
    my: 0,
    targetMx: 0,
    targetMy: 0,
    scroll: 0
  };

  window.addEventListener("pointermove", (e) => {
    state.targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
    state.targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.scroll = window.scrollY / max;
  }, { passive: true });

  function initThree() {
    if (typeof THREE === "undefined") return false;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
    } catch (err) {
      return false;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05060b, 0.018);

    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0.3, 18);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Inner Glowing Neural Core
    const coreGeo = new THREE.IcosahedronGeometry(2.8, 1);
    const coreWire = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreWire);
    group.add(coreMesh);

    // Innermost energy sphere
    const innerGeo = new THREE.SphereGeometry(1.45, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x7b61ff,
      wireframe: true,
      transparent: true,
      opacity: 0.32
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // 2. Orbiting Tensor Rings
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.35
    });
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x7b61ff,
      transparent: true,
      opacity: 0.3
    });
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x00ff9d,
      transparent: true,
      opacity: 0.26
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.028, 12, 120), ringMat1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.022, 12, 140), ringMat2);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(6.9, 0.018, 12, 140), ringMat3);
    ring1.rotation.x = Math.PI * 0.35;
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.2;
    ring3.rotation.x = Math.PI * 0.5;
    group.add(ring1, ring2, ring3);

    // 3. Synaptic Node Cloud + Dynamic Connections
    const isMobile = window.innerWidth < 768;
    const NODE_COUNT = isMobile ? 54 : 96;
    const nodes = [];
    const nodePositions = new Float32Array(NODE_COUNT * 3);
    const nodeColors = new Float32Array(NODE_COUNT * 3);

    const palette = [
      new THREE.Color(0x00f0ff),
      new THREE.Color(0x7b61ff),
      new THREE.Color(0x00ff9d)
    ];

    for (let i = 0; i < NODE_COUNT; i++) {
      const r = 4.6 + Math.random() * 9.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta) * 0.78;
      const z = r * Math.cos(phi);

      nodes.push({
        x, y, z,
        vx: (Math.random() - 0.5) * 0.014,
        vy: (Math.random() - 0.5) * 0.014,
        vz: (Math.random() - 0.5) * 0.014,
        ox: x, oy: y, oz: z
      });

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      const c = palette[i % palette.length];
      nodeColors[i * 3] = c.r;
      nodeColors[i * 3 + 1] = c.g;
      nodeColors[i * 3 + 2] = c.b;
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    nodeGeo.setAttribute("color", new THREE.BufferAttribute(nodeColors, 3));

    const nodeMat = new THREE.PointsMaterial({
      size: 0.22,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    group.add(nodePoints);

    // Pre-allocate synaptic line segments
    const MAX_LINKS = isMobile ? 160 : 320;
    const linePositions = new Float32Array(MAX_LINKS * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    // 4. Deep Ambient Star/Data Dust
    const DUST_COUNT = isMobile ? 320 : 680;
    const dustPos = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 65;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 46;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 48 - 6;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x8be9ff,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Offset slightly right on desktop hero for dramatic asymmetric balance
    function updateGroupTargetX() {
      return window.innerWidth > 960 ? 3.8 * Math.max(0, 1 - state.scroll * 4.2) : 0;
    }

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize, { passive: true });

    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      t += 0.008;

      state.mx += (state.targetMx - state.mx) * 0.05;
      state.my += (state.targetMy - state.my) * 0.05;

      // Rotate core & rings
      coreMesh.rotation.y = t * 0.7;
      coreMesh.rotation.x = t * 0.35;
      innerMesh.rotation.y = -t * 1.1;
      innerMesh.rotation.z = t * 0.5;
      const breath = 1 + Math.sin(t * 2.2) * 0.06;
      coreMesh.scale.setScalar(breath);

      ring1.rotation.z = t * 0.55;
      ring2.rotation.z = -t * 0.42;
      ring2.rotation.x = -Math.PI * 0.2 + Math.sin(t * 0.6) * 0.12;
      ring3.rotation.y = t * 0.3;

      // Group responds to scroll & mouse
      const targetX = updateGroupTargetX() + state.mx * 0.9;
      group.position.x += (targetX - group.position.x) * 0.06;
      group.position.y = -state.my * 0.65 + Math.sin(t * 1.2) * 0.25 - state.scroll * 2.2;
      group.rotation.y = state.mx * 0.35 + state.scroll * Math.PI * 1.4;
      group.rotation.x = state.my * 0.22;

      camera.position.z = 18 - Math.sin(state.scroll * Math.PI) * 5.2;

      // Animate neural nodes
      const posAttr = nodeGeo.attributes.position.array;
      for (let i = 0; i < NODE_COUNT; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;

        // Soft tether back to home radius
        n.x += (n.ox - n.x) * 0.004;
        n.y += (n.oy - n.y) * 0.004;
        n.z += (n.oz - n.z) * 0.004;

        posAttr[i * 3] = n.x;
        posAttr[i * 3 + 1] = n.y;
        posAttr[i * 3 + 2] = n.z;
      }
      nodeGeo.attributes.position.needsUpdate = true;

      // Update synaptic links
      let ptr = 0;
      const distSqLimit = isMobile ? 22 : 19;
      outer: for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          if (dx * dx + dy * dy + dz * dz < distSqLimit) {
            linePositions[ptr++] = nodes[i].x;
            linePositions[ptr++] = nodes[i].y;
            linePositions[ptr++] = nodes[i].z;
            linePositions[ptr++] = nodes[j].x;
            linePositions[ptr++] = nodes[j].y;
            linePositions[ptr++] = nodes[j].z;
            if (ptr >= MAX_LINKS * 6) break outer;
          }
        }
      }
      lineGeo.setDrawRange(0, ptr / 3);
      lineGeo.attributes.position.needsUpdate = true;

      dust.rotation.y = t * 0.08 + state.mx * 0.06;
      dust.rotation.x = state.my * 0.04;

      renderer.render(scene, camera);
    }

    animate();
    return true;
  }

  // Pure Canvas 3D-Projected Neural Fallback (guaranteed zero blank screen)
  function initFallbackCanvas() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const pts = Array.from({ length: 82 }, (_, i) => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 600,
      z: (Math.random() - 0.5) * 700,
      color: ["#00f0ff", "#7b61ff", "#00ff9d"][i % 3]
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    let ang = 0;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ang += 0.004;
      state.mx += (state.targetMx - state.mx) * 0.05;
      state.my += (state.targetMy - state.my) * 0.05;

      const cosY = Math.cos(ang + state.mx * 0.4);
      const sinY = Math.sin(ang + state.mx * 0.4);
      const cosX = Math.cos(state.my * 0.25);
      const sinX = Math.sin(state.my * 0.25);

      const proj = pts.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const s = 680 / (680 + z2 + 300);
        return { x: w * 0.5 + x1 * s, y: h * 0.5 + y2 * s, s, color: p.color };
      });

      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const dx = proj[i].x - proj[j].x;
          const dy = proj[i].y - proj[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 135) {
            ctx.strokeStyle = `rgba(0,240,255,${(1 - d / 135) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(proj[i].x, proj[i].y);
            ctx.lineTo(proj[j].x, proj[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of proj) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.2, 3.2 * p.s), 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Wait for deferred Three.js if needed
  if (!initThree()) {
    window.addEventListener("load", () => {
      if (!initThree()) initFallbackCanvas();
    }, { once: true });
  }
})();
