import React from "react";

export default function Loading() {
  return (
    <div
      role="progressbar"
      aria-label="Page loading"
      className="fixed top-0 left-0 right-0 z-[99999] h-[3.5px] pointer-events-none overflow-hidden bg-orange-500/10"
    >
      <div className="h-full w-full bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 shadow-[0_0_12px_#f97316,0_0_4px_#ea580c] animate-top-progress" />
    </div>
  );
}
