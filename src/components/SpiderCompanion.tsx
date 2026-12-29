import { useEffect, useRef, useState } from "react";

interface LegConfig {
  jointX: number;
  jointY: number;
  path: string;
  kneeX: number;
  kneeY: number;
  tipX: number;
  tipY: number;
  baseAngle: number;
  isRight: boolean;
  isGroupA: boolean;
}

const LEGS_CONFIG: LegConfig[] = [
  // Left Legs
  { jointX: 38, jointY: 45, path: "M 0 0 L -10 -8 L -16 -2", kneeX: -10, kneeY: -8, tipX: -16, tipY: -2, baseAngle: -35, isRight: false, isGroupA: true },
  { jointX: 37, jointY: 51, path: "M 0 0 L -12 -3 L -18 4", kneeX: -12, kneeY: -3, tipX: -18, tipY: 4, baseAngle: -12, isRight: false, isGroupA: false },
  { jointX: 37, jointY: 57, path: "M 0 0 L -12 3 L -18 12", kneeX: -12, kneeY: 3, tipX: -18, tipY: 12, baseAngle: 12, isRight: false, isGroupA: true },
  { jointX: 38, jointY: 63, path: "M 0 0 L -10 8 L -14 18", kneeX: -10, kneeY: 8, tipX: -14, tipY: 18, baseAngle: 35, isRight: false, isGroupA: false },
  
  // Right Legs
  { jointX: 62, jointY: 45, path: "M 0 0 L 10 -8 L 16 -2", kneeX: 10, kneeY: -8, tipX: 16, tipY: -2, baseAngle: 35, isRight: true, isGroupA: false },
  { jointX: 63, jointY: 51, path: "M 0 0 L 12 -3 L 18 4", kneeX: 12, kneeY: -3, tipX: 18, tipY: 4, baseAngle: 12, isRight: true, isGroupA: true },
  { jointX: 63, jointY: 57, path: "M 0 0 L 12 3 L 18 12", kneeX: 12, kneeY: 3, tipX: 18, tipY: 12, baseAngle: -12, isRight: true, isGroupA: false },
  { jointX: 62, jointY: 63, path: "M 0 0 L 10 8 L 14 18", kneeX: 10, kneeY: 8, tipX: 14, tipY: 18, baseAngle: -35, isRight: true, isGroupA: true },
];

export default function SpiderCompanion() {
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // References for direct 60 FPS DOM manipulation bypassing React re-renders
  const containerRef = useRef<HTMLDivElement>(null);
  const bodyGroupRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const legRefs = useRef<(SVGGElement | null)[]>([]);

  // Mouse / Touch tracking state
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const isTouchActive = useRef(false);
  const lastTouchTime = useRef(0);

  // Spring physics variables
  const x = useRef(0);
  const y = useRef(0);
  const vx = useRef(0);
  const vy = useRef(0);
  const currentAngle = useRef(0);
  const currentScale = useRef(1);
  const currentOpacity = useRef(0);
  const targetOpacity = useRef(0);

  // Animation phase variables
  const walkPhase = useRef(0);
  const idlePhase = useRef(0);

  // Interaction flags
  const sitElement = useRef<HTMLElement | null>(null);
  const sitStartTime = useRef(0);
  const releasedFromSit = useRef(false);

  // Jump animation variables
  const isJumping = useRef(false);
  const jumpStartTime = useRef(0);
  const jumpYOffset = useRef(0);
  const jumpScale = useRef(1);

  useEffect(() => {
    setIsMounted(true);
    
    // Position starting point at window center
    x.current = window.innerWidth / 2;
    y.current = window.innerHeight / 2;
    mouseX.current = x.current;
    mouseY.current = y.current;

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();

    // Event handlers for desktop cursor tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      targetOpacity.current = 1;
    };

    const handleMouseLeave = () => {
      targetOpacity.current = 0;
    };

    const handleMouseEnter = () => {
      targetOpacity.current = 1;
    };

    const handleClick = () => {
      if (isJumping.current) return;
      isJumping.current = true;
      jumpStartTime.current = Date.now();
      
      // Accelerate spider briefly towards the target coordinate
      const dx = mouseX.current - x.current;
      const dy = mouseY.current - y.current;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0) {
        vx.current += (dx / dist) * 16;
        vy.current += (dy / dist) * 16;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [role='button'], .cursor-pointer") as HTMLElement;
      
      if (interactive) {
        if (sitElement.current !== interactive) {
          sitElement.current = interactive;
          sitStartTime.current = Date.now();
          releasedFromSit.current = false;
        }
      } else {
        if (sitElement.current && !sitElement.current.contains(target)) {
          sitElement.current = null;
          releasedFromSit.current = false;
        }
      }
    };

    // Event handlers for touch screen compatibility
    const handleTouchStart = (e: TouchEvent) => {
      isTouchActive.current = true;
      lastTouchTime.current = Date.now();
      if (e.touches[0]) {
        mouseX.current = e.touches[0].clientX;
        mouseY.current = e.touches[0].clientY;
        targetOpacity.current = 1;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      isTouchActive.current = true;
      lastTouchTime.current = Date.now();
      if (e.touches[0]) {
        mouseX.current = e.touches[0].clientX;
        mouseY.current = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      isTouchActive.current = false;
    };

    // Attach listeners
    window.addEventListener("resize", checkMobile);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("click", handleClick);
    document.addEventListener("mouseover", handleMouseOver);

    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("touchend", handleTouchEnd, { passive: true });
    document.addEventListener("touchcancel", handleTouchEnd, { passive: true });

    // Core Animation loop using requestAnimationFrame for butter-smooth 60 FPS
    let animationFrameId: number;
    
    const updatePhysics = () => {
      let targetX = mouseX.current;
      let targetY = mouseY.current;

      const now = Date.now();

      // Mobile touch opacity fadeout timer
      if (window.innerWidth < 768) {
        if (isTouchActive.current) {
          targetOpacity.current = 1;
        } else if (now - lastTouchTime.current > 1200) {
          targetOpacity.current = 0;
        }
      }

      // 1. Button/Link sitting override
      if (sitElement.current && !releasedFromSit.current) {
        if (now - sitStartTime.current > 1000) {
          releasedFromSit.current = true;
        } else {
          try {
            const rect = sitElement.current.getBoundingClientRect();
            targetX = rect.left + rect.width / 2;
            targetY = rect.top + rect.height / 2;
          } catch {
            sitElement.current = null;
          }
        }
      }

      // 2. Click Jump state update
      if (isJumping.current) {
        const elapsed = now - jumpStartTime.current;
        const duration = 450;
        const p = Math.min(elapsed / duration, 1);
        if (p >= 1) {
          isJumping.current = false;
          jumpYOffset.current = 0;
          jumpScale.current = 1;
        } else {
          jumpYOffset.current = -Math.sin(p * Math.PI) * 28;
          jumpScale.current = 1 + Math.sin(p * Math.PI) * 0.45;
        }
      }

      // 3. Spring physics movement
      const dx = targetX - x.current;
      const dy = targetY - y.current;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Adaptive stiffness: speed up when far away to catch up naturally
      const baseStiffness = 0.05;
      const dynamicStiffness = distance > 220 ? baseStiffness * 1.8 : baseStiffness;
      const friction = 0.82;

      const ax = dx * dynamicStiffness;
      const ay = dy * dynamicStiffness;

      vx.current = (vx.current + ax) * friction;
      vy.current = (vy.current + ay) * friction;

      x.current += vx.current;
      y.current += vy.current;

      const speed = Math.sqrt(vx.current * vx.current + vy.current * vy.current);

      // 4. Face towards movement direction smoothly
      if (speed > 0.15) {
        const targetAngle = Math.atan2(vy.current, vx.current) * (180 / Math.PI) + 90;
        let angleDiff = targetAngle - currentAngle.current;
        
        // Normalize angle loop [-180, 180] to prevent rapid snapping rotation
        angleDiff = ((angleDiff + 180) % 360) - 180;
        if (angleDiff < -180) angleDiff += 360;

        currentAngle.current += angleDiff * 0.18;
      }

      // 5. Walking & Idle state phase counters
      if (speed > 0.25) {
        walkPhase.current += speed * 0.16;
      }
      idlePhase.current += 0.04;

      // Update opacity smoothly
      currentOpacity.current += (targetOpacity.current - currentOpacity.current) * 0.1;

      // 6. Direct DOM update for top-tier execution speed
      if (containerRef.current) {
        const baseScale = window.innerWidth < 768 ? 0.68 : 1.15;
        containerRef.current.style.transform = `translate3d(${x.current - 32}px, ${y.current - 32}px, 0) scale(${baseScale}) rotate(${currentAngle.current}deg)`;
        containerRef.current.style.opacity = String(currentOpacity.current);
      }

      // 7. Update internal components (spider body and shadow)
      if (bodyGroupRef.current) {
        const speedWeight = Math.min(speed / 0.35, 1);
        const idleWeight = 1 - speedWeight;

        // Subtle idle carapace breathing scaling & tilt
        const bodyIdleScale = 1 + Math.sin(idlePhase.current * 1.5) * 0.015 * idleWeight;
        const bodyIdleTilt = Math.sin(idlePhase.current * 0.6) * 2 * idleWeight;
        const finalScale = bodyIdleScale * jumpScale.current;

        bodyGroupRef.current.style.transform = `translate3d(0, ${jumpYOffset.current}px, 0) scale(${finalScale}) rotate(${bodyIdleTilt}deg)`;
      }

      if (shadowRef.current) {
        if (isJumping.current) {
          const p = Math.min((now - jumpStartTime.current) / 450, 1);
          const shadowScale = 1 - Math.sin(p * Math.PI) * 0.52;
          const shadowOpacity = 0.22 * (1 - Math.sin(p * Math.PI) * 0.75);
          shadowRef.current.setAttribute("rx", String(12 * shadowScale));
          shadowRef.current.setAttribute("ry", String(3 * shadowScale));
          shadowRef.current.style.opacity = String(shadowOpacity / 0.22);
        } else {
          const breathing = 1 + Math.sin(idlePhase.current * 1.5) * 0.06;
          shadowRef.current.setAttribute("rx", String(12 * breathing));
          shadowRef.current.setAttribute("ry", "3");
          shadowRef.current.style.opacity = "1";
        }
      }

      // 8. Update cybernetic leg oscillations
      LEGS_CONFIG.forEach((leg, idx) => {
        const legEl = legRefs.current[idx];
        if (!legEl) return;

        let legAngle = leg.baseAngle;

        // Tripod Walk Gate Oscillation
        const swingDir = leg.isGroupA ? 1 : -1;
        const sideMult = leg.isRight ? -1 : 1;
        const walkSwing = Math.sin(walkPhase.current) * 15 * swingDir * sideMult;
        
        const speedWeight = Math.min(speed / 0.35, 1);
        legAngle += walkSwing * speedWeight;

        // Idle micro twitches
        const idleWeight = 1 - speedWeight;
        if (idleWeight > 0) {
          const twitch = Math.sin(idlePhase.current * 1.8 + idx * 0.5) * 2.2;
          legAngle += twitch * idleWeight;
        }

        // Crouch compact mode when sitting on hover elements
        if (sitElement.current && !releasedFromSit.current) {
          legAngle *= 0.65;
        }

        legEl.setAttribute("transform", `translate(${leg.jointX}, ${leg.jointY}) rotate(${legAngle})`);
      });

      animationFrameId = requestAnimationFrame(updatePhysics);
    };

    animationFrameId = requestAnimationFrame(updatePhysics);

    return () => {
      window.removeEventListener("resize", checkMobile);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("mouseover", handleMouseOver);

      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("touchcancel", handleTouchEnd);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div
      ref={containerRef}
      id="zexus-spider-companion"
      className="fixed top-0 left-0 w-16 h-16 pointer-events-none z-50 select-none will-change-transform"
      style={{
        transformOrigin: "center center",
        opacity: 0,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Sleek Floating Shadow (remains relative to ground layout) */}
        <ellipse
          ref={shadowRef}
          cx="50"
          cy="65"
          rx="12"
          ry="3"
          fill="rgba(10, 10, 10, 0.22)"
          className="transition-opacity duration-150"
        />

        {/* Dynamic Interactive Spider Carapace & Nodes */}
        <g ref={bodyGroupRef} style={{ transformOrigin: "50px 50px" }}>
          
          {/* Cybernetic Angular Legs (Referenced directly for rotation twitches) */}
          {LEGS_CONFIG.map((leg, idx) => (
            <g
              key={idx}
              ref={(el) => {
                legRefs.current[idx] = el;
              }}
              style={{ transformOrigin: "0px 0px" }}
            >
              {/* Sleek Joint segment */}
              <path
                d={leg.path}
                stroke="#121212"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Cyber Crimson Glowing LED Joint Dot */}
              <circle cx={leg.kneeX} cy={leg.kneeY} r="1.2" fill="#D90429" />
              {/* High-Tech Glowing Foot LED Tip */}
              <circle cx={leg.tipX} cy={leg.tipY} r="1.1" fill="#FF4B72" />
            </g>
          ))}

          {/* Main Carapace Hexagonal Body (ZEXUS angular shield branding) */}
          <path
            d="M 50 36 L 63 46 L 63 60 L 50 72 L 37 60 L 37 46 Z"
            fill="#121212"
            stroke="#0A0A0A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Crimson Glowing Core Accent */}
          <path
            d="M 50 42 L 58 49 L 58 58 L 50 66 L 42 58 L 42 49 Z"
            fill="#D90429"
            strokeWidth="0"
          />

          {/* Back Cybernetic Spine Marker */}
          <path
            d="M 50 47 L 50 59"
            stroke="#FF4B72"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Cybernetic Head Shape */}
          <path
            d="M 44 32 L 56 32 L 56 38 L 50 42 L 44 38 Z"
            fill="#121212"
            stroke="#0A0A0A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Dual Twin Crimson Sensor Eyes */}
          <circle cx="47" cy="35" r="1.3" fill="#FF4B72" />
          <circle cx="53" cy="35" r="1.3" fill="#FF4B72" />
        </g>
      </svg>
    </div>
  );
}
