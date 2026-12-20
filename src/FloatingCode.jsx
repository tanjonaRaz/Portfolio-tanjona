import React, { useEffect, useRef } from "react";

const GLYPHS = [
  { text: "</>", pos: "fc-p1", tone: "", k: 38, flip: true },
  { text: "{ }", pos: "fc-p2", tone: "fc-violet", k: -26 },
  { text: "=>", pos: "fc-p3", tone: "fc-pink", k: 22 },
  { text: "[ ]", pos: "fc-p4 fc-hide-sm", tone: "fc-violet", k: -34 },
  { text: "( )", pos: "fc-p5", tone: "", k: 30 },
  { text: "01", pos: "fc-p6", tone: "fc-pink", k: -18 },
  { text: "#", pos: "fc-p7 fc-hide-sm", tone: "", k: 28 },
];

const SPARKS = [
  { left: "52%", top: "10%", delay: 0 },
  { left: "63%", top: "34%", delay: 0.8 },
  { left: "74%", top: "8%", delay: 1.6 },
  { left: "90%", top: "44%", delay: 0.4 },
  { left: "58%", top: "78%", delay: 2.1 },
  { left: "82%", top: "86%", delay: 1.2 },
  { left: "95%", top: "20%", delay: 2.6 },
  { left: "44%", top: "62%", delay: 1.9 },
];

// Décor en CSS pur : symboles de code et petits losanges lumineux, avec léger effet de profondeur à la souris
const FloatingCode = () => {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !window.matchMedia) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        layer.style.setProperty("--mx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
        layer.style.setProperty("--my", (event.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fc-layer" ref={layerRef} aria-hidden="true">
      {GLYPHS.map((glyph) => (
        <div key={glyph.text} className={`fc-item ${glyph.pos}`} style={{ "--k": glyph.k }}>
          <span className={`fc-glyph ${glyph.tone} ${glyph.flip ? "fc-flip" : ""}`}>{glyph.text}</span>
        </div>
      ))}

      {SPARKS.map((spark, index) => (
        <div key={index} className="fc-item" style={{ left: spark.left, top: spark.top, "--k": 14 }}>
          <span className="fc-spark" style={{ animationDelay: `${spark.delay}s` }} />
        </div>
      ))}
    </div>
  );
};

export default FloatingCode;
