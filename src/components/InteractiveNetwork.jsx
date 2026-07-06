import React, { useEffect, useRef, useState } from 'react';

export default function InteractiveNetwork() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 400, height: 480 });

  // Update canvas size on mount and resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set pixel ratio for high DPI displays (Retina screens)
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    ctx.scale(dpr, dpr);

    // Node configurations in luxury monochrome colors
    const initialNodes = [
      { id: 'user', label: 'User', role: 'Input', rx: 0.15, ry: 0.5, size: 28, color: '#111111', textColor: '#FFFFFF' },
      { id: 'prompt', label: 'Prompt', role: 'Context', rx: 0.35, ry: 0.3, size: 24, color: '#111111', textColor: '#FFFFFF' },
      { id: 'agent', label: 'Agent', role: 'Controller', rx: 0.5, ry: 0.5, size: 36, color: '#FFFFFF', textColor: '#000000' }, // Accent node is solid white
      { id: 'memory', label: 'Memory', role: 'Recall', rx: 0.45, ry: 0.2, size: 24, color: '#111111', textColor: '#FFFFFF' },
      { id: 'llm', label: 'LLM', role: 'Reasoning', rx: 0.7, ry: 0.35, size: 30, color: '#111111', textColor: '#FFFFFF' },
      { id: 'tools', label: 'Tools', role: 'Action', rx: 0.65, ry: 0.7, size: 24, color: '#111111', textColor: '#FFFFFF' },
      { id: 'output', label: 'Output', role: 'Response', rx: 0.85, ry: 0.5, size: 28, color: '#FFFFFF', textColor: '#000000' } // Output is solid white
    ];

    // Initialize physical state of nodes
    const nodes = initialNodes.map(node => ({
      ...node,
      x: dimensions.width * node.rx,
      y: dimensions.height * node.ry,
      baseX: dimensions.width * node.rx,
      baseY: dimensions.height * node.ry,
      vx: 0,
      vy: 0,
      angle: Math.random() * Math.PI * 2,
      driftSpeed: 0.1 + Math.random() * 0.1 // Calmer, slower drift
    }));

    // Connections between nodes
    const links = [
      { source: 'user', target: 'prompt' },
      { source: 'prompt', target: 'agent' },
      { source: 'agent', target: 'memory' },
      { source: 'agent', target: 'llm' },
      { source: 'llm', target: 'tools' },
      { source: 'tools', target: 'agent' },
      { source: 'agent', target: 'output' }
    ];

    // Data packets that travel along connections
    const packets = links.map(link => ({
      link,
      progress: Math.random(),
      speed: 0.003 + Math.random() * 0.003, // Calmer, slower flow
      size: 2.5
    }));

    // Track mouse position
    let mouse = { x: null, y: null, radius: 100 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let animationFrameId;

    const animate = () => {
      // Clear with pure black background color
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // 1. Physics update
      nodes.forEach(node => {
        // Recalculate base positions
        node.baseX = dimensions.width * node.rx;
        node.baseY = dimensions.height * node.ry;

        // Slower idle drift
        node.angle += 0.005 * node.driftSpeed;
        const driftX = Math.cos(node.angle) * 5;
        const driftY = Math.sin(node.angle) * 5;

        const targetX = node.baseX + driftX;
        const targetY = node.baseY + driftY;

        // Return to base position
        node.vx += (targetX - node.x) * 0.015;
        node.vy += (targetY - node.y) * 0.015;

        // Subtle mouse pull
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            node.vx += dx * force * 0.02;
            node.vy += dy * force * 0.02;
          }
        }

        // Apply friction and move
        node.vx *= 0.85;
        node.vy *= 0.85;
        node.x += node.vx;
        node.y += node.vy;
      });

      // 2. Draw connections (links)
      links.forEach(link => {
        const sourceNode = nodes.find(n => n.id === link.source);
        const targetNode = nodes.find(n => n.id === link.target);

        if (sourceNode && targetNode) {
          ctx.beginPath();
          ctx.moveTo(sourceNode.x, sourceNode.y);
          ctx.lineTo(targetNode.x, targetNode.y);
          
          // Thin, subtle border-like link line
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // 3. Draw and animate data packets
      packets.forEach(packet => {
        const sourceNode = nodes.find(n => n.id === packet.link.source);
        const targetNode = nodes.find(n => n.id === packet.link.target);

        if (sourceNode && targetNode) {
          packet.progress += packet.speed;
          if (packet.progress > 1) {
            packet.progress = 0;
          }

          const px = sourceNode.x + (targetNode.x - sourceNode.x) * packet.progress;
          const py = sourceNode.y + (targetNode.y - sourceNode.y) * packet.progress;

          ctx.beginPath();
          ctx.arc(px, py, packet.size, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'; // Monochrome packet
          ctx.fill();
        }
      });

      // 4. Draw nodes
      nodes.forEach(node => {
        // Draw soft glow ring for accent white nodes
        if (node.id === 'agent' || node.id === 'output') {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.size + 4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
          ctx.fill();
        }

        // Draw node body
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)'; // Thin borders
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();

        // Draw text label
        ctx.fillStyle = node.textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        ctx.font = `600 ${node.id === 'agent' ? 12 : 11}px var(--font-sans)`;
        ctx.fillText(node.label, node.x, node.y - 2);

        // Draw role tag below text
        if (node.size > 24) {
          ctx.fillStyle = node.textColor === '#FFFFFF' ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.6)';
          ctx.font = '500 8px var(--font-mono)';
          ctx.fillText(node.role.toUpperCase(), node.x, node.y + 10);
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [dimensions]);

  return (
    <div ref={containerRef} className="hero-visual-container">
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />
    </div>
  );
}
