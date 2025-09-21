import React, { useEffect, useRef } from "react";
import { AtomIcon, GitBranch, Code, Database, Cpu, Zap, Globe, Rocket } from "lucide-react";
import techxeraLogo from "@/assets/techxera-logo.png";

const WhyUsSection = () => {
  const techIcons = [
    { Icon: AtomIcon, color: "text-blue-400" },
    { Icon: GitBranch, color: "text-red-400" },
    { Icon: Code, color: "text-yellow-400" },
    { Icon: Database, color: "text-green-400" },
    { Icon: Cpu, color: "text-purple-400" },
    { Icon: Zap, color: "text-orange-400" },
    { Icon: Globe, color: "text-cyan-400" },
    { Icon: Rocket, color: "text-pink-400" }
  ];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const iconRefs = useRef<Array<HTMLDivElement | null>>(new Array(techIcons.length).fill(null));

  useEffect(() => {
    // Only run on large screens to avoid overlapping with stacked layout
    if (typeof window === 'undefined' || window.matchMedia('(max-width: 1023px)').matches) return;

    const icons = iconRefs.current;
    if (!icons || icons.length === 0) return;

  // Constants you can tweak to change motion
  const SPEED_SCALE = 1.4; // multiply this to make icons move faster/slower (increased slightly)
    const ORBIT_BASE = 72;
    const MIN_SEPARATION = 54; // minimum center-to-center px to avoid overlap (adjust if you change icon size)

    const state = icons.map((el, i) => {
      const angle = (i * (Math.PI * 2)) / icons.length + (Math.random() - 0.5) * 0.4;
      const layer = (i % 3) + 1; // assign to ring 1..3
      const radius = ORBIT_BASE + layer * 36 + (Math.random() - 0.5) * 8;
      const speed = (0.2 + Math.random() * 0.6) * SPEED_SCALE; // radians per second
      // track position separately (x,y) for collision resolution
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      return { el, angle, radius, speed, x, y } as any;
    });

    let last = performance.now();
    let raf = 0;

    const update = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      // 1) advance angles and compute target positions
      for (const s of state) {
        if (!s.el) continue;
        s.angle += s.speed * dt * 0.3; // slow base orbit
        const jitterX = Math.sin(now / 1000 + s.radius) * 6;
        const jitterY = Math.cos(now / 1200 + s.radius) * 6;
        s.x = Math.cos(s.angle) * s.radius + jitterX;
        s.y = Math.sin(s.angle) * s.radius + jitterY;
      }

      // 2) simple collision avoidance: pairwise repulsion if too close
      const n = state.length;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = state[i];
          const b = state[j];
          if (!a.el || !b.el) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          const minDist = MIN_SEPARATION;
          if (distSq > 0 && distSq < minDist * minDist) {
            const dist = Math.sqrt(distSq) || 0.0001;
            const overlap = (minDist - dist) / 2; // push each by half the overlap
            const nx = dx / dist;
            const ny = dy / dist;
            a.x += nx * overlap;
            a.y += ny * overlap;
            b.x -= nx * overlap;
            b.y -= ny * overlap;
          }
        }
      }

      // 3) apply transforms
      for (const s of state) {
        if (!s.el) continue;
        s.el.style.transform = `translate(calc(-50% + ${s.x}px), calc(-50% + ${s.y}px))`;
      }

      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-7xl font-bold">
                <span className="cyber-text-lg">WHY US</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg">
                When you need advice regarding a fellowship, who is better equipped 
                than someone who cracked it themselves?
              </p>
              
              <p className="text-lg">
                We are a team of skilled developers who have made it to GSoC, MLH and 
                other prestigious programs, and top level competitive coders who have 
                achieved ranks in ICPC, Google Hashcode, CodeJam and Facebook 
                HackerCup.
              </p>
              
              <p className="text-lg">
                A strong and supportive alumni network which will help you get a 
                career boost.
              </p>
            </div>
          </div>
          
          {/* Right side - Revolving Icons */}
          <div className="relative h-96 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="absolute inset-0 flex items-center justify-center">
              {techIcons.map((item, index) => {
                const angleRad = (index * (Math.PI * 2)) / techIcons.length;
                const radius = 120;
                const x = Math.cos(angleRad) * radius;
                const y = Math.sin(angleRad) * radius;
                return (
                  <div
                    key={index}
                    ref={(el) => (iconRefs.current[index] = el)}
                    className="absolute left-1/2 top-1/2 w-16 h-16 rounded-full bg-card/20 backdrop-blur-sm border border-primary/20 flex items-center justify-center cyber-glow"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                    }}
                  >
                    <item.Icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                );
              })}
              
              {/* Center glow effect with Techxera logo */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-28 h-28 rounded-full bg-primary/10 animate-pulse flex items-center justify-center">
                  <img src={techxeraLogo} alt="Techxera" className="w-20 h-20 object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;