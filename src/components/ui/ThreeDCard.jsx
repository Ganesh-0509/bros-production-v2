import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function ThreeDCard({ children, className = "", accentColor = "#F59E0B" }) {
  const cardRef = useRef(null);
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const maxTilt = 15; // Max 15 degrees 3D rotation per PDF spec

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const dx = x - centerX;
    const dy = y - centerY;

    const rotateX = (-dy / centerY) * maxTilt;
    const rotateY = (dx / centerX) * maxTilt;

    setRotX(rotateX);
    setRotY(rotateY);
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => setHovered(true);

  const handleMouseLeave = () => {
    setHovered(false);
    setRotX(0);
    setRotY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: rotX,
        rotateY: rotY,
        scale: hovered ? 1.02 : 1,
      }}
      // Physics Spring parameters from refactor.pdf Page 6: k=300, c=30, m=1.0
      transition={{ type: "spring", stiffness: 300, damping: 30, mass: 1.0 }}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative overflow-hidden rounded-2xl glass-md transition-shadow duration-300 ${
        hovered ? "shadow-2xl border-white/20" : ""
      } ${className}`}
    >
      {/* Dynamic Cursor Spotlight Radial Layer (refactor.pdf Page 7) */}
      {hovered && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${accentColor}25, transparent 80%)`,
          }}
        />
      )}
      <div
        style={{ transform: hovered ? "translateZ(24px)" : "translateZ(0px)" }}
        className="transition-transform duration-300 relative z-20 h-full"
      >
        {children}
      </div>
    </motion.div>
  );
}
