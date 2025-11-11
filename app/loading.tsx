export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#FFF7F0]/95 backdrop-blur-md z-[100] flex items-center justify-center">
      <div className="relative">
        <div className="w-20 h-20 bg-white border-4 border-black rounded-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] animate-[spin_1s_linear_infinite]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-[#FF5A5F] rounded-full border-2 border-black" />
          </div>
        </div>
        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#4ECDC4] rounded-2xl border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] animate-[pulse_2s_ease-in-out_infinite]" />
      </div>
    </div>
  );
} 