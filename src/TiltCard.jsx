import React, { useRef } from "react";

// Carte qui s'incline en 3D selon la position de la souris (appareils avec souris uniquement)
const TiltCard = ({ className = "", children }) => {
  const ref = useRef(null);

  const canTilt = () =>
    window.matchMedia &&
    window.matchMedia("(hover: hover)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (event) => {
    if (!canTilt()) return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transition = "transform 0.1s ease-out, box-shadow 0.3s ease";
    el.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(1)}deg) rotateY(${(x * 9).toFixed(1)}deg) translateY(-8px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    el.style.transition = "";
    el.style.transform = "";
  };

  return (
    <div ref={ref} className={className} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
};

export default TiltCard;
