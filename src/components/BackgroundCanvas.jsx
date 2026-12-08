import { useEffect, useRef } from "react";
import "./BackgroundCanvas.css";

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return undefined;
    let width = 0;
    let height = 0;
    let frame = 0;
    let animationId;
    const mouse = { x: 0, y: 0 };
    let nodes = [];

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width < 700 ? 38 : 72;
      nodes = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
        r: index % 9 === 0 ? 2.4 : 1.4
      }));
    }
    function onMouseMove(event) { mouse.x = event.clientX; mouse.y = event.clientY; }
    function draw() {
      frame += 0.006;
      ctx.clearRect(0, 0, width, height);
      const x = mouse.x || width / 2;
      const y = mouse.y || height / 2;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, Math.max(width, height) * 0.65);
      gradient.addColorStop(0, "rgba(200,255,61,0.10)");
      gradient.addColorStop(0.45, "rgba(134,59,255,0.055)");
      gradient.addColorStop(1, "rgba(5,5,5,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      nodes.forEach((node, index) => {
        node.x += node.vx + Math.sin(frame + index) * 0.05;
        node.y += node.vy + Math.cos(frame + index) * 0.05;
        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]; const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < 125) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(244,240,232,${(1 - distance / 125) * 0.16})`;
            ctx.lineWidth = 0.7; ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      nodes.forEach((node, index) => {
        ctx.beginPath();
        ctx.fillStyle = index % 9 === 0 ? "rgba(200,255,61,0.88)" : "rgba(244,240,232,0.62)";
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2); ctx.fill();
      });
      animationId = requestAnimationFrame(draw);
    }
    resize(); draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);
  return <canvas className="background-canvas" ref={canvasRef} aria-hidden="true" />;
}
