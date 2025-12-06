import { useState } from "react";
import { THEME_COLORS } from "../config/theme";

const GamePanel = () => {
  const [isStarted, setIsStarted] = useState(false);

  // A stylized panel designed to look like the game area from the screenshot
  return (
    <div
      className="w-full max-w-sm p-6 rounded-lg shadow-2xl transition-all duration-500"
      style={{
        backgroundColor: THEME_COLORS.sidebarBg,
        border: `2px solid ${THEME_COLORS.teal}`,
        // Responsive transform: remove skew/rotate on mobile for cleaner look
        transform: "skewY(-3deg) rotate(-1deg)",
        boxShadow: `0 10px 30px -5px ${THEME_COLORS.teal}80`,
      }}
      // Override transform for small screens
      onLoad={(e) => {
        if (window.innerWidth < 1024) e.currentTarget.style.transform = "none";
      }}
    >
      <div
        className="relative p-2 rounded-md mb-4"
        style={{ backgroundColor: THEME_COLORS.bg, aspectRatio: "1 / 1" }}
      >
        {/* Game Screen Simulation (Snake) */}
        <div className="flex items-center justify-center h-full">
          <svg
            width="60"
            height="60"
            viewBox="0 0 100 100"
            className="opacity-80"
          >
            {/* Snake Body (L-shape) */}
            <rect
              x="20"
              y="20"
              width="10"
              height="40"
              fill={THEME_COLORS.green}
              rx="3"
            />
            <rect
              x="30"
              y="50"
              width="40"
              height="10"
              fill={THEME_COLORS.green}
              rx="3"
            />
            {/* Head/Eye */}
            <circle cx="70" cy="55" r="5" fill={THEME_COLORS.green} />
            <circle cx="68" cy="53" r="1" fill={THEME_COLORS.bg} />
          </svg>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <span className="text-xs" style={{ color: THEME_COLORS.comment }}>
          // use keyboard
        </span>
        <div className="text-xs space-x-2">
          <span
            className="p-1 border rounded"
            style={{
              borderColor: THEME_COLORS.border,
              color: THEME_COLORS.text,
            }}
          >
            ^
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <span className="text-xs" style={{ color: THEME_COLORS.comment }}>
          // arrows to play
        </span>
        <div className="flex space-x-2 text-xs">
          <span
            className="p-1 border rounded"
            style={{
              borderColor: THEME_COLORS.border,
              color: THEME_COLORS.text,
            }}
          >
            &lt;
          </span>
          <span
            className="p-1 border rounded"
            style={{
              borderColor: THEME_COLORS.border,
              color: THEME_COLORS.text,
            }}
          >
            v
          </span>
          <span
            className="p-1 border rounded"
            style={{
              borderColor: THEME_COLORS.border,
              color: THEME_COLORS.text,
            }}
          >
            &gt;
          </span>
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <button
          className="w-full px-6 py-2 rounded-md font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          style={{
            backgroundColor: THEME_COLORS.accent,
            color: THEME_COLORS.bg,
          }}
          onClick={() => setIsStarted(true)}
        >
          {isStarted ? "resume-game" : "start-game"}
        </button>
      </div>

      <div className="flex justify-between items-end">
        <span className="text-xs" style={{ color: THEME_COLORS.comment }}>
          // food left
        </span>
        <div className="flex space-x-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < 3 ? "bg-green" : "opacity-30"
              }`}
              style={{ backgroundColor: THEME_COLORS.green }}
            ></div>
          ))}
        </div>
        <button
          className="text-xs underline transition-colors hover:text-teal"
          style={{ color: THEME_COLORS.comment }}
        >
          skip
        </button>
      </div>
    </div>
  );
};

const HelloPage = () => (
  // Responsive: Use column layout on small screens (md:flex-row)
  <div className="flex flex-col md:flex-row items-center  justify-center p-8 space-y-12 md:space-y-0 md:space-x-20 min-h-[calc(100vh-140px)]">
    {/* Left Section: Hero Text */}
    <div className="max-w-xl text-center md:text-left">
      <p
        className="text-lg sm:text-xl mb-4"
        style={{ color: THEME_COLORS.text }}
      >
        Hi all. I am
      </p>
      <h1
        className="text-4xl sm:text-6xl font-bold mb-4"
        style={{ color: THEME_COLORS.text }}
      >
        Mohibbullah Khan
      </h1>
      <h2
        className="text-2xl sm:text-4xl font-mono mb-8"
        style={{ color: THEME_COLORS.teal }}
      >
        &gt; Full-Stack developer
      </h2>

      <div className="mt-12 space-y-2">
        <p className="text-sm" style={{ color: THEME_COLORS.comment }}>
          // complete the game to continue
        </p>
        <p className="text-sm" style={{ color: THEME_COLORS.comment }}>
          // find my profile on Github:
        </p>
        <p className="font-mono text-sm">
          <span style={{ color: THEME_COLORS.pink }}>const </span>
          <span style={{ color: THEME_COLORS.green }}>githubLink </span>
          <span style={{ color: THEME_COLORS.text }}>= </span>
          <a
            href="https://github.com/mohibbullahkhan"
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors hover:text-accent"
            style={{ color: THEME_COLORS.accent }}
          >
            "https://github.com/mohibbullahkhan"
          </a>
          <span style={{ color: THEME_COLORS.text }}>;</span>
        </p>
      </div>
    </div>

    {/* Right Section: Game Panel */}
    <GamePanel />
  </div>
);

export default HelloPage;
