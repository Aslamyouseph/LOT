import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import LoadingScreen from "./LoadingScreen";
import WinnerModal from "./WinnerModal";
import { APIURL } from "../config";
import { useNavigate } from "react-router-dom";

export default function LotteryApp() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [randomNumber, setRandomNumber] = useState("0000000000");
  const [winner, setWinner] = useState(null);
  const [error, setError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [currentPrizeRank, setCurrentPrizeRank] = useState(1);
  const [disabledButtons, setDisabledButtons] = useState({});
  const [buttonCouponNumbers, setButtonCouponNumbers] = useState({});
  const [reportConfirmation, setReportConfirmation] = useState(false);

  const handleOpenReport = () => setReportConfirmation(true);
  const handleReportConfirmYes = () => {
    setReportConfirmation(false);
    navigate("/ReportApp");
  };
  const handleReportConfirmNo = () => setReportConfirmation(false);

  const cards = [
    { id: 1, buttons: 1, title: "First Prize" },
    { id: 2, buttons: 1, title: "Second Prize" },
    { id: 3, buttons: 5, title: "Third Prize" },
    { id: 4, buttons: 5, title: "Fourth Prize" },
    { id: 5, buttons: 5, title: "Fifth Prize" },
    { id: 6, buttons: 3, title: "Sixth Prize" },
    { id: 7, buttons: 10, title: "Seventh Prize" },
    { id: 8, buttons: 10, title: "Eighth Prize" },
  ];

  // Fetch disabled buttons based on winner API
  useEffect(() => {
    const fetchDisabledButtonsFromWinners = async () => {
      try {
        // setLoading(true);
        const res = await fetch(`${APIURL}/GetPrizeWinnersList`);
        const data = await res.json();

        const prizeCountMap = {}; // prizeNum: count
        const disabledMap = {};
        const couponMap = {};

        data.forEach((winner) => {
          const prizeNum = winner.PrizeNum;
          const coupon =
            winner.CoupenNo ||
            winner.CouponNumber ||
            winner.couponNumber ||
            winner.number ||
            "0000000000";

          if (!prizeCountMap[prizeNum]) prizeCountMap[prizeNum] = 0;

          const drawIndex = prizeCountMap[prizeNum];
          const btnKey = `${prizeNum}-${drawIndex}`;

          disabledMap[btnKey] = true;
          couponMap[btnKey] = coupon;

          prizeCountMap[prizeNum]++;
        });

        setDisabledButtons(disabledMap);
        setButtonCouponNumbers(couponMap);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load winner data", err);
        setLoading(false);
      }
    };

    fetchDisabledButtonsFromWinners();
  }, []);

  const handleButtonClick = (cardId, btnIndex) => {
    setCurrentPrizeRank(cardId);
    setConfirmation({ cardId, btnIndex });
  };

  const runLottery = async (cardId, btnIndex) => {
    const btnKey = `${cardId}-${btnIndex}`;
    if (disabledButtons[btnKey]) return;

    setDisabledButtons((prev) => ({ ...prev, [btnKey]: true }));
    setShowModal(false);
    setError(null);
    setRandomNumber("0000000000"); // Reset initially
    setWinner(null);
    setLoading(true); // Show spinner immediately

    const rank = cardId;

    try {
      const response = await fetch(
        `${APIURL}/GetPrizeCouponByRank?Rank=${rank}`
      );
      if (!response.ok) throw new Error("Failed to fetch prize coupon");
      const data = await response.json();
      const winnerData = Array.isArray(data) ? data[0] : data;

      const couponNo =
        winnerData.CoupenNo ||
        winnerData.couponNumber ||
        winnerData.CouponNumber ||
        winnerData.number ||
        "0000000000";

      // Set actual coupon number and winner immediately
      setRandomNumber(couponNo);
      setWinner(winnerData);

      // Store it for the button view
      setButtonCouponNumbers((prev) => ({
        ...prev,
        [btnKey]: couponNo,
      }));

      // Spinner continues; will auto-close in LoadingScreen via onComplete
    } catch (err) {
      setError("Error fetching prize coupon. Please try again.");
      setLoading(false);
    }
  };

  const handleConfirmYes = () => {
    if (confirmation) {
      runLottery(confirmation.cardId, confirmation.btnIndex);
      setConfirmation(null);
    }
  };

  const handleConfirmNo = () => setConfirmation(null);

  const handleModalClose = () => {
    setShowModal(false);
    setWinner(null);
    setRandomNumber("0000000000");
  };

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-blue-700 via-purple-700 to-pink-600 text-white flex flex-col items-center space-y-10">
      <div className="flex items-center justify-center mb-10">
        <img src="/Asralogo.png" alt="ASRA Logo" className="w-22 h-20 mr-4" />
        <h1 className="text-5xl font-extrabold text-center text-yellow-300 drop-shadow-lg">
          Automobile Spare Retailers Association (2 & 3)
        </h1>
      </div>

      {error && (
        <div className="bg-red-500 text-white px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}

      {cards.map((card) => (
        <div
          key={card.id}
          className="w-full max-w-6xl bg-white/10 backdrop-blur-md rounded-3xl p-10 shadow-xl flex flex-col items-center border border-white/20 hover:scale-105 transition-transform duration-300"
        >
          <h2 className="text-3xl font-bold mb-6 text-yellow-300 drop-shadow">
            {card.title}
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[...Array(card.buttons)].map((_, btnIndex) => {
              const btnKey = `${card.id}-${btnIndex}`;
              const isDisabled = disabledButtons[btnKey];
              return (
                <button
                  key={btnKey}
                  onClick={() => handleButtonClick(card.id, btnIndex)}
                  disabled={isDisabled || loading}
                  className={`py-4 px-8 min-w-[150px] text-lg rounded-xl font-bold transition-all duration-300 transform ${
                    isDisabled
                      ? "bg-gray-400 text-gray-800 cursor-not-allowed"
                      : "bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:scale-110 hover:shadow-lg"
                  }`}
                >
                  {isDisabled ? (
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-red-600 font-bold mb-1">
                        WINNER
                      </span>
                      <span>{buttonCouponNumbers[btnKey] || "Clicked"}</span>
                    </div>
                  ) : (
                    `Draw ${btnIndex + 1}`
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {loading && (
        <LoadingScreen
          randomNumber={randomNumber}
          prizeRank={currentPrizeRank}
          onComplete={() => {
            setLoading(false); // Hide spinner
            setShowModal(true); // Show winner modal
          }}
        />
      )}

      {showModal && winner && (
        <>
          <Confetti numberOfPieces={300} recycle={false} />
          <WinnerModal
            winner={winner}
            randomNumber={randomNumber}
            prizeName="Winner"
            onClose={handleModalClose}
          />
        </>
      )}

      {confirmation && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-4 rounded-xl shadow-lg flex items-center space-x-4 z-50 border-2 border-yellow-400 animate-fade-in">
          <span className="text-lg font-semibold">
            Are you sure you want to draw this lot?
          </span>
          <button
            onClick={handleConfirmYes}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow"
          >
            Yes
          </button>
          <button
            onClick={handleConfirmNo}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow"
          >
            No
          </button>
        </div>
      )}

      {reportConfirmation && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-4 rounded-xl shadow-lg flex items-center space-x-4 z-50 border-2 border-green-400 animate-fade-in">
          <span className="text-lg font-semibold">
            Are you sure you want to open the report?
          </span>
          <button
            onClick={handleReportConfirmYes}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow"
          >
            Yes
          </button>
          <button
            onClick={handleReportConfirmNo}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow"
          >
            No
          </button>
        </div>
      )}

      <button onClick={handleOpenReport}>Open Report</button>
    </div>
  );
}
