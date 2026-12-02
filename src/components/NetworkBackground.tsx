import { useEffect, useRef } from 'react';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0 = far bokeh layer, 1 = midground, 2 = sharp foreground
}

/**
 * Interpolates between steel-sky blue (left) and muted violet-lavender (right)
 * to echo the polygonal network reference aesthetic across the full viewport.
 */
function colorAtX(xRatio: number, alpha: number): string {
  const t = Math.max(0, Math.min(1, xRatio));
  // Left: rgb(92, 178, 224) -> Center: rgb(146, 152, 204) -> Right: rgb(184, 134, 206)
  const r = Math.round(92 + t * 92);
  const g = Math.round(178 - t * 44);
  const b = Math.round(224 - t * 18);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;

    const buildNodes = (w: number, h: number): NetworkNode[] => {
      const area = w * h;
      const baseCount = Math.max(38, Math.min(92, Math.floor(area / 17500)));
      const nodes: NetworkNode[] = [];

      for (let i = 0; i < baseCount; i++) {
        const roll = i / baseCount;
        const depth = roll < 0.28 ? 0 : roll < 0.62 ? 1 : 2;
        const speedFactor = depth === 0 ? 0.14 : depth === 1 ? 0.24 : 0.34;
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random() * 0.65) * speedFactor;

        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius:
            depth === 0
              ? 3.8 + Math.random() * 3.2
              : depth === 1
                ? 2.2 + Math.random() * 1.6
                : 2.6 + Math.random() * 2.4,
          depth,
        });
      }

      return nodes;
    };

    let nodes: NetworkNode[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = buildNodes(width, height);
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric blue-to-violet gradient wash that shifts gently on scroll
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - height
      );
      const scrollProgress = Math.min(1, Math.max(0, scrollY / maxScroll));

      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#091424');
      baseGrad.addColorStop(0.5, '#0B1020');
      baseGrad.addColorStop(1, '#160E26');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft blue atmospheric glow on left
      const leftGlow = ctx.createRadialGradient(
        width * (0.14 + scrollProgress * 0.08),
        height * (0.25 + scrollProgress * 0.15),
        10,
        width * 0.18,
        height * 0.3,
        Math.max(width, height) * 0.65
      );
      leftGlow.addColorStop(0, 'rgba(38, 108, 162, 0.26)');
      leftGlow.addColorStop(1, 'rgba(10, 14, 23, 0)');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, width, height);

      // Soft violet-plum atmospheric glow on right
      const rightGlow = ctx.createRadialGradient(
        width * (0.86 - scrollProgress * 0.08),
        height * (0.68 - scrollProgress * 0.2),
        10,
        width * 0.84,
        height * 0.6,
        Math.max(width, height) * 0.65
      );
      rightGlow.addColorStop(0, 'rgba(108, 56, 148, 0.24)');
      rightGlow.addColorStop(1, 'rgba(10, 14, 23, 0)');
      ctx.fillStyle = rightGlow;
      ctx.fillRect(0, 0, width, height);

      const maxDistByDepth = [220, 195, 185];
      const parallaxFactor = [0.03, 0.06, 0.1];

      // Update positions & compute parallax display coordinates
      const displayPos: { x: number; y: number }[] = new Array(nodes.length);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -40) n.x = width + 40;
          if (n.x > width + 40) n.x = -40;
          if (n.y < -40) n.y = height + 40;
          if (n.y > height + 40) n.y = -40;
        }

        const shiftY = (scrollY * parallaxFactor[n.depth]) % (height + 80);
        let drawY = n.y - shiftY;
        if (drawY < -40) drawY += height + 80;
        if (drawY > height + 40) drawY -= height + 80;

        displayPos[i] = { x: n.x, y: drawY };
      }

      // Draw polygonal edges & subtle facet fills per depth layer
      for (let depth = 0; depth <= 2; depth++) {
        const maxDist = maxDistByDepth[depth];
        const maxDistSq = maxDist * maxDist;
        const lineAlphaScale = depth === 0 ? 0.14 : depth === 1 ? 0.22 : 0.34;
        const lineWidth = depth === 0 ? 1.4 : depth === 1 ? 0.9 : 1.05;

        ctx.lineWidth = lineWidth;

        for (let i = 0; i < nodes.length; i++) {
          if (nodes[i].depth !== depth) continue;
          const p1 = displayPos[i];

          for (let j = i + 1; j < nodes.length; j++) {
            if (nodes[j].depth !== depth) continue;
            const p2 = displayPos[j];

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxDistSq) {
              const dist = Math.sqrt(distSq);
              const strength = 1 - dist / maxDist;
              const midXRatio = (p1.x + p2.x) / (2 * width);

              ctx.strokeStyle = colorAtX(midXRatio, strength * lineAlphaScale);
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }

          // Interactive cursor links for sharp foreground nodes
          if (depth === 2 && pointer.active) {
            const mdx = p1.x - pointer.x;
            const mdy = p1.y - pointer.y;
            const mDistSq = mdx * mdx + mdy * mdy;
            const pointerRange = 175;
            if (mDistSq < pointerRange * pointerRange) {
              const mDist = Math.sqrt(mDistSq);
              const strength = 1 - mDist / pointerRange;
              ctx.strokeStyle = colorAtX(p1.x / width, strength * 0.42);
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }
        }

        // Draw nodes on top of edges for this depth layer
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (n.depth !== depth) continue;
          const p = displayPos[i];
          const xRatio = p.x / width;

          if (depth === 0) {
            // Soft macro bokeh dot
            const bokeh = ctx.createRadialGradient(
              p.x,
              p.y,
              0,
              p.x,
              p.y,
              n.radius * 2.4
            );
            bokeh.addColorStop(0, colorAtX(xRatio, 0.24));
            bokeh.addColorStop(1, colorAtX(xRatio, 0));
            ctx.fillStyle = bokeh;
            ctx.beginPath();
            ctx.arc(p.x, p.y, n.radius * 2.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Crisp node with subtle halo on foreground layer
            if (depth === 2) {
              const halo = ctx.createRadialGradient(
                p.x,
                p.y,
                0,
                p.x,
                p.y,
                n.radius * 3
              );
              halo.addColorStop(0, colorAtX(xRatio, 0.26));
              halo.addColorStop(1, colorAtX(xRatio, 0));
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(p.x, p.y, n.radius * 3, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.fillStyle = colorAtX(xRatio, depth === 2 ? 0.72 : 0.36);
            ctx.beginPath();
            ctx.arc(p.x, p.y, n.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
