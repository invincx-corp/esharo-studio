import React from "react";

function HandDrawnUnderline({ color }: { color: string }) {
  return (
    <svg height="12" width="110" className="absolute left-0 -bottom-2" style={{ zIndex: 1 }}>
      <path d="M5 10 Q 55 2 105 10" stroke={color} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function PhilosophySection() {
  return (
    <section className="w-full py-12 sm:py-20 bg-[#FFF7F0] relative overflow-hidden">
      {/* Playful floating elements */}
      <div className="absolute top-4 left-8 w-14 sm:w-20 h-14 sm:h-20 bg-[#FFD93D] rounded-[40%_60%_60%_40%/60%_40%_60%_40%] border-2 sm:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 rotate-6 z-0" />
      <div className="absolute bottom-8 right-8 sm:right-16 w-20 sm:w-28 h-12 sm:h-16 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-2 sm:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] opacity-30 -rotate-3 z-0" />
      <div className="absolute top-1/2 left-1/2 w-12 sm:w-16 h-12 sm:h-16 bg-[#FF5A5F] rounded-full border-2 sm:border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] sm:shadow-[6px_6px_0_0_rgba(0,0,0,1)] opacity-20 -translate-x-1/2 -translate-y-1/2 z-0" />
      <div className="absolute top-1/4 right-1/4 w-8 sm:w-10 h-8 sm:h-10 bg-[#FFD93D] rounded-full border-2 sm:border-4 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] opacity-20 z-0" />
      <div className="absolute bottom-1/3 left-1/4 w-10 sm:w-14 h-6 sm:h-8 bg-[#4ECDC4] rounded-[60%_40%_40%_60%/40%_60%_40%_60%] border-2 sm:border-4 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:shadow-[4px_4px_0_0_rgba(0,0,0,1)] opacity-20 z-0" />
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 sm:gap-12 px-3 sm:px-6 md:px-8 relative z-10">
        {/* Left Side */}
        <div className="flex-1 flex flex-col justify-center items-start space-y-3 sm:space-y-4 bg-white border-3 sm:border-4 border-black rounded-2xl sm:rounded-[2.5rem_1.5rem_2.5rem_1.5rem] shadow-[6px_6px_0_0_rgba(0,0,0,1)] sm:shadow-[10px_10px_0_0_rgba(0,0,0,1)] p-4 xs:p-6 sm:p-10 transition-transform hover:-rotate-1 sm:hover:-rotate-2 hover:scale-[1.02] sm:hover:scale-105 hover:shadow-[10px_10px_0_0_rgba(0,0,0,1)] sm:hover:shadow-[16px_16px_0_0_rgba(0,0,0,1)] duration-200 cursor-pointer relative group">
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-black mb-1 sm:mb-2 relative inline-block break-words">
            Not Just Clothes. A Movement.
            <span className="relative block h-4">
              <HandDrawnUnderline color="#FFD93D" />
            </span>
          </h2>
          <p className="text-xs xs:text-sm sm:text-base md:text-xl font-bold text-black/90">
            At Esharo, we take two of the most iconic staples — hoodies and cargos — and reimagine them into something timeless, bold, and unapologetically stylish.<br className="hidden xs:inline" />
            {" "}Because real life doesn't fit neatly into summer, winter, or rain — and neither should your wardrobe.
          </p>
        </div>
        {/* Right Side */}
        <div className="flex-1 flex flex-col justify-center items-start space-y-3 sm:space-y-4 bg-white border-3 sm:border-4 border-black rounded-2xl sm:rounded-[1.5rem_2.5rem_1.5rem_2.5rem] shadow-[6px_6px_0_0_rgba(0,0,0,1)] md:shadow-[-10px_10px_0_0_rgba(0,0,0,1)] p-4 xs:p-6 sm:p-10 transition-transform hover:rotate-1 sm:hover:rotate-2 hover:scale-[1.02] sm:hover:scale-105 hover:shadow-[10px_10px_0_0_rgba(0,0,0,1)] md:hover:shadow-[-16px_16px_0_0_rgba(0,0,0,1)] duration-200 cursor-pointer relative group">
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-black mb-1 sm:mb-2 relative inline-block break-words">
            Built for Every Body
            <span className="relative block h-4">
              <HandDrawnUnderline color="#4ECDC4" />
            </span>
          </h2>
          <p className="text-xs xs:text-sm sm:text-base md:text-xl font-bold text-black/90">
            Every piece is unisex.<br />
            Every hoodie styles seamlessly with every cargo.<br />
            Every look is made to move, breathe, and evolve — just like you.
          </p>
        </div>
      </div>
    </section>
  );
}
