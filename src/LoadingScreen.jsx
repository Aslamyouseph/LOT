import { useState, useEffect, useRef } from "react";

export default function LoadingScreen({
  randomNumber = "0000000000",
  prizeRank = 1,
  onComplete,
}) {
  const [displayDigits, setDisplayDigits] = useState(
    Array(randomNumber.length).fill(0) // Default to 0
  );

  const [timeLeft, setTimeLeft] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showingResult, setShowingResult] = useState(false);

  const digitIntervalsRef = useRef([]);
  const spinSoundRef = useRef(null);
  const heartbeatSoundRef = useRef(null);
  const hasStartedRef = useRef(false);

  const isValidCoupon = (number) => {
    return number && number !== "0000000000" && /^\d+$/.test(number);
  };

  useEffect(() => {
    if (isValidCoupon(randomNumber) && !hasStartedRef.current) {
      hasStartedRef.current = true;

      let spinTime = 30000;
      let delayTime = 30000;

      if (prizeRank === 1) {
        spinTime = 120000;
        delayTime = 30000;
      } else if (prizeRank === 2) {
        spinTime = 60000;
        delayTime = 30000;
      }

      const totalTime = spinTime + delayTime;
      setTimeLeft(totalTime / 1000);
      setIsSpinning(true);
      setShowingResult(false);

      // 🔊 Start spinner sound
      spinSoundRef.current = new Audio("/counter(1).mp3");
      spinSoundRef.current.loop = true;
      spinSoundRef.current
        .play()
        .catch((err) => console.warn("Spinner sound error:", err));

      // 🎰 Start spinning digits
      digitIntervalsRef.current = randomNumber.split("").map((_, index) => {
        return setInterval(() => {
          const randomDigit = Math.floor(Math.random() * 9) + 1;
          setDisplayDigits((prev) => {
            const updated = [...prev];
            updated[index] = randomDigit;
            return updated;
          });
        }, 75);
      });

      // ⏳ Countdown timer (for display)
      const countdownInterval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // ⛔ Stop spinner after spinTime
      const stopSpinTimeout = setTimeout(() => {
        setIsSpinning(false);

        // Stop spinner sound
        if (spinSoundRef.current) {
          spinSoundRef.current.pause();
          spinSoundRef.current.currentTime = 0;
        }

        // Stop digit spinning
        digitIntervalsRef.current.forEach(clearInterval);

        // Show final number
        setDisplayDigits(
          randomNumber.split("").map((digit) => parseInt(digit) || 0)
        );
        setShowingResult(true);

        // 🔊 Start heartbeat sound
        heartbeatSoundRef.current = new Audio("/counter(2).mp3");
        heartbeatSoundRef.current.volume = 1.0;
        heartbeatSoundRef.current.loop = true;
        heartbeatSoundRef.current
          .play()
          .catch((err) => console.warn("Heartbeat sound error:", err));
      }, spinTime);

      // ✅ Final complete timeout (after total time)
      const completeTimeout = setTimeout(() => {
        // Stop heartbeat
        if (heartbeatSoundRef.current) {
          heartbeatSoundRef.current.pause();
          heartbeatSoundRef.current.currentTime = 0;
        }

        // Call parent
        if (typeof onComplete === "function") onComplete();
      }, totalTime);

      // Cleanup
      return () => {
        digitIntervalsRef.current.forEach(clearInterval);
        clearTimeout(stopSpinTimeout);
        clearTimeout(completeTimeout);
        clearInterval(countdownInterval);

        if (spinSoundRef.current) {
          spinSoundRef.current.pause();
          spinSoundRef.current.currentTime = 0;
        }
        if (heartbeatSoundRef.current) {
          heartbeatSoundRef.current.pause();
          heartbeatSoundRef.current.currentTime = 0;
        }
      };
    }
  }, [randomNumber, prizeRank]);

  return (
    <div className="fixed inset-0 h-screen min-h-screen bg-gradient-to-br from-red-900 via-yellow-900 to-black flex flex-col items-center justify-center text-center z-50">
      <img src="/Asralogo.png" alt="ASRA Logo" className="w-55 h-45 mb-2" />
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-yellow-400 animate-pulse">
        Automobile Spare Retailers Association (2 & 3)
      </h2>

      <div className="bg-black p-4 rounded-2xl mb-6 shadow-inner flex space-x-3">
        {displayDigits.map((digit, index) => (
          <div
            key={index}
            className={`w-16 h-24 md:w-20 md:h-28 bg-gradient-to-b from-gray-800 to-black text-yellow-300 rounded-lg flex items-center justify-center text-4xl md:text-5xl font-mono font-bold shadow-[0_0_20px_gold] border-2 border-yellow-400 ${
              !isSpinning ? "animate-pulse" : ""
            }`}
          >
            {digit}
          </div>
        ))}
      </div>

      <p className="text-yellow-200 text-lg animate-bounce">
        {timeLeft > 0 ? (
          `Spinning... Good Luck! (${String(Math.floor(timeLeft / 60)).padStart(
            2,
            "0"
          )}:${String(timeLeft % 60).padStart(2, "0")})`
        ) : (
          <span className="text-green-400 font-bold text-xxl animate-pulse">
            🎉The moment of glory is just seconds away... 🎉
          </span>
        )}
      </p>
    </div>
  );
}
