import { useEffect, useRef } from "react";

export default function QuantumBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1000, y: -1000, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    let particles = [];

    const createParticles = () => {
      const count = Math.min(100, Math.max(38, Math.floor((width * height) / 15000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: Math.random() * 1.5 + 0.6,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = Math.max(window.innerHeight, document.documentElement.scrollHeight);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      createParticles();
      if (reducedMotion) draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(
        pointer.x, pointer.y, 0, pointer.x, pointer.y, 260
      );
      if (pointer.active) {
        glow.addColorStop(0, "rgba(34, 211, 238, 0.075)");
        glow.addColorStop(1, "rgba(34, 211, 238, 0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      particles.forEach((particle, index) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.phase += 0.012;

          if (particle.x < -10) particle.x = width + 10;
          if (particle.x > width + 10) particle.x = -10;
          if (particle.y < -10) particle.y = height + 10;
          if (particle.y > height + 10) particle.y = -10;

          if (pointer.active) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < 125) {
              const force = (125 - distance) / 125 * 0.028;
              particle.vx += (dx / distance) * force;
              particle.vy += (dy / distance) * force;
            }
          }

          particle.vx *= 0.995;
          particle.vy *= 0.995;
          const speed = Math.hypot(particle.vx, particle.vy);
          if (speed > 0.65) {
            particle.vx = particle.vx / speed * 0.65;
            particle.vy = particle.vy / speed * 0.65;
          }
        }

        const pulse = 0.65 + Math.sin(particle.phase + index) * 0.2;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius * pulse, 0, Math.PI * 2);
        context.fillStyle = "rgba(103, 232, 249, " + (0.42 + pulse * 0.3) + ")";
        context.shadowBlur = 10;
        context.shadowColor = "rgba(34, 211, 238, 0.55)";
        context.fill();
        context.shadowBlur = 0;
      });

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < 118) {
            const opacity = (1 - distance / 118) * 0.16;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.strokeStyle = "rgba(56, 189, 248, " + opacity + ")";
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      }

      if (pointer.active) {
        context.beginPath();
        context.arc(pointer.x, pointer.y, 3, 0, Math.PI * 2);
        context.fillStyle = "rgba(165, 243, 252, 0.8)";
        context.shadowBlur = 18;
        context.shadowColor = "#22d3ee";
        context.fill();
        context.shadowBlur = 0;
      }
    };

    const animate = () => {
      draw();
      if (!reducedMotion) frame = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => { pointer.active = false; };
    const onPointerOut = (event) => {
      if (!event.relatedTarget) onPointerLeave();
    };
    const onVisibility = () => {
      if (document.hidden) window.cancelAnimationFrame(frame);
      else if (!reducedMotion) animate();
    };

    resize();
    if (!reducedMotion) animate();
    window.addEventListener("resize", resize);
    const pageObserver = new ResizeObserver(resize);
    pageObserver.observe(document.querySelector(".app-shell") || document.body);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      pageObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="quantum-background" aria-hidden="true" />;
}
