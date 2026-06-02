import React, { useState, useEffect } from "react";

export default function App() {
  const [paddingX, setPaddingX] = useState(32);
  const [paddingY, setPaddingY] = useState(12);
  const [fontSize, setFontSize] = useState(16);
  const [textIndex, setTextIndex] = useState(0);
  const [isParagraph, setIsParagraph] = useState(false);
  const [isYesClicked, setIsYesClicked] = useState(false);
  const [isGrowBounce, setIsGrowBounce] = useState(false);
  const [hearts, setHearts] = useState([]);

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

  // Function-ka dhalaya wadnaha sabaynaya
  const createHeart = () => {
    const id = Math.random();
    const newHeart = {
      id,
      char: ["❤️", "💖", "💗", "🌸"][Math.floor(Math.random() * 4)],
      left: Math.random() * 100 + "vw",
      duration: Math.random() * 3 + 4 + "s",
      size: Math.random() * 20 + 15 + "px",
    };
    setHearts((prev) => [...prev, newHeart]);

    // Ka saar liiska marka animation-ka dhameysto
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 7000);
  };

  // Wadnayaasha caadiga ah ee gadaal ka sabaya mar kasta
  useEffect(() => {
    const interval = setInterval(createHeart, 800);
    return () => clearInterval(interval);
  }, []);

  // Markii "Yes" la gujiyo
  const handleYesClick = () => {
    setIsYesClicked(true);
    // Dhal wadnayaal aad u badan hal mar (Celebration)
    for (let i = 0; i < 40; i++) {
      setTimeout(createHeart, i * 60);
    }
  };

  // Markii "No" la gujiyo
  const handleNoAction = () => {
    if (!isParagraph) {
      setIsParagraph(true);
      setTextIndex(1);
    } else {
      setTextIndex((prev) => (prev + 1) % noQuestions.length);
    }

    // Weynee badanka Yes
    setPaddingX((prev) => prev + 16);
    setPaddingY((prev) => prev + 6);
    setFontSize((prev) => prev + 4);

    // Shid animation-ka boodboodka badanka Yes
    setIsGrowBounce(true);
    setTimeout(() => setIsGrowBounce(false), 400);
  };

  return (
    <div className="bg-gradient-to-tr from-rose-100 via-pink-100 to-teal-50 h-screen w-screen flex items-center justify-center font-sans overflow-hidden relative m-0 p-0">
      {/* CSS-ka gaarka ah ee ku dhex jira React */}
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
        @keyframes elementFadeIn {
          0% { opacity: 0; transform: scale(0.9) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes headShake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-15deg); }
          75% { transform: rotate(15deg); }
        }
        @keyframes happyDance {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-12px) scale(1.03); }
        }
        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        @keyframes buttonBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .heart-element {
          position: absolute;
          bottom: -50px;
          color: rgba(244, 63, 94, 0.4);
          pointer-events: none;
          animation: floatUp 6s linear infinite;
        }
        .animated-card { animation: cardPop 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
        .success-container { animation: elementFadeIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .cartoon-shake { animation: headShake 0.5s ease-in-out infinite; }
        .cartoon-happy { animation: happyDance 0.6s ease-in-out infinite; }
        .beating-heart { animation: heartBeat 0.8s ease-in-out infinite; transform-origin: 140px 130px; }
        .grow-bounce { animation: buttonBounce 0.4s ease-out; }
      `}</style>

      {/* Darfaha Wadnaha ka samaysan ee gadaal ka sabaynaya */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="heart-element"
            style={{
              left: heart.left,
              fontSize: heart.size,
              animationDuration: heart.duration,
            }}
          >
            {heart.char}
          </div>
        ))}
      </div>

      {/* Main Card */}
      <div className="animated-card bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-2xl text-center max-w-sm w-full mx-4 border border-white/50 z-10 transition-all duration-500 max-h-[95vh] flex flex-col justify-center">
        {/* Su'aasha / Cinwaanka Kore */}
        {!isYesClicked ? (
          <h1 className="text-2xl font-extrabold text-gray-800 mb-4 tracking-wide drop-shadow-sm shrink-0">
            Do you Love Me? ❤️
          </h1>
        ) : (
          <h1 className="text-2xl font-extrabold text-gray-800 mb-4 tracking-wide drop-shadow-sm shrink-0">
            <span className="text-3xl block mb-1 animate-bounce">
              YEYYY! 🥰
            </span>
            <span className="text-lg font-medium text-rose-600">
              You made my day! ✨
            </span>
          </h1>
        )}

        {/* Qaybta Hoose (Buttons ama Success Cartoon) */}
        {!isYesClicked ? (
          <div className="flex flex-col items-center justify-center gap-4 min-h-[140px] transition-all duration-300">
            <div className="flex flex-wrap items-center justify-center gap-4 w-full">
              {/* Button Yes */}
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

              {/* Button No / Paragraph No */}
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
                  className="text-rose-600 font-semibold text-base cursor-pointer select-none border border-rose-200 bg-rose-50 px-4 py-2 rounded-xl transition-all duration-200 hover:bg-rose-100 text-center"
                >
                  {noQuestions[textIndex]}
                </p>
              )}
            </div>

            {/* Weelka Cartoon-ka Diidmada (Kaliya soo baxa marka No la riixo) */}
            {isParagraph && (
              <div className="flex flex-col items-center mt-2 success-container">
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
        ) : (
          /* WEELKA CARTOON-KA "YES" (Wuxuu soo bixi doonaa markii YES la gujiyo) */
          <div className="success-container mt-2 w-full flex flex-col items-center justify-center p-4 rounded-2xl bg-rose-50/50 border border-rose-100">
            <svg
              className="w-40 h-40 cartoon-happy"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M50 50 Q100 20 150 50 Q100 35 50 50" fill="#f43f5e" />
              <circle
                cx="100"
                cy="110"
                r="60"
                fill="#fbcfe8"
                stroke="#f43f5e"
                strokeWidth="8"
              />

              <path
                d="M65 100 Q75 90 85 100"
                stroke="#4c1d95"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M115 100 Q125 90 135 100"
                stroke="#4c1d95"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />

              <circle cx="60" cy="115" r="8" fill="#f43f5e" opacity="0.4" />
              <circle cx="140" cy="115" r="8" fill="#f43f5e" opacity="0.4" />

              <path d="M85 125 Q100 150 115 125 Z" fill="#4c1d95" />

              <path
                d="M45 130 Q25 140 30 150"
                stroke="#f43f5e"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M25 150 L15 135"
                stroke="#10b981"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path d="M20 142 Q12 145 18 148 Z" fill="#10b981" />
              <circle cx="15" cy="130" r="8" fill="#ef4444" />
              <circle cx="8" cy="135" r="8" fill="#ef4444" />
              <circle cx="22" cy="135" r="8" fill="#ef4444" />
              <circle cx="15" cy="140" r="8" fill="#ef4444" />
              <circle cx="15" cy="135" r="5" fill="#face15" />

              <path
                d="M155 130 Q170 140 160 150"
                stroke="#f43f5e"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <g className="beating-heart">
                <path
                  d="M140 120 C135 110, 120 110, 120 125 C120 140, 140 155, 140 155 C140 155, 160 140, 160 125 C160 110, 145 110, 140 120 Z"
                  fill="#e11d48"
                />
              </g>

              <path
                d="M85 170 Q85 190 80 192 M115 170 Q115 190 120 192"
                stroke="#4c1d95"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-sm text-emerald-600 font-bold mt-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100 animate-pulse">
              I Love You Too! 🌸✨
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
