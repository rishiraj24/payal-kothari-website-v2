"use client";

import { useEffect } from "react";

/**
 * Wraps a page's content. Clears the "leaving" state left by NavLink on the
 * previous page so this page's own fade-in (the .pk-page keyframe in
 * globals.css) plays cleanly.
 */
export default function PageFade({ children }) {
  useEffect(() => {
    document.documentElement.classList.remove("pk-leaving");
  }, []);

  return <div className="pk-page">{children}</div>;
}
