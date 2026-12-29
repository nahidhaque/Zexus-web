import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function MouseGlow() {
  const [isMounted, setIsMounted] = useState(false);
  
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const springConfig = { damping: 40, stiffness: 200, mass: 0.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    setIsMounted(true);
    
    const checkMobile = () => {
      const mobile = window.innerWidth < 768 || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setIsMobile(mobile);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return;
      mouseX.set(e.clientX - 250); // Offset by half of glow width (500px)
      mouseY.set(e.clientY - 250);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  if (!isMounted) return null;

  return (
    <>
      {/* Top glowing radial gradients that track the cursor - hidden on mobile */}
      {!isMobile && (
        <>
          <motion.div
            id="mouse-glow-red-primary"
            className="pointer-events-none fixed inset-0 z-10 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(217,4,41,0.06)_0%,rgba(217,4,41,0)_70%)]"
            style={{
              x: glowX,
              y: glowY,
            }}
          />
          <motion.div
            id="mouse-glow-red-secondary"
            className="pointer-events-none fixed inset-0 z-10 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(217,4,41,0.04)_0%,rgba(217,4,41,0)_70%)]"
            style={{
              x: glowX,
              y: glowY,
            }}
          />
        </>
      )}
      
      {/* Dynamic ambient fixed glows - scaled down on mobile for lighter compositor filter load */}
      <div className="absolute top-[20%] left-[-10%] w-[260px] h-[260px] md:w-[600px] md:h-[600px] rounded-full bg-[#D90429]/3 blur-[50px] md:blur-[130px] pointer-events-none z-0" />
      <div className="absolute top-[60%] right-[-10%] w-[260px] h-[260px] md:w-[600px] md:h-[600px] rounded-full bg-[#D90429]/3 blur-[50px] md:blur-[130px] pointer-events-none z-0" />
    </>
  );
}
