"use client";

import { useEffect } from "react";

export function TravelpayoutsScript() {
  useEffect(() => {
    // Prevent duplicate injection
    if (document.getElementById("travelpayouts-em-script")) return;

    const script = document.createElement("script");
    script.id = "travelpayouts-em-script";
    script.async = true;
    script.src = "https://tp-em.com/NTQzMTE4.js?t=543118";
    script.setAttribute("nowprocket", "");
    script.setAttribute("data-noptimize", "1");
    script.setAttribute("data-cfasync", "false");
    script.setAttribute("data-wpfc-render", "false");
    script.setAttribute("seraph-accel-crit", "1");
    script.setAttribute("data-no-defer", "1");

    document.head.appendChild(script);
  }, []);

  return null;
}
