const OfferStrip = () => {
  const offerText =
    "🔥 LIMITED TIME OFFER — GET 30% OFF ON SELECTED TOURS • BOOK NOW";

  return (
    <div className="w-full h-10 bg-slate-950/80 backdrop-blur-md text-amber-300 border-b border-amber-500/20 flex items-center overflow-hidden whitespace-nowrap shadow-xs">
      <div className="flex w-max animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
        <span className="pr-20 text-xs sm:text-sm font-semibold tracking-wider flex items-center gap-2">
          <span>✨</span> {offerText}
        </span>

        <span className="pr-20 text-xs sm:text-sm font-semibold tracking-wider flex items-center gap-2">
          <span>✨</span> {offerText}
        </span>

        <span className="pr-20 text-xs sm:text-sm font-semibold tracking-wider flex items-center gap-2">
          <span>✨</span> {offerText}
        </span>
      </div>

      <style>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </div>
  );
};

export default OfferStrip;