import React, { useState, useEffect, useCallback } from "react";

const KEY = "introSeen";
const DURATION = 4500;

// L'intro ne se joue qu'une fois par visite, et jamais si l'appareil demande moins d'animations
const shouldShow = () => {
  try {
    if (window.sessionStorage.getItem(KEY)) return false;
  } catch {
    /* navigation privée : on continue */
  }
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return true;
};

const Intro = ({ skipLabel }) => {
  const [visible, setVisible] = useState(shouldShow);

  const close = useCallback(() => {
    try {
      window.sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignoré */
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(close, DURATION);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [visible, close]);

  if (!visible) return null;

  return (
    <div className="intro-overlay" aria-hidden="true">
      <div className="intro-zoom">
        <div className="intro-scene">
          <div className="intro-sway">
            <div className="intro-laptop">
              <div className="intro-lid">
                <div className="intro-layer intro-code">
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <i key={n} style={{ animationDelay: `${1.75 + n * 0.15}s` }} />
                  ))}
                </div>
                <div className="intro-layer intro-logo">
                  <div className="intro-logo-circle">TR</div>
                  <div className="intro-logo-name">Tanjona.R</div>
                </div>
              </div>
              <div className="intro-base" />
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="intro-skip" onClick={close}>
        {skipLabel}
      </button>
    </div>
  );
};

export default Intro;
