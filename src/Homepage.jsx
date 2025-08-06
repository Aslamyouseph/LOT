import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  const prizes = [
    { name: "Luxury Car", image: "/carimage.png" },
    { name: "Refrigerator", image: "/fridge.png" },
    { name: "Smartphone", image: "/phone.png" },
    { name: "Scooter", image: "/scooterImage.png" },
    { name: "Tour Packages", image: "/tour-packages.jpg" },
    { name: "Smart TV", image: "/TV.webp" },
    { name: "Washing Machine", image: "/WashingMechine.png" },
    { name: "Smart Watch", image: "/watch-removebg.png" },
  ];

  const goToApp = () => {
    navigate("/LotApp");
  };

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 overflow-hidden">
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            <div className="w-2 h-2 bg-yellow-300 rounded-full opacity-60"></div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            <div className="w-2 h-2 bg-yellow-300 rounded-full opacity-60"></div>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-20px) rotate(120deg); }
            66% { transform: translateY(10px) rotate(240deg); }
          }
          @keyframes slideInDown {
            from { transform: translateY(-100px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          @keyframes slideInUp {
            from { transform: translateY(100px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px #ffd700, 0 0 40px #ffd700, 0 0 60px #ffd700; }
            50% { box-shadow: 0 0 10px #ffd700, 0 0 20px #ffd700, 0 0 30px #ffd700; }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }
          .animate-slideInDown { animation: slideInDown 1s ease-out; }
          .animate-slideInUp { animation: slideInUp 1s ease-out; }
          .animate-glow { animation: glow 2s ease-in-out infinite; }
        `}
      </style>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header
          className={`text-center py-8 ${
            isLoaded ? "animate-slideInDown" : "opacity-0"
          }`}
        >
          <div className="flex items-center justify-center space-x-6 mb-4">
            <img
              src="/Asralogo.png"
              alt="ASRA Logo"
              className="w-20 h-20 drop-shadow-2xl animate-glow  rounded-xl"
            />
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-600 drop-shadow-lg">
              Automobile Spare Retailers Association (2 & 3)
            </h1>
          </div>
        </header>

        {/* Prizes Grid */}
        <main className="flex-1 px-4 py-8 -mt-9">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {prizes.map((prize, index) => (
              <div
                key={index}
                className={`bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110 hover:shadow-2xl ${
                  isLoaded ? "animate-slideInUp" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={prize.image}
                  alt={prize.name}
                  className="w-full h-32 object-contain mb-3"
                />
                <h4 className="text-white font-semibold text-lg text-center">
                  {prize.name}
                </h4>
              </div>
            ))}
          </div>
        </main>

        {/* Call to Action */}
        <footer
          className={`text-center pb-12 ${
            isLoaded ? "animate-slideInUp" : "opacity-0"
          }`}
        >
          <button
            onClick={goToApp}
            className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-black font-black text-xl rounded-full shadow-2xl hover:shadow-yellow-500/50 transform hover:scale-110 transition-all duration-300 animate-glow"
          >
            <span className="relative z-10">🎲 START 🎲</span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </footer>
      </div>
    </div>
  );
}
