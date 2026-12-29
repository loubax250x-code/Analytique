/* Visionneuse 3D (fichiers .glb de HAYWEN) : écrite à la main en WebGL, sans bibliothèque. La même que celle du site NEXO.
   readGlb : fichier -> triangles, couleurs, texture ; scene3d : les dessine ; NEXO_VUE3D : on tourne au doigt, on zoome à deux. */
(function () {
  "use strict";
  function loadImage(blob){
    return new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(blob); i.onload = () => { URL.revokeObjectURL(u); ok(i); }; i.onerror = () => { URL.revokeObjectURL(u); no(new Error('image')); }; i.src = u; });
  }
  function readGlb(buf){
    const dv = new DataView(buf);
    if (dv.getUint32(0, true) !== 0x46546C67 || dv.getUint32(4, true) !== 2) throw new Error('glb');
    const jl = dv.getUint32(12, true), doc = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
    const bin = 28 + jl <= buf.byteLength ? 28 + jl : buf.byteLength;
    const COMP = { 5120: ['getInt8', 1, 127], 5121: ['getUint8', 1, 255], 5122: ['getInt16', 2, 32767], 5123: ['getUint16', 2, 65535], 5125: ['getUint32', 4, 1], 5126: ['getFloat32', 4, 1] };
    const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
    const MAX = 3e6;                                                    // au-delà, un téléphone ne suit plus
    function read(i, entiers){
      const a = doc.accessors[i], [get, w, norm] = COMP[a.componentType], n = SIZE[a.type], v = doc.bufferViews[a.bufferView];
      if (!n || !(a.count >= 0 && a.count <= MAX * 3)) throw new Error('glb');
      const step = v.byteStride || w * n, start = bin + (v.byteOffset || 0) + (a.byteOffset || 0), out = entiers ? new Uint32Array(a.count * n) : new Float32Array(a.count * n);
      if (a.count && start + step * (a.count - 1) + w * n > buf.byteLength) throw new Error('glb');
      const div = !entiers && w < 4 ? norm : 1;
      for (let k = 0, o = 0; k < a.count; k++) for (let c = 0; c < n; c++) out[o++] = dv[get](start + k * step + c * w, true) / div;
      return { data: out, n, count: a.count };
    }
    const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
    function local(n){
      if (n.matrix) return n.matrix;
      const [x, y, z, w] = n.rotation || [0, 0, 0, 1], [a, b, c] = n.scale || [1, 1, 1], t = n.translation || [0, 0, 0];
      return [(1 - 2 * (y * y + z * z)) * a, 2 * (x * y + z * w) * a, 2 * (x * z - y * w) * a, 0, 2 * (x * y - z * w) * b, (1 - 2 * (x * x + z * z)) * b, 2 * (y * z + x * w) * b, 0,
        2 * (x * z + y * w) * c, 2 * (y * z - x * w) * c, (1 - 2 * (x * x + y * y)) * c, 0, t[0], t[1], t[2], 1];
    }
    const parts = [], min = [1 / 0, 1 / 0, 1 / 0], max = [-1 / 0, -1 / 0, -1 / 0];
    function visit(i, parent, depth){
      const n = doc.nodes[i]; if (!n || depth > 32 || parts.length > 200) return;
      const m = mul(parent, local(n));
      if (n.mesh != null) doc.meshes[n.mesh].primitives.forEach(p => {
        if (p.mode != null && p.mode !== 4) return;
        const pos = read(p.attributes.POSITION); if (pos.n !== 3 || pos.count > MAX) throw new Error('glb');
        const P = pos.data;
        for (let k = 0; k < P.length; k += 3) {                          // tout est posé dans le même repère
          const x = P[k], y = P[k + 1], z = P[k + 2];
          for (let c = 0; c < 3; c++) { const v = P[k + c] = m[c] * x + m[4 + c] * y + m[8 + c] * z + m[12 + c]; if (v < min[c]) min[c] = v; if (v > max[c]) max[c] = v; }
        }
        const idx = p.indices != null ? read(p.indices, true).data : Uint32Array.from({ length: pos.count }, (_, k) => k);
        const N = new Float32Array(P.length);                            // relief : moyenne des faces autour de chaque point
        for (let k = 0; k + 2 < idx.length; k += 3) {
          const a = idx[k] * 3, b = idx[k + 1] * 3, c = idx[k + 2] * 3;
          if (a >= P.length || b >= P.length || c >= P.length) throw new Error('glb');
          const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          for (const q of [a, b, c]) { N[q] += nx; N[q + 1] += ny; N[q + 2] += nz; }
        }
        const mat = (doc.materials || [])[p.material] || {}, pbr = mat.pbrMetallicRoughness || {}, tx = pbr.baseColorTexture && (doc.textures || [])[pbr.baseColorTexture.index];
        const src = tx && (tx.source != null ? tx.source : tx.extensions && tx.extensions.EXT_texture_webp && tx.extensions.EXT_texture_webp.source);
        const im = src != null && (doc.images || [])[src], view = im && im.bufferView != null && doc.bufferViews[im.bufferView];
        parts.push({ pos: P, nor: N, idx, col: p.attributes.COLOR_0 != null ? read(p.attributes.COLOR_0) : null, uv: view && p.attributes.TEXCOORD_0 != null ? read(p.attributes.TEXCOORD_0) : null,
          tint: (pbr.baseColorFactor || [1, 1, 1, 1]).slice(0, 3), image: view ? new Blob([new Uint8Array(buf, bin + (view.byteOffset || 0), view.byteLength)], { type: im.mimeType || 'image/png' }) : null });
      });
      (n.children || []).forEach(c => visit(c, m, depth + 1));
    }
    const id = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], sc = doc.scenes && doc.scenes[doc.scene || 0];
    (sc && sc.nodes || doc.nodes.map((_, i) => i)).forEach(i => visit(i, id, 0));
    if (!parts.length || !isFinite(min[0])) throw new Error('glb');
    const c = min.map((v, i) => (v + max[i]) / 2);
    let far = 0;                                                         // rayon réel : l'objet remplit bien l'écran
    parts.forEach(({ pos }) => { for (let k = 0; k < pos.length; k += 3) far = Math.max(far, (pos[k] - c[0]) ** 2 + (pos[k + 1] - c[1]) ** 2 + (pos[k + 2] - c[2]) ** 2); });
    return { parts, center: c, radius: Math.sqrt(far) || 1 };
  }
  async function scene3d(canvas, buf){
    const model3 = readGlb(buf), gl = canvas.getContext('webgl', { alpha: true, antialias: true, preserveDrawingBuffer: false });
    if (!gl || !gl.getExtension('OES_element_index_uint')) throw new Error('webgl');
    const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p,n,c;attribute vec2 t;uniform mat4 m;uniform mat3 r;varying vec3 vn,vc;varying vec2 vt;void main(){vn=r*n;vc=c;vt=t;gl_Position=m*vec4(p,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec3 vn,vc;varying vec2 vt;uniform sampler2D s;uniform vec3 k;uniform float h;void main(){vec3 n=normalize(vn);if(n.z<-.2)n=-n;'
      + 'vec3 b=k*vc;if(h>.5)b*=pow(texture2D(s,vt).rgb,vec3(2.2));float d=max(dot(n,normalize(vec3(.45,.7,.75))),0.),e=max(dot(n,normalize(vec3(-.7,.1,.5))),0.);'
      + 'gl_FragColor=vec4(pow(b*(.34+.12*n.y+.78*d+.2*e),vec3(1./2.2)),1.);}'));
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('webgl');
    gl.useProgram(pr); gl.enable(gl.DEPTH_TEST);
    const loc = {}; ['p', 'n', 'c', 't'].forEach(k => loc[k] = gl.getAttribLocation(pr, k)); const uni = {}; ['m', 'r', 'k', 'h', 's'].forEach(k => uni[k] = gl.getUniformLocation(pr, k));
    const vbo = (data, target) => { const b = gl.createBuffer(); gl.bindBuffer(target || gl.ARRAY_BUFFER, b); gl.bufferData(target || gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
    const maxT = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));
    const draws = [];
    for (const q of model3.parts) {
      const d = { p: vbo(q.pos), n: vbo(q.nor), c: q.col && q.col.n >= 3 ? vbo(q.col.data) : null, cn: q.col ? q.col.n : 0, t: q.uv ? vbo(q.uv.data) : null, i: vbo(q.idx, gl.ELEMENT_ARRAY_BUFFER), count: q.idx.length, tint: q.tint, tex: null };
      if (q.image) try {
        const im = await loadImage(q.image), f = Math.min(1, maxT / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(im.naturalWidth * f)); c.height = Math.max(1, Math.round(im.naturalHeight * f)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        d.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, d.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
        [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(x => gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]));
      } catch (e) { d.tex = null; }                                      // texture illisible : l'objet reste visible, sans elle
      draws.push(d);
    }
    model3.parts.length = 0;
    function draw(yaw, pitch, zoom){
      const w = canvas.width, h = canvas.height, asp = w / h, R = model3.radius, C = model3.center, fov = 0.62, f = 1 / Math.tan(fov / 2);
      const dist = R / Math.sin(fov / 2) / Math.min(1, asp) * 1.02 / zoom, near = Math.max(dist - R * 1.5, dist * .01), far = dist + R * 1.5;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
      const r = [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];                            // rotation (colonnes)
      const t = [0, 1, 2].map(i => -(r[i] * C[0] + r[3 + i] * C[1] + r[6 + i] * C[2])); t[2] -= dist;
      const a = f / asp, z1 = (far + near) / (near - far), z2 = 2 * far * near / (near - far), m = new Float32Array(16);
      for (let c = 0; c < 4; c++) { const v = c < 3 ? [r[c * 3], r[c * 3 + 1], r[c * 3 + 2]] : t; m[c * 4] = a * v[0]; m[c * 4 + 1] = f * v[1]; m[c * 4 + 2] = z1 * v[2] + (c === 3 ? z2 : 0); m[c * 4 + 3] = -v[2]; }
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uni.m, false, m); gl.uniformMatrix3fv(uni.r, false, new Float32Array(r)); gl.uniform1i(uni.s, 0);
      const attr = (l, b, n, def) => { if (l < 0) return; if (b) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); } else { gl.disableVertexAttribArray(l); gl.vertexAttrib3f(l, def, def, def); } };
      draws.forEach(d => {
        attr(loc.p, d.p, 3); attr(loc.n, d.n, 3); attr(loc.c, d.c, d.cn, d.tex ? 1 : .8); attr(loc.t, d.t, 2, 0);
        gl.uniform3fv(uni.k, d.tint); gl.uniform1f(uni.h, d.tex && d.t ? 1 : 0); if (d.tex) gl.bindTexture(gl.TEXTURE_2D, d.tex);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, d.i); gl.drawElements(gl.TRIANGLES, d.count, gl.UNSIGNED_INT, 0);
      });
    }
    return { draw, free(){ const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } };
  }

  // renvoie { stop } ; l'objet tourne tout seul jusqu'à ce qu'on le touche
  window.NEXO_VUE3D = async function (canvas, buf) {
    const sc = await scene3d(canvas, buf), v = { yaw: .55, pitch: .3, zoom: 1, spin: !matchMedia('(prefers-reduced-motion: reduce)').matches, raf: 0, fini: false }, pts = new Map();
    let gap = 0;
    const draw = () => {
      cancelAnimationFrame(v.raf);
      v.raf = requestAnimationFrame(() => {
        if (v.fini) return;
        if (!canvas.isConnected) return stop();
        const r = canvas.getBoundingClientRect(), k = Math.min(2, window.devicePixelRatio || 1), w = Math.max(1, Math.round(r.width * k)), h = Math.max(1, Math.round(r.height * k));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        if (v.spin) v.yaw += .008;
        sc.draw(v.yaw, v.pitch, v.zoom);
        if (v.spin) draw();
      });
    };
    function stop() { if (v.fini) return; v.fini = true; cancelAnimationFrame(v.raf); window.removeEventListener('resize', draw); sc.free(); }
    canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; v.spin = false; });
    canvas.addEventListener('pointermove', e => {
      const o = pts.get(e.pointerId); if (!o) return;
      if (pts.size === 1) { v.yaw += (e.clientX - o[0]) * .009; v.pitch = Math.max(-1.45, Math.min(1.45, v.pitch + (e.clientY - o[1]) * .009)); }
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) { const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) v.zoom = Math.max(.5, Math.min(6, v.zoom * g / gap)); gap = g; }
      draw();
    });
    ['pointerup', 'pointercancel'].forEach(k => canvas.addEventListener(k, e => { pts.delete(e.pointerId); gap = 0; }));
    canvas.addEventListener('wheel', e => { e.preventDefault(); v.spin = false; v.zoom = Math.max(.5, Math.min(6, v.zoom * Math.exp(-e.deltaY * .0012))); draw(); }, { passive: false });
    window.addEventListener('resize', draw);
    draw();
    return { stop, vue(yaw, pitch, zoom) { v.spin = false; Object.assign(v, { yaw, pitch, zoom }); draw(); } };
  };
})();
