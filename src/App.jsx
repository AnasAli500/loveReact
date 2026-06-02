import React, { useState, useEffect, useRef } from "react";

import vidio from "./assets/WhatsApp Video 2026-06-03 at 03.44.42.mp4"

export default function App() {
  const [paddingX, setPaddingX] = useState(32);
  const [paddingY, setPaddingY] = useState(12);
  const [fontSize, setFontSize] = useState(16);
  const [textIndex, setTextIndex] = useState(0);
  const [isParagraph, setIsParagraph] = useState(false);
  const [isYesClicked, setIsYesClicked] = useState(false);
  const [isGrowBounce, setIsGrowBounce] = useState(false);
  const [hearts, setHearts] = useState([]);

  const videoRef = useRef(null);

  const noQuestions = [
    "Really? Is it No? 🥺",
    "Are you absolutely sure? 💔",
    "Can you think about it again? 🌹",
    "Why are you breaking my heart? 😭",
    "Is that your final answer? 😤",
    "Please click YES now! 😉",
    "I will not accept a No! 🛑",
    "I can do this all day! 🔄",
  ];

  // Shaqada abuuraysa quluubta sabaysa (Floating Hearts)
  const createHeart = () => {
    const id = Math.random();
    const heartEmoji = ["❤️", "💖", "💗", "🌸"][Math.floor(Math.random() * 4)];
    const left = Math.random() * 100;
    const duration = Math.random() * 3 + 4;
    const size = Math.random() * 20 + 15;

    const newHeart = { id, heartEmoji, left, duration, size };
    setHearts((prev) => [...prev, newHeart]);

    // In la tirtiro wadnihii dhammaaday si aanu koodhku u cuspaan
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, duration * 1000);
  };

  // Loop-ka quluubta joogtada ah
  useEffect(() => {
    const interval = setInterval(createHeart, 800);
    return () => clearInterval(interval);
  }, []);

  // Marka "Yes" la gujiyo
  const handleYesClick = () => {
    setIsYesClicked(true);

    // In quluub badan ay hal mar soo wada baxdo (Burst effect)
    for (let i = 0; i < 35; i++) {
      setTimeout(createHeart, i * 80);
    }
  };

  // Marka video-gu soo baxo, iska shid (Autoplay play trigger)
  useEffect(() => {
    if (isYesClicked && videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("Autoplay waxaa xannibay browser-ka:", error);
      });
    }
  }, [isYesClicked]);

  // Marka "No" la gujiyo
  const handleNoAction = () => {
    if (!isParagraph) {
      setIsParagraph(true);
      setTextIndex(1);
    } else {
      setTextIndex((prevIndex) => (prevIndex + 1) % noQuestions.length);
    }

    // Weynaynta badanka YES
    setPaddingX((prev) => prev + 16);
    setPaddingY((prev) => prev + 6);
    setFontSize((prev) => prev + 4);

    // Animation-ka ruxanka badanka YES (Grow Bounce)
    setIsGrowBounce(true);
    setTimeout(() => setIsGrowBounce(false), 400);
  };

  return (
    <div className="bg-gradient-to-tr from-rose-100 via-pink-100 to-teal-50 h-screen w-screen flex items-center justify-center font-sans overflow-hidden relative select-none">
      {/* CSS Styles oo la dhex geliyey Tailwind */}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(100vh) scale(0.5); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translateY(-10vh) scale(1.2) rotate(20deg); opacity: 0; }
        }
        @keyframes cardPop {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes videoFadeIn {
          0% { opacity: 0; transform: scale(0.95) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes headShake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-15deg); }
          75% { transform: rotate(15deg); }
        }
        @keyframes buttonBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .animated-card { animation: cardPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .video-container { animation: videoFadeIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .cartoon-shake { animation: headShake 0.5s ease-in-out infinite; }
        .grow-bounce { animation: buttonBounce 0.4s ease-out; }
      `}</style>

      {/* Darfaha Wadnaha ka samaysan ee gadaal ka sabaynaya */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute bottom-[-50px] text-rose-500/40 pointer-events-none"
            style={{
              left: `${heart.left}vw`,
              fontSize: `${heart.size}px`,
              animation: `floatUp ${heart.duration}s linear infinite`,
            }}
          >
            {heart.heartEmoji}
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div className="animated-card bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-2xl text-center max-w-sm w-full mx-4 border border-white/50 z-10 transition-all duration-500 max-h-[95vh] flex flex-col justify-center">
        {/* Su'aasha iyo Qoraalka Isbeddelaya */}
        <h1 className="text-2xl font-extrabold text-gray-800 mb-4 tracking-wide drop-shadow-sm shrink-0">
          {!isYesClicked ? (
            "Do you Love Me? ❤️"
          ) : (
            <>
              <span className="text-3xl block mb-1 animate-bounce">
                I knew it! 🥰
              </span>
              <span className="text-lg font-medium text-emerald-600">
                Enjoy this for you! ✨
              </span>
            </>
          )}
        </h1>

        {/* Meesha badammada iyo qoraalka qariiska ah (Haddii aan YES la gujin) */}
        {!isYesClicked && (
          <div className="flex flex-col items-center justify-center gap-4 min-h-[140px] transition-all duration-300">
            <div className="flex flex-wrap items-center justify-center gap-4 w-full">
              {/* Button: YES */}
              <button
                onClick={handleYesClick}
                style={{
                  paddingLeft: `${paddingX}px`,
                  paddingRight: `${paddingX}px`,
                  paddingTop: `${paddingY}px`,
                  paddingBottom: `${paddingY}px`,
                  fontSize: `${fontSize}px`,
                }}
                className={`bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white font-bold rounded-full shadow-lg shadow-emerald-200 transform active:scale-95 transition-all duration-300 cursor-pointer ${
                  isGrowBounce ? "grow-bounce" : ""
                }`}
              >
                Yes
              </button>

              {/* Button / Paragraph: NO */}
              {!isParagraph ? (
                <button
                  onClick={handleNoAction}
                  className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-rose-200 transform active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  No
                </button>
              ) : (
                <p
                  onClick={handleNoAction}
                  className="text-rose-600 font-semibold text-base cursor-pointer border border-rose-200 bg-rose-50 px-4 py-2 rounded-xl transition-all duration-200 hover:bg-rose-100 text-center"
                >
                  {noQuestions[textIndex]}
                </p>
              )}
            </div>

            {/* Weelka Cartoon-ka (Wuxuu soo baxayaa marka hal mar NO la gujiyo) */}
            {isParagraph && (
              <div className="flex flex-col items-center mt-2 animate-fade-in">
                <svg
                  className="w-24 h-24 cartoon-shake"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M60 40 L70 20 L85 35 L100 15 L115 35 L130 20 L140 40"
                    stroke="#38bdf8"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M30 80 L10 85 L25 100 L5 115 L25 130 L10 145 L35 150"
                    stroke="#38bdf8"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M170 80 L190 85 L175 100 L195 115 L175 130 L190 145 L165 150"
                    stroke="#38bdf8"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="100"
                    cy="110"
                    r="65"
                    fill="#bae6fd"
                    stroke="#38bdf8"
                    strokeWidth="8"
                  />
                  <ellipse
                    cx="75"
                    cy="100"
                    rx="12"
                    ry="16"
                    fill="white"
                    stroke="#334155"
                    strokeWidth="4"
                  />
                  <circle cx="75" cy="104" r="5" fill="#334155" />
                  <ellipse
                    cx="125"
                    cy="100"
                    rx="12"
                    ry="16"
                    fill="white"
                    stroke="#334155"
                    strokeWidth="4"
                  />
                  <circle cx="125" cy="104" r="5" fill="#334155" />
                  <path
                    d="M60 80 Q75 75 85 85"
                    stroke="#334155"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M140 80 Q125 75 115 85"
                    stroke="#334155"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M85 140 Q100 125 115 140"
                    stroke="#334155"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M80 175 L80 190 M120 175 L120 190"
                    stroke="#334155"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-xs text-rose-500 font-bold mt-1 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                  "No! No! No!"
                </span>
              </div>
            )}
          </div>
        )}

        {/* Muuqaalka soo baxaya marka YES la gujiyo */}
        {isYesClicked && (
          <div className="video-container mt-2 w-full mx-auto overflow-hidden rounded-2xl shadow-2xl border border-gray-100 bg-black aspect-[9/16] max-h-[55vh]">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              controls
              loop
              playsInline
            >
              <source src={vidio} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>
    </div>
  );
}
