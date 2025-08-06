import { useEffect, useState, useRef } from "react";
import Confetti from "react-confetti";

export default function WinnerModal({
  winner,
  randomNumber,
  prizeName,
  onClose,
}) {
  const [showConfetti, setShowConfetti] = useState(true);
  const [blast, setBlast] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const soundRef = useRef(null); // 👈 Reference for popper sound

  // Play popper sound on mount
  useEffect(() => {
    if (winner) {
      soundRef.current = new Audio("/popper.mp3");
      soundRef.current
        .play()
        .catch((err) => console.warn("Sound play failed:", err));
    }

    // Optional cleanup (stop the sound if needed)
    return () => {
      if (soundRef.current) {
        soundRef.current.pause();
        soundRef.current.currentTime = 0;
      }
    };
  }, [winner]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Stop confetti & blast after 10 sec
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
      setBlast(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  if (!winner) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-purple-900/90 via-black/80 to-blue-900/90 backdrop-blur-sm z-50 h-screen min-h-screen">
      {/* Confetti */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={600}
          gravity={0.3}
          recycle={false}
        />
      )}

      {/* Party blast emojis */}
      {blast && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {[...Array(50)].map((_, i) => (
            <span
              key={i}
              className="absolute text-4xl animate-pop-blast"
              style={{
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) rotate(${
                  Math.random() * 360
                }deg)`,
                animationDelay: `${Math.random() * 0.3}s`,
              }}
            >
              🎉
            </span>
          ))}
        </div>
      )}

      {/* Winner Info Box */}
      <div className="bg-gradient-to-br from-purple-800 via-purple-700 to-indigo-900 text-white rounded-2xl p-6 max-w-lg w-full text-center shadow-2xl border-4 border-yellow-300 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl"
        >
          ✖
        </button>

        <h2 className="text-3xl font-extrabold text-yellow-400 mb-4 drop-shadow-lg">
          🎉 WINNER 🎉
        </h2>

        <h1 className="text-5xl text-green-300 font-extrabold my-6 tracking-widest drop-shadow-lg">
          {winner.CoupenNo}
        </h1>

        {/* Customer Details */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-4 rounded-lg mb-4 shadow-md">
          <p className="text-3xl font-extrabold text-yellow-300 mb-2 drop-shadow-md">
            {winner.CustomerName}
          </p>
          <p className="text-xl font-semibold text-green-400 mb-1">
            {winner.CustomerMobile}
          </p>
          <p className="text-sm text-gray-300">Coupon no: {winner.CoupenNo}</p>
          <p className="text-sm text-gray-300">Book No: {winner.BookNo}</p>
        </div>

        {/* Dealer Info */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-4 rounded-lg mb-4 shadow-md text-sm">
          <h2 className="text-3xl font-bold text-green-300">Dealer</h2>
          <p className="text-xl font-bold text-yellow-300">{winner.Dealer}</p>
          <p className="text-gray-300 mb-1">{winner.Dealer_Address}</p>
          <p className="text-gray-300">District: {winner.District}</p>
        </div>

        <p className="text-sm text-purple-300 mb-3">🎉 Congratulations 🎉</p>

        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-2 px-6 rounded-lg text-lg shadow-lg hover:scale-105 transition-transform duration-200"
        >
          Close
        </button>
      </div>

      {/* Blast Animation */}
      <style>{`
        @keyframes popBlast {
          0% { transform: scale(0) translate(-50%, -50%) rotate(0deg); opacity: 1; }
          100% { transform: scale(3) translate(-50%, -50%) rotate(720deg); opacity: 0; }
        }
        .animate-pop-blast {
          animation: popBlast 0.9s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
