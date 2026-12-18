    (function () {
      const stage = document.getElementById('lanyard-stage');
      if (!stage) return;
      const cv = document.getElementById('lanyard-canvas');
      const ctx = cv.getContext('2d');
      const calm = false;

      const photo = new Image();
      let photoOk = false;
      photo.onload = () => { photoOk = true; draw(); };
      photo.src = 'assets/foto-bima.webp';

      const unesaLogo = new Image();
      let logoOk = false;
      unesaLogo.onload = () => { logoOk = true; draw(); };
      unesaLogo.src = 'assets/logos/unesa.png';

      const CW = 248, CH = 376, N = 7, SEG = 26;
      let W = 0, H = 0, dpr = 1, S = 1, seg = SEG, ax = 0, ay = 0;
      let pts = [], ang = 0, angV = 0, drag = null, raf = 0, visible = true;
      let cx = 0, cy = 0;

      function rr(x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
      }

      // Draw image with true object-fit: cover (no squishing/stretching)
      function drawCoverImage(img, x, y, w, h, alignY) {
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        if (!iw || !ih) return;
        const scale = Math.max(w / iw, h / ih);
        const sw = w / scale;
        const sh = h / scale;
        const sx = (iw - sw) * 0.5;
        const sy = (ih - sh) * (alignY !== undefined ? alignY : 0.2);
        ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
      }

      function init() {
        const r = stage.getBoundingClientRect();
        W = r.width; H = r.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        S = Math.min(1, W / 320, H / 545);
        seg = SEG * S;
        ax = W / 2;
        ay = -8 * S;
        pts = [];
        for (let i = 0; i < N; i++) {
          pts.push({ x: ax + i * 1.6, y: ay + i * seg, px: ax + i * 1.6, py: ay + i * seg });
        }
        if (!calm) {
          pts[N - 1].px -= 5.5 * S;
          pts[N - 1].py -= 1 * S;
        }
        for (let k = 0; k < 22; k++) solve();
        place();
        draw();
      }

      function solve() {
        pts[0].x = ax; pts[0].y = ay;
        for (let i = 0; i < N - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          const f = (d - seg) / d;
          const pinA = (i === 0);
          const pinB = (drag && i + 1 === N - 1);
          if (pinA) { b.x -= dx * f; b.y -= dy * f; }
          else if (pinB) { a.x += dx * f; a.y += dy * f; }
          else {
            a.x += dx * f * 0.5; a.y += dy * f * 0.5;
            b.x -= dx * f * 0.5; b.y -= dy * f * 0.5;
          }
        }
      }

      function step() {
        for (let i = 1; i < N; i++) {
          const p = pts[i];
          const vx = (p.x - p.px) * 0.974;
          const vy = (p.y - p.py) * 0.974;
          p.px = p.x; p.py = p.y;
          p.x += vx;
          p.y += vy + (i === N - 1 ? 0.98 : 0.42) * S;
        }
        if (drag) {
          const l = pts[N - 1];
          l.x = drag.x + drag.ox;
          l.y = drag.y + drag.oy;
          l.px = l.x; l.py = l.y;
        }
        for (let k = 0; k < 15; k++) solve();
        place();
      }

      function place() {
        const l = pts[N - 1], q = pts[N - 2];
        let dx = l.x - q.x, dy = l.y - q.y;
        const d = Math.hypot(dx, dy) || 1;
        dx /= d; dy /= d;
        const target = -Math.atan2(dx, dy);
        if (calm) { ang = target; angV = 0; }
        else { angV += (target - ang) * 0.11; angV *= 0.83; ang += angV; }
        cx = l.x + dx * (CH / 2 + 24) * S;
        cy = l.y + dy * (CH / 2 + 24) * S;
      }

      // Draw a woven V-neck fabric lanyard ribbon from top anchors to V-joiner
      function drawLanyardStraps() {
        const end = pts[N - 1];
        const mid = pts[Math.floor(N / 2)];
        const spread = 48 * S;
        const ribbonW = 17 * S;

        // Back-right ribbon (layered behind)
        ctx.save();
        ctx.lineCap = 'butt';
        ctx.beginPath();
        ctx.moveTo(ax + spread, -16 * S);
        ctx.quadraticCurveTo(mid.x + spread * 0.42, mid.y, end.x, end.y);
        ctx.strokeStyle = '#0D1E40';
        ctx.lineWidth = ribbonW;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = ribbonW;
        ctx.setLineDash([1.5 * S, 4 * S]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Front-left ribbon (main branded woven strap)
        ctx.save();
        ctx.lineCap = 'butt';
        const strapGrad = ctx.createLinearGradient(ax - spread, 0, end.x, end.y);
        strapGrad.addColorStop(0, '#163B82');
        strapGrad.addColorStop(0.55, '#1D63ED');
        strapGrad.addColorStop(1, '#13326E');

        ctx.shadowColor = 'rgba(0, 0, 0, 0.38)';
        ctx.shadowBlur = 8 * S;
        ctx.shadowOffsetY = 3 * S;
        ctx.beginPath();
        ctx.moveTo(ax - spread, -16 * S);
        ctx.quadraticCurveTo(mid.x - spread * 0.38, mid.y, end.x, end.y);
        ctx.strokeStyle = strapGrad;
        ctx.lineWidth = ribbonW;
        ctx.stroke();
        ctx.shadowColor = 'transparent';

        // Crisp light edge stitching along front strap
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.lineWidth = Math.max(1, 1.1 * S);
        ctx.setLineDash([4 * S, 3.5 * S]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Subtle printed text along the front ribbon
        const tx = (ax - spread + mid.x - spread * 0.38 + end.x) / 3;
        const ty = (-16 * S + mid.y + end.y) / 3;
        const strapAngle = Math.atan2(end.y - (-16 * S), end.x - (ax - spread));
        ctx.translate(tx - 2 * S, ty);
        ctx.rotate(strapAngle);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
        ctx.font = '800 ' + Math.round(7.5 * S) + 'px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNESA  •  SAINS DATA', 0, 0);
        ctx.restore();
      }

      // Draw stitched leatherette V-crimper + metallic swivel lobster clasp + card
      function drawCardAndHardware() {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.scale(S, S);

        // 1. Card Drop Shadow + Matte Pearl PVC Base
        ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 16;
        const bodyGrad = ctx.createLinearGradient(0, -CH / 2, 0, CH / 2);
        bodyGrad.addColorStop(0, '#FFFFFF');
        bodyGrad.addColorStop(1, '#F1F5F9');
        rr(-CW / 2, -CH / 2, CW, CH, 20);
        ctx.fillStyle = bodyGrad;
        ctx.fill();
        ctx.shadowColor = 'transparent';

        // 2. Clipped Card Interior
        ctx.save();
        rr(-CW / 2, -CH / 2, CW, CH, 20);
        ctx.clip();

        // Deep Navy-Cobalt Architectural Header Band
        const headH = 122;
        const headGrad = ctx.createLinearGradient(-CW / 2, -CH / 2, CW / 2, -CH / 2 + headH);
        headGrad.addColorStop(0, '#09152E');
        headGrad.addColorStop(0.6, '#122B5E');
        headGrad.addColorStop(1, '#1D63ED');
        ctx.fillStyle = headGrad;
        ctx.fillRect(-CW / 2, -CH / 2, CW, headH);

        // Subtle geometric diagonal accent inside header
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.beginPath();
        ctx.moveTo(10, -CH / 2);
        ctx.lineTo(CW / 2, -CH / 2);
        ctx.lineTo(CW / 2, -CH / 2 + headH);
        ctx.lineTo(-40, -CH / 2 + headH);
        ctx.closePath();
        ctx.fill();

        // Blue bottom accent bar
        ctx.fillStyle = '#1D63ED';
        ctx.fillRect(-CW / 2, CH / 2 - 7, CW, 7);

        // Die-cut Badge Punch Slot (dark background peek-through)
        rr(-24, -CH / 2 + 12, 48, 9, 4.5);
        ctx.fillStyle = '#060A13';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.stroke();

        // Institution Header Row (UNESA Logo + Title)
        const hy = -CH / 2 + 34;
        if (logoOk) {
          ctx.save();
          rr(-CW / 2 + 18, hy, 24, 24, 6);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.drawImage(unesaLogo, -CW / 2 + 20, hy + 2, 20, 20);
          ctx.restore();
        }
        ctx.textAlign = 'left';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 9px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('UNIVERSITAS NEGERI SURABAYA', -CW / 2 + 49, hy + 10);
        ctx.fillStyle = '#93C5FD';
        ctx.font = '700 8px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('FAKULTAS MIPA · SAINS DATA', -CW / 2 + 49, hy + 21);

        // Portrait Frame (Clean studio aspect ratio, overlapping header & pearl body)
        const pw = 148, ph = 166;
        const px = -pw / 2, py = -CH / 2 + 68;

        // Soft shadow behind portrait frame
        ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 6;
        rr(px - 4, py - 4, pw + 8, ph + 8, 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.shadowColor = 'transparent';

        ctx.save();
        rr(px, py, pw, ph, 13);
        ctx.fillStyle = '#1E3A8A';
        ctx.fill();
        ctx.clip();
        if (photoOk) {
          drawCoverImage(photo, px, py, pw, ph, 0.16);
        }
        ctx.restore();

        // Thin inner portrait border
        rr(px, py, pw, ph, 13);
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
        ctx.stroke();

        // Name & Role Typography on Pearl PVC Body
        const nameY = py + ph + 28;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 21px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Bima Sena', 0, nameY);

        // Role Pill
        const pillW = 146, pillH = 22, pillY = nameY + 8;
        rr(-pillW / 2, pillY, pillW, pillH, 11);
        ctx.fillStyle = '#EFF6FF';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#BFDBFE';
        ctx.stroke();
        ctx.fillStyle = '#1D63ED';
        ctx.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('DATA SCIENCE STUDENT', 0, pillY + 14.5);

        // Metadata Hairline Grid + Barcode Footer
        const divY = pillY + 32;
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-CW / 2 + 22, divY);
        ctx.lineTo(CW / 2 - 22, divY);
        ctx.stroke();

        const metaY = divY + 16;
        ctx.textAlign = 'left';
        ctx.fillStyle = '#64748B';
        ctx.font = '700 8px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('ID MAHASISWA', -CW / 2 + 24, metaY);
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 11px "Space Grotesk", sans-serif';
        ctx.fillText('DS-UNESA-24', -CW / 2 + 24, metaY + 14);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#64748B';
        ctx.font = '700 8px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('LOKASI', CW / 2 - 24, metaY);
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Surabaya, ID', CW / 2 - 24, metaY + 14);

        // Crisp Vector Barcode at Bottom
        ctx.fillStyle = '#334155';
        let bx = -66, bi = 0;
        const by = CH / 2 - 26;
        while (bx < 66) {
          const bw = ((bi * 7 + 3) % 3 + 1) * 1.15;
          ctx.fillRect(bx, by, bw, 11);
          bx += bw + ((bi * 5) % 3 + 1.4);
          bi++;
        }

        // Dynamic Plastic Gloss Reflection Driven by Swing Angle
        const sheenShift = Math.sin(ang * 3.5) * 95;
        const sheen = ctx.createLinearGradient(-CW / 2 + sheenShift, -CH / 2, CW / 2 + sheenShift, CH / 2);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.48, 'rgba(255,255,255,0.14)');
        sheen.addColorStop(0.54, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(-CW / 2, -CH / 2, CW, CH);
        ctx.restore();

        // Outer Crisp Card Edge Stroke
        rr(-CW / 2, -CH / 2, CW, CH, 20);
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
        ctx.stroke();

        // 3. Hardware Assembly Above Card: Brushed Metal Clasp + Stitched Leatherette V-Tab
        const metalGrad = ctx.createLinearGradient(-14, 0, 14, 0);
        metalGrad.addColorStop(0, '#94A3B8');
        metalGrad.addColorStop(0.35, '#F8FAFC');
        metalGrad.addColorStop(0.7, '#64748B');
        metalGrad.addColorStop(1, '#CBD5E1');

        // Metal hook passing into punch slot
        rr(-5, -CH / 2 - 8, 10, 25, 4);
        ctx.fillStyle = metalGrad;
        ctx.fill();
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = '#475569';
        ctx.stroke();

        // Swivel cylinder + D-ring
        ctx.beginPath();
        ctx.arc(0, -CH / 2 - 14, 9.5, Math.PI, 0, false);
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = metalGrad;
        ctx.stroke();

        rr(-8, -CH / 2 - 14, 16, 8, 3);
        ctx.fillStyle = metalGrad;
        ctx.fill();

        // Matte-black stitched leatherette V-crimper tab
        rr(-12, -CH / 2 - 36, 24, 18, 4);
        ctx.fillStyle = '#0F172A';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#334155';
        ctx.stroke();

        // Silver stitch line on leatherette tab
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.setLineDash([2.5, 2]);
        ctx.beginPath();
        ctx.moveTo(-8, -CH / 2 - 23);
        ctx.lineTo(8, -CH / 2 - 23);
        ctx.stroke();
        ctx.setLineDash([]);

        // Center rivet
        ctx.beginPath();
        ctx.arc(0, -CH / 2 - 29, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = '#E2E8F0';
        ctx.fill();

        ctx.restore();
      }

      function draw() {
        if (!W) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        drawLanyardStraps();
        drawCardAndHardware();
      }

      function loop() {
        raf = 0;
        if (!calm) {
          if (!visible) return;
          step();
        }
        draw();
        if (!calm) raf = requestAnimationFrame(loop);
      }

      function kick() { if (!raf) raf = requestAnimationFrame(loop); }

      function pos(e) {
        const r = cv.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      }
      function hit(p) {
        const dx = p.x - cx, dy = p.y - cy;
        const c = Math.cos(ang), s = Math.sin(ang);
        const lx = (c * dx + s * dy) / S;
        const ly = (-s * dx + c * dy) / S;
        return Math.abs(lx) < CW / 2 + 8 && Math.abs(ly) < CH / 2 + 26;
      }

      cv.addEventListener('pointerdown', e => {
        const p = pos(e);
        if (!hit(p)) return;
        const l = pts[N - 1];
        drag = { ox: l.x - p.x, oy: l.y - p.y, x: p.x, y: p.y };
        cv.setPointerCapture(e.pointerId);
        cv.style.cursor = 'grabbing';
        kick();
      });
      cv.addEventListener('pointermove', e => {
        const p = pos(e);
        if (drag) {
          if (!calm) { drag.x = p.x; drag.y = p.y; }
        } else {
          cv.style.cursor = hit(p) ? 'grab' : 'default';
        }
      });
      function release() {
        if (!drag) return;
        drag = null;
        cv.style.cursor = 'grab';
        kick();
      }
      cv.addEventListener('pointerup', release);
      cv.addEventListener('pointercancel', release);

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(l => {
          visible = l[0].isIntersecting;
          if (visible) kick();
        }).observe(stage);
      }
      window.__nudgeLanyard = function (impulse) {
        if (pts.length && !drag && visible) {
          pts[N - 1].px -= impulse * S;
          kick();
        }
      };

      let rt;
      window.addEventListener('resize', () => {
        clearTimeout(rt);
        rt = setTimeout(() => { init(); kick(); }, 150);
      });
      init();
      kick();
    })();
