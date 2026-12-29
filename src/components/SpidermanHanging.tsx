import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

export default function SpidermanHanging() {
  const { scrollYProgress } = useScroll();
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Set mounted state and listen to window resize to handle mobile responsiveness dynamically
  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Map scrollYProgress to web length and character translation to descend all the way to the bottom of the site
  const webLength = useTransform(scrollYProgress, [0, 1], [195, 620]);
  const characterY = useTransform(scrollYProgress, [0, 1], [0, 425]);

  // Spring animations for standard high-fidelity physics feel
  const smoothWebY2 = useSpring(webLength, { damping: 22, stiffness: 85 });
  const smoothCharacterY = useSpring(characterY, { damping: 22, stiffness: 85 });

  if (!isMounted) return null;

  return (
    <motion.div
      id="spiderman-hanging-root"
      className="fixed top-0 right-[-110px] sm:right-[1%] md:right-[2%] lg:right-[2.5%] h-screen w-auto pointer-events-none z-40 select-none"
      style={{ 
        transformOrigin: "top center",
      }}
      animate={{
        rotate: [-2.5, 2.5, -2.5],
      }}
      transition={{
        rotate: {
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      <svg
        viewBox="0 0 300 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-auto h-full drop-shadow-[6px_6px_0px_rgba(10,10,10,0.12)] hover:drop-shadow-[9px_9px_0px_rgba(217,4,41,0.2)] transition-all duration-500"
      >
        {/* Core web line starting from the top ceiling of the viewport */}
        <motion.line
          x1="150"
          y1="0"
          x2="150"
          y2={smoothWebY2}
          stroke="#0A0A0A"
          strokeWidth={isMobile ? "0.6" : "3"}
          strokeLinecap="round"
        />

        {/* Hand-drawn organic web curly detail lines to replicate the sketch aesthetic at the top anchor */}
        <path
          d="M 150 15 C 144 25, 144 35, 150 45 C 156 55, 156 65, 150 75 C 144 85, 144 95, 150 105 C 156 115, 156 125, 150 135 C 144 145, 144 155, 150 165 C 156 175, 156 185, 150 195"
          stroke="#0A0A0A"
          strokeWidth={isMobile ? "0.3" : "1.5"}
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M 150 5 C 154 12, 154 20, 150 28 C 146 36, 146 44, 150 52 C 154 60, 154 68, 150 76 C 146 84, 146 92, 150 100 C 154 108, 154 116, 150 124 C 146 132, 146 140, 150 148 C 154 156, 154 164, 150 172 C 146 180, 146 188, 150 195"
          stroke="#0A0A0A"
          strokeWidth={isMobile ? "0.15" : "1"}
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />

        {/* --- SPIDERMAN CHARACTER & HEART CONTAINER (Translated smoothly on scroll) --- */}
        <motion.g 
          id="spiderman-character-group"
          style={{ y: smoothCharacterY }}
          transform={isMobile ? "translate(150, 180) scale(0.08) translate(-150, -180)" : "translate(150, 180) scale(1) translate(-150, -180)"}
        >
          {/* --- SPIDERMAN CHARACTER --- */}
          <g id="spiderman-body" className="pointer-events-auto cursor-pointer">
            {/* 1. Legs and Hips (Wrapped around the web at the top of the body segment) */}
            {/* Blue thighs */}
            <path
              d="M 125 150 C 110 115, 132 100, 143 115 C 146 120, 145 135, 144 148"
              fill="#0284C7"
              stroke="#0A0A0A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 175 150 C 190 115, 168 100, 157 115 C 154 120, 155 135, 156 148"
              fill="#0284C7"
              stroke="#0A0A0A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            {/* Red boots / feet clutching the web */}
            <path
              d="M 143 115 C 144 105, 149 105, 149 113"
              fill="#D90429"
              stroke="#0A0A0A"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M 157 115 C 156 105, 151 105, 151 113"
              fill="#D90429"
              stroke="#0A0A0A"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* 2. Torso (Curled up, red center and blue sides) */}
            <path
              d="M 125 150 C 122 175, 130 195, 150 198 C 170 195, 178 175, 175 150 Z"
              fill="#D90429"
              stroke="#0A0A0A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            
            {/* Torso blue side panels */}
            <path
              d="M 125 150 C 123 162, 126 178, 134 186 C 131 176, 128 162, 125 150 Z"
              fill="#0284C7"
              stroke="#0A0A0A"
              strokeWidth="2.5"
            />
            <path
              d="M 175 150 C 177 162, 174 178, 166 186 C 169 176, 172 162, 175 150 Z"
              fill="#0284C7"
              stroke="#0A0A0A"
              strokeWidth="2.5"
            />

            {/* Small black spider logo on chest */}
            <path
              d="M 150 166 L 150 178 M 150 172 L 145 170 M 150 172 L 155 170 M 150 175 L 144 176 M 150 175 L 156 176 M 150 169 L 146 166 M 150 169 L 154 166"
              stroke="#0A0A0A"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* 3. Arms holding the web line */}
            {/* Blue arms with red shoulders/gloves */}
            <path
              d="M 125 155 C 115 162, 115 175, 130 185 C 135 188, 142 184, 144 180"
              fill="#0284C7"
              stroke="#0A0A0A"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M 175 155 C 185 162, 185 175, 170 185 C 165 188, 158 184, 156 180"
              fill="#0284C7"
              stroke="#0A0A0A"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Red hands/gloves holding the web line in front of chest */}
            <circle
              cx="144"
              cy="180"
              r="8"
              fill="#D90429"
              stroke="#0A0A0A"
              strokeWidth="3"
            />
            <circle
              cx="156"
              cy="180"
              r="8"
              fill="#D90429"
              stroke="#0A0A0A"
              strokeWidth="3"
            />

            {/* 4. Mask/Head (Upside down, chin pointing down towards floor) */}
            {/* Head base shape: inverted rounded teardrop (chibi proportions) */}
            <path
              d="M 110 215 C 105 255, 130 282, 150 284 C 170 282, 195 255, 190 215 C 188 195, 112 195, 110 215 Z"
              fill="#D90429"
              stroke="#0A0A0A"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Web patterns on head */}
            {/* Radiating lines from the nose bridge */}
            <line x1="150" y1="242" x2="150" y2="198" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="150" y1="242" x2="150" y2="284" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="150" y1="242" x2="110" y2="215" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="150" y1="242" x2="190" y2="215" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="150" y1="242" x2="120" y2="265" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="150" y1="242" x2="180" y2="265" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="150" y1="242" x2="114" y2="242" stroke="#0A0A0A" strokeWidth="1.5" />
            <line x1="150" y1="242" x2="186" y2="242" stroke="#0A0A0A" strokeWidth="1.5" />

            {/* Curved web arcs */}
            {/* Inner ring */}
            <path d="M 135 228 A 20 20 0 0 1 165 228" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M 135 256 A 20 20 0 0 0 165 256" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M 130 242 A 20 20 0 0 1 135 228" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M 170 242 A 20 20 0 0 0 165 228" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />

            {/* Outer ring */}
            <path d="M 122 215 A 35 35 0 0 1 178 215" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M 122 268 A 35 35 0 0 0 178 268" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M 116 242 A 35 35 0 0 1 122 215" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />
            <path d="M 184 242 A 35 35 0 0 0 178 215" fill="none" stroke="#0A0A0A" strokeWidth="1.5" />

            {/* Outer boundary ring */}
            <path d="M 112 210 A 45 45 0 0 1 188 210" fill="none" stroke="#0A0A0A" strokeWidth="1" opacity="0.8" />
            <path d="M 116 274 A 45 45 0 0 0 184 274" fill="none" stroke="#0A0A0A" strokeWidth="1" opacity="0.8" />

            {/* Big expressive white eyes with a premium thick black borders */}
            {/* Left Eye */}
            <path
              d="M 113 236 C 111 248, 118 262, 126 264 C 134 266, 142 254, 144 246 C 134 246, 122 242, 113 236 Z"
              fill="#FFFFFF"
              stroke="#0A0A0A"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Right Eye */}
            <path
              d="M 187 236 C 189 248, 182 262, 174 264 C 166 266, 158 254, 156 246 C 166 246, 178 242, 187 236 Z"
              fill="#FFFFFF"
              stroke="#0A0A0A"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </g>

          {/* --- DYNAMIC HEART --- */}
          <motion.g
            id="spiderman-heart"
            className="pointer-events-auto cursor-pointer"
            animate={{
              scale: [1, 1.15, 1, 1.15, 1],
              rotate: [-2, 2, -2, 2, -2],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.25 }}
          >
            {/* Heart container translated to the right, matching the poster's cute layout */}
            <path
              d="M 12 21.35 L 10.55 20.03 C 5.4 15.36 2 12.28 2 8.5 C 2 5.42 4.42 3 7.5 3 C 9.24 3 10.91 3.81 12 5.09 C 13.09 3.81 14.76 3 16.5 3 C 19.58 3 22 5.42 22 8.5 C 22 12.28 18.6 15.36 13.45 20.03 L 12 21.35 Z"
              fill="#FF4B72"
              stroke="#0A0A0A"
              strokeWidth="2.5"
              strokeLinejoin="round"
              transform="translate(215, 215) scale(1.6)"
            />
            {/* Inner highlight in heart for luxury cartoon depth */}
            <path
              d="M 6 6 A 2 2 0 0 1 8 4"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              transform="translate(215, 215) scale(1.6)"
            />
          </motion.g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
