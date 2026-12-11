/* chart3d.js —— 纸片叠层的堆叠面积图，用 Three.js 渲染。
 *
 * 这是一个经典脚本（不是 ES module），挂 window.Chart3D，和 data.js 一样用
 * <script src> 引入；所以 file:// 双击打开也能用。Three.js 本体在运行时从 CDN
 * 动态 import（会依次尝试 jsDelivr / unpkg / esm.sh）。
 *
 * 页面只负责算数据：每层给一串「每章的温度」和 x 的取值范围，剩下的平滑、
 * 立体纸片、投影、聚焦变暗都在这里完成。
 */
(function (global) {
  "use strict";

  const VERSION = "0.187.0";
  const SOURCES = [
    "https://cdn.jsdelivr.net/npm/three@" + VERSION + "/build/three.module.js",
    "https://unpkg.com/three@" + VERSION + "/build/three.module.js",
    "https://esm.sh/three@" + VERSION
  ];

  const GAP = 14;    // 相邻两层纸片的 z 间距
  const THICK = 10;  // 单层纸片的厚度
  const SUB = 4;     // 每章之间的曲线采样数

  let loading = null;

  function timeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      const timer = setTimeout(function () { reject(new Error("加载超时")); }, ms);
      promise.then(
        function (v) { clearTimeout(timer); resolve(v); },
        function (e) { clearTimeout(timer); reject(e); }
      );
    });
  }

  function load() {
    if (loading) return loading;
    loading = (async function () {
      let last = null;
      for (let i = 0; i < SOURCES.length; i++) {
        try {
          return await timeout(import(SOURCES[i]), 9000);
        } catch (e) { last = e; }
      }
      throw last || new Error("Three.js 加载失败");
    })();
    return loading;
  }

  function reduceMotion() {
    return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* 单调三次插值：把「每章一个值」的台阶采样成平滑曲线（与旧版 SVG 同一套算法） */
  function sampleCurve(ys, x0, x1) {
    const n = ys.length;
    if (!n) return [];
    if (n === 1) return [[x0, ys[0]]];
    const dx = (x1 - x0) / (n - 1);
    const slope = new Array(n - 1);
    const m = new Array(n);
    for (let i = 0; i < n - 1; i++) slope[i] = ys[i + 1] - ys[i];
    m[0] = slope[0];
    m[n - 1] = slope[n - 2];
    for (let i = 1; i < n - 1; i++) {
      m[i] = (slope[i - 1] * slope[i] <= 0) ? 0 : (slope[i - 1] + slope[i]) / 2;
    }
    for (let i = 0; i < n - 1; i++) {
      if (slope[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
      const a = m[i] / slope[i], b = m[i + 1] / slope[i], s = a * a + b * b;
      if (s > 9) {
        const t = 3 / Math.sqrt(s);
        m[i] = t * a * slope[i];
        m[i + 1] = t * b * slope[i];
      }
    }
    const out = [];
    for (let i = 0; i < n - 1; i++) {
      const xa = x0 + i * dx;
      for (let k = 0; k < SUB; k++) {
        const t = k / SUB, t2 = t * t, t3 = t2 * t;
        out.push([
          xa + t * dx,
          (2 * t3 - 3 * t2 + 1) * ys[i] +
          (t3 - 2 * t2 + t) * m[i] +
          (-2 * t3 + 3 * t2) * ys[i + 1] +
          (t3 - t2) * m[i + 1]
        ]);
      }
    }
    out.push([x1, ys[n - 1]]);
    return out;
  }

  /* 把「上缘曲线 + 下缘曲线」挤成一块有厚度的纸片：正面 + 上下侧壁 + 两端封口 */
  function ribbon(THREE, top, bot, depth) {
    const pos = [];
    const v = function (p, z) { pos.push(p[0], p[1], z); };

    for (let i = 0; i < top.length - 1; i++) {
      const t0 = top[i], t1 = top[i + 1], b0 = bot[i], b1 = bot[i + 1];
      // 正面（朝 +z）
      v(t0, depth); v(b0, depth); v(t1, depth);
      v(b0, depth); v(b1, depth); v(t1, depth);
      // 下侧壁（朝 -y）
      v(b0, 0); v(b1, 0); v(b1, depth);
      v(b0, 0); v(b1, depth); v(b0, depth);
      // 上侧壁（朝 +y）
      v(t0, 0); v(t1, depth); v(t1, 0);
      v(t0, 0); v(t0, depth); v(t1, depth);
    }

    const tA = top[0], bA = bot[0], tB = top[top.length - 1], bB = bot[bot.length - 1];
    // 左端（朝 -x）
    v(tA, 0); v(bA, 0); v(tA, depth);
    v(bA, 0); v(bA, depth); v(tA, depth);
    // 右端（朝 +x）
    v(tB, 0); v(tB, depth); v(bB, 0);
    v(bB, 0); v(tB, depth); v(bB, depth);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    return geo;
  }

  /* 纸片材质：渐变烘进顶点色（上深下浅），侧壁交给光照分色 */
  function bandMaterial(THREE) {
    return new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.94,
      metalness: 0,
      side: THREE.FrontSide
    });
  }

  /* 顶点色＝竖直方向的渐变：顶部由 WASH 向墨色靠 55%，底部向纸色褪 50% */
  function paintBand(THREE, geo, topColor, botColor, yMin, yMax) {
    const pos = geo.getAttribute("position");
    let attr = geo.getAttribute("color");
    if (!attr || attr.count !== pos.count) {
      attr = new THREE.BufferAttribute(new Float32Array(pos.count * 3), 3);
      geo.setAttribute("color", attr);
    }
    const arr = attr.array;
    const span = Math.max(1e-3, yMax - yMin);
    for (let i = 0; i < pos.count; i++) {
      const t = Math.max(0, Math.min(1, (pos.getY(i) - yMin) / span));
      arr[i * 3] = botColor.r + (topColor.r - botColor.r) * t;
      arr[i * 3 + 1] = botColor.g + (topColor.g - botColor.g) * t;
      arr[i * 3 + 2] = botColor.b + (topColor.b - botColor.b) * t;
    }
    attr.needsUpdate = true;
  }

  async function mount(canvas, opts) {
    opts = opts || {};
    const THREE = await load();

    const W = opts.width || 1240;
    const H = opts.height || 560;
    const bg = new THREE.Color(opts.background || "#fffdfa");

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch (e) {
      throw new Error("浏览器没有开启 WebGL");
    }

    renderer.setClearAlpha(0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 10, 4000);
    camera.position.set(0, 0, 1500);
    camera.lookAt(0, 0, 0);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const hemi = new THREE.HemisphereLight(0xfffaf2, 0xe2d4bf, 2.35);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff7ec, 1.0);
    key.position.set(-W * 0.22, H * 0.42, 620);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0009;
    key.shadow.normalBias = 0.9;
    key.shadow.radius = 6;
    const sc = key.shadow.camera;
    sc.left = -W * 0.72;
    sc.right = W * 0.72;
    sc.top = H * 0.72;
    sc.bottom = -H * 0.72;
    sc.near = 10;
    sc.far = 2600;
    scene.add(key);
    scene.add(key.target);

    const layerGroup = new THREE.Group();
    const dotGroup = new THREE.Group();
    pivot.add(layerGroup, dotGroup);

    const layers = [];
    let focusId = null;

    const sharedDisc = new THREE.CircleGeometry(2.5, 28);
    const sharedRing = new THREE.RingGeometry(2.5, 4.3, 28);

    let raf = 0;
    let disposed = false;
    let targetRX = 0, targetRY = 0, curRX = 0, curRY = 0;

    function invalidate() {
      if (!raf && !disposed) raf = requestAnimationFrame(frame);
    }

    function disposeList(group) {
      for (let i = group.children.length - 1; i >= 0; i--) {
        const child = group.children[i];
        child.traverse(function (o) {
          if (o.geometry && o.geometry !== sharedDisc && o.geometry !== sharedRing) o.geometry.dispose();
          if (o.material) {
            if (Array.isArray(o.material)) o.material.forEach(function (m) { m.dispose(); });
            else o.material.dispose();
          }
        });
        group.remove(child);
      }
    }

    function applyFocus() {
      layers.forEach(function (item) {
        const dim = !!(focusId && item.id !== focusId);
        paintBand(THREE, item.geo,
          dim ? item.dimTop : item.topColor,
          dim ? item.dimBot : item.botColor,
          item.yMin, item.yMax);
        item.mesh.castShadow = !dim;
      });
    }

    function setLayers(specs) {
      disposeList(layerGroup);
      layers.length = 0;

      specs.forEach(function (spec, i) {
        const topPts = sampleCurve(spec.top, spec.x0, spec.x1).map(function (p) {
          return [p[0] - W / 2, H / 2 - p[1]];
        });
        const botPts = sampleCurve(spec.bottom, spec.x0, spec.x1).map(function (p) {
          return [p[0] - W / 2, H / 2 - p[1]];
        });

        let yMin = Infinity, yMax = -Infinity;
        for (let k = 0; k < topPts.length; k++) {
          yMin = Math.min(yMin, botPts[k][1]);
          yMax = Math.max(yMax, topPts[k][1]);
        }

        const base = new THREE.Color(spec.color);
        const ink = spec.ink ? new THREE.Color(spec.ink) : base.clone();
        const topColor = base.clone().lerp(ink, 0.55);
        const botColor = base.clone().lerp(bg, 0.5);
        const geo = ribbon(THREE, topPts, botPts, THICK);
        paintBand(THREE, geo, topColor, botColor, yMin, yMax);
        const mat = bandMaterial(THREE);

        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.z = i * GAP;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.id = spec.id;

        layerGroup.add(mesh);
        layers.push({
          id: spec.id,
          mesh: mesh,
          geo: geo,
          mat: mat,
          yMin: yMin,
          yMax: yMax,
          topColor: topColor.clone(),
          botColor: botColor.clone(),
          dimTop: topColor.clone().lerp(bg, 0.86),
          dimBot: botColor.clone().lerp(bg, 0.9)
        });
      });

      applyFocus();
      invalidate();
    }

    function setFocus(id) {
      if (focusId === id) return;
      focusId = id;
      applyFocus();
      invalidate();
    }

    function setDots(list) {
      disposeList(dotGroup);
      const z = layers.length * GAP + 6;
      (list || []).forEach(function (d) {
        const group = new THREE.Group();
        group.position.set(d.x - W / 2, H / 2 - d.y, z);
        const ringMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(d.color),
          side: THREE.DoubleSide
        });
        const discMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          side: THREE.DoubleSide
        });
        group.add(new THREE.Mesh(sharedRing, ringMat), new THREE.Mesh(sharedDisc, discMat));
        dotGroup.add(group);
      });
      invalidate();
    }

    function resize() {
      const host = canvas.parentElement || canvas;
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      invalidate();
    }

    function frame() {
      raf = 0;
      let active = false;

      if (Math.abs(curRX - targetRX) > 1e-4 || Math.abs(curRY - targetRY) > 1e-4) {
        curRX += (targetRX - curRX) * 0.14;
        curRY += (targetRY - curRY) * 0.14;
        pivot.rotation.x = curRX;
        pivot.rotation.y = curRY;
        active = true;
      } else if (curRX !== targetRX || curRY !== targetRY) {
        curRX = targetRX;
        curRY = targetRY;
        pivot.rotation.x = curRX;
        pivot.rotation.y = curRY;
      }

      renderer.render(scene, camera);
      if (active) invalidate();
    }

    /* 鼠标轻微倾斜：只转很小的角度，保证数字仍然好读 */
    const MAX_RY = 0.03, MAX_RX = 0.022;
    function onMove(e) {
      if (e.pointerType !== "mouse" || reduceMotion()) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      targetRY = -nx * MAX_RY;
      targetRX = ny * MAX_RX;
      invalidate();
    }
    function onLeave() {
      targetRX = 0;
      targetRY = 0;
      invalidate();
    }
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement || canvas);
    resize();

    return {
      setLayers: setLayers,
      setFocus: setFocus,
      setDots: setDots,
      resize: resize,
      dispose: function () {
        disposed = true;
        if (raf) cancelAnimationFrame(raf);
        observer.disconnect();
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerleave", onLeave);
        disposeList(layerGroup);
        disposeList(dotGroup);
        sharedDisc.dispose();
        sharedRing.dispose();
        renderer.dispose();
      }
    };
  }

  global.Chart3D = {
    version: VERSION,
    sources: SOURCES,
    mount: mount,
    load: load
  };
})(window);
