import { useEffect, useState } from "react";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    // Establece la fecha objetivo
    const target = new Date("May 26, 2026 00:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      // Si la cuenta regresiva termina
      if (distance <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      // Cálculos de tiempo
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Actualiza el estado (¡AQUÍ ESTÁ LA MAGIA!)
      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    // Limpia el intervalo cuando el componente se desmonta
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-wrap gap-4 md:gap-6 justify-center text-center">
        {Object.entries(timeLeft).map(([key, value]) => (
          <div
            key={key}
            className="relative bg-white/10 rounded-2xl px-6 py-5 md:px-10 md:py-8 shadow-[0_0_25px_rgba(255,255,255,0.15)] backdrop-blur-md
                       hover:scale-105 transition-all duration-300"
          >
            <div className="text-5xl md:text-7xl font-bold text-pink-300 drop-shadow-lg font-mono animate-pulse">
              {value}
            </div>
            <div className="uppercase text-xs md:text-sm mt-2 text-blue-200 tracking-wider">
              {key}
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl border border-white/20 animate-pulse"></div>
          </div>
        ))}
      </div>

      <div className="mt-8 h-1 w-3/4 max-w-lg bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 rounded-full animate-pulse"></div>
 </div>
  );
}