import { useEffect, useMemo, useState } from "react";
import logo from "./assets/home-price-showdown-logo.png";

function App() {
  const houses = [
    {
      title: "Modern Tennessee Retreat With Fireplace",
      price: 450000,
      city: "Franklin",
      state: "TN",
      sqft: 2100,
      beds: 3,
      baths: 2,
      features: [
        "Fireplace",
        "Covered Patio",
        "Granite Kitchen",
        "Large Yard",
        "Bonus Room",
      ],
      images: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      title: "Bright Boise Home With Open Floor Plan",
      price: 320000,
      city: "Boise",
      state: "ID",
      sqft: 1750,
      beds: 3,
      baths: 2,
      features: [
        "Open Floor Plan",
        "Quartz Counters",
        "Large Windows",
        "Walk-in Closet",
        "Updated Flooring",
      ],
      images: [
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      title: "Luxury Desert Home With Pool And Views",
      price: 775000,
      city: "Scottsdale",
      state: "AZ",
      sqft: 3100,
      beds: 4,
      baths: 3,
      features: [
        "Pool",
        "Outdoor Kitchen",
        "Mountain Views",
        "Modern Kitchen",
        "Spa Bathroom",
      ],
      images: [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600607687644-c7f34b5063de?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      title: "Classic Charlotte Family Home With Porch",
      price: 590000,
      city: "Charlotte",
      state: "NC",
      sqft: 2500,
      beds: 4,
      baths: 3,
      features: [
        "Screened Porch",
        "Hardwood Floors",
        "Chef Kitchen",
        "Fireplace",
        "Dining Room",
      ],
      images: [
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600607687644-c7f34b5063de?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      title: "Coastal California Home With Vaulted Ceilings",
      price: 910000,
      city: "San Diego",
      state: "CA",
      sqft: 2900,
      beds: 4,
      baths: 3,
      features: [
        "Pool",
        "Vaulted Ceilings",
        "Large Island Kitchen",
        "Patio",
        "Natural Light",
      ],
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  ];

  const POINTS_PER_HOUSE = 20;
  const MIN_PRICE = 100000;
  const MAX_PRICE = 1000000;

  const sliderMarks = [
    { value: 100000, label: "$100k" },
    { value: 200000, label: "$200k" },
    { value: 300000, label: "$300k" },
    { value: 400000, label: "$400k" },
    { value: 500000, label: "$500k" },
    { value: 600000, label: "$600k" },
    { value: 700000, label: "$700k" },
    { value: 800000, label: "$800k" },
    { value: 900000, label: "$900k" },
    { value: 1000000, label: "$1M" },
  ];

  const [currentHouseIndex, setCurrentHouseIndex] = useState(0);
  const [guess, setGuess] = useState(300000);
  const [gameOver, setGameOver] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [results, setResults] = useState([]);
  const [imageIndex, setImageIndex] = useState(0);
  const [pressedButton, setPressedButton] = useState("");
  const [showZipModal, setShowZipModal] = useState(true);
  const [zipCode, setZipCode] = useState("");
  const [savedZipCode, setSavedZipCode] = useState("");
  const [zipChoiceMade, setZipChoiceMade] = useState(false);
  const [isSubmittingGuess, setIsSubmittingGuess] = useState(false);
  const [screenState, setScreenState] = useState("visible");
  const [touchStartX, setTouchStartX] = useState(null);
  const [imageTransitioning, setImageTransitioning] = useState(false);

  const currentHouse = houses[currentHouseIndex];

  const sliderPercent = useMemo(() => {
    return ((guess - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;
  }, [guess]);

  function calculateHouseScore(guessAmount, actualPrice) {
    const percentOff = Math.abs(guessAmount - actualPrice) / actualPrice;
    const rawScore = POINTS_PER_HOUSE * (1 - percentOff);
    return Math.max(0, rawScore);
  }

  function getResultMessage(pointsEarned) {
    if (pointsEarned >= 17) return "Great Job!";
    if (pointsEarned >= 14) return "Nice Work!";
    if (pointsEarned >= 10) return "Solid Try!";
    return "Tough One!";
  }

  function getResultMessageColor(pointsEarned) {
    if (pointsEarned >= 17) return "#22c55e";
    if (pointsEarned >= 14) return "#84cc16";
    if (pointsEarned >= 10) return "#facc15";
    return "#ef4444";
  }

  function resetGame() {
    setCurrentHouseIndex(0);
    setGuess(300000);
    setGameOver(false);
    setShowResult(false);
    setResults([]);
    setImageIndex(0);
    setPressedButton("");
    setIsSubmittingGuess(false);
    setScreenState("visible");
    setImageTransitioning(false);
  }

  function animateScreenChange(action, delay = 220) {
    setScreenState("exiting");
    setTimeout(() => {
      action();
      setScreenState("entering");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setScreenState("visible");
        });
      });
    }, delay);
  }

  function goToNextHouse() {
    animateScreenChange(() => {
      if (currentHouseIndex === houses.length - 1) {
        setGameOver(true);
      } else {
        setCurrentHouseIndex((prev) => prev + 1);
        setGuess(300000);
        setImageIndex(0);
      }
      setShowResult(false);
      setIsSubmittingGuess(false);
    });
  }

  function handleSliderChange(e) {
    const nextGuess = Number(e.target.value);
    setGuess(nextGuess);
  }

  function handleSubmitGuess() {
    setIsSubmittingGuess(true);

    const difference = Math.abs(guess - currentHouse.price);
    const percentOff = (difference / currentHouse.price) * 100;
    const pointsEarned = calculateHouseScore(guess, currentHouse.price);

    setResults((prev) => [
      ...prev,
      {
        houseNumber: currentHouseIndex + 1,
        title: currentHouse.title,
        city: currentHouse.city,
        state: currentHouse.state,
        guess,
        actualPrice: currentHouse.price,
        difference,
        percentOff,
        pointsEarned,
      },
    ]);

    setTimeout(() => {
      animateScreenChange(() => {
        setShowResult(true);
      });
    }, 260);
  }

  function handleButtonPress(buttonId, action) {
    setPressedButton(buttonId);

    setTimeout(() => {
      action();
      setPressedButton("");
    }, 120);
  }

  function getButtonStyle(buttonId) {
    const isPressed = pressedButton === buttonId;

    return {
      padding: "10px 16px",
      fontSize: 14,
      borderRadius: 10,
      border: "1px solid white",
      backgroundColor: isPressed ? "#16a34a" : "black",
      color: "white",
      cursor: "pointer",
      fontWeight: "bold",
      fontFamily: "Lexend, sans-serif",
      transform: isPressed ? "scale(0.96) translateY(1px)" : "scale(1)",
      boxShadow: isPressed
        ? "0 0 14px rgba(34, 197, 94, 0.7)"
        : "0 0 0 rgba(0, 0, 0, 0)",
      transition:
        "background-color 120ms ease, transform 120ms ease, box-shadow 120ms ease",
    };
  }

  function getArrowStyle(buttonId) {
    const isPressed = pressedButton === buttonId;

    return {
      background: "none",
      border: "none",
      fontSize: 36,
      color: isPressed ? "#22c55e" : "white",
      cursor: "pointer",
      padding: 6,
      lineHeight: 1,
      transform: isPressed ? "scale(0.9)" : "scale(1)",
      transition: "all 120ms ease",
      textShadow: isPressed
        ? "0 0 14px rgba(34,197,94,0.9)"
        : "0 0 10px rgba(0,0,0,0.7)",
      minWidth: 32,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    };
  }

  function animateImageChange(action) {
    setImageTransitioning(true);
    setTimeout(() => {
      action();
      setTimeout(() => {
        setImageTransitioning(false);
      }, 30);
    }, 140);
  }

  function goPrevImage() {
    animateImageChange(() => {
      setImageIndex((prev) => Math.max(prev - 1, 0));
    });
  }

  function goNextImage() {
    animateImageChange(() => {
      setImageIndex((prev) =>
        prev === currentHouse.images.length - 1 ? 0 : prev + 1
      );
    });
  }

  function handleTouchStart(e) {
    setTouchStartX(e.touches[0].clientX);
  }

  function handleTouchEnd(e) {
    if (touchStartX === null) return;

    const endX = e.changedTouches[0].clientX;
    const distance = endX - touchStartX;
    const threshold = 45;

    if (distance > threshold && imageIndex > 0) {
      goPrevImage();
    } else if (distance < -threshold) {
      goNextImage();
    }

    setTouchStartX(null);
  }

  function handleSaveZip() {
    if (zipCode.trim().length === 5) {
      setSavedZipCode(zipCode.trim());
      setZipChoiceMade(true);
      setShowZipModal(false);
    }
  }

  function handleCloseZipModal() {
    setZipChoiceMade(true);
    setShowZipModal(false);
  }

  useEffect(() => {
    if (!showResult) return;

    const timer = setTimeout(() => {
      goToNextHouse();
    }, 5000);

    return () => clearTimeout(timer);
  }, [showResult, currentHouseIndex]);

  const totalDifference = results.reduce(
    (sum, result) => sum + result.difference,
    0
  );

  const totalScore = results.reduce(
    (sum, result) => sum + result.pointsEarned,
    0
  );

  const totalGuessAmount = results.reduce((sum, result) => sum + result.guess, 0);

  const totalActualAmount = results.reduce(
    (sum, result) => sum + result.actualPrice,
    0
  );

  const showSkeleton = !zipChoiceMade;

  const screenAnimationStyle = {
    opacity: screenState === "visible" ? 1 : screenState === "entering" ? 0 : 0,
    transform:
      screenState === "visible"
        ? "translateY(0px) scale(1)"
        : screenState === "entering"
        ? "translateY(10px) scale(0.985)"
        : "translateY(-10px) scale(0.985)",
    transition: "opacity 220ms ease, transform 220ms ease",
  };

  const greenScoreStyle = {
    color: "#22c55e",
    fontWeight: "bold",
  };

  const glowingGreenScoreStyle = {
    color: "#22c55e",
    fontWeight: "bold",
    animation: "scoreGlowFade 1.3s ease-out",
  };

  if (gameOver) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "black",
          padding: 24,
          fontFamily: "Lexend, sans-serif",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          ...screenAnimationStyle,
        }}
      >
        <div style={{ width: "100%", maxWidth: 1000 }}>
          <h1
            style={{
              marginTop: 0,
              marginBottom: 20,
              color: "red",
              fontWeight: "bold",
              fontSize: 40,
            }}
          >
            GAME OVER
          </h1>

          <div
            style={{
              overflowX: "auto",
              border: "1px solid white",
              borderRadius: 12,
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14,
                color: "white",
              }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid white" }}>
                  <th style={{ padding: 14, textAlign: "center" }}>House</th>
                  <th style={{ padding: 14, textAlign: "center" }}>Location</th>
                  <th style={{ padding: 14, textAlign: "center" }}>Your Guess</th>
                  <th style={{ padding: 14, textAlign: "center" }}>Actual Price</th>
                  <th style={{ padding: 14, textAlign: "center" }}>Dollar Off</th>
                  <th style={{ padding: 14, textAlign: "center" }}>% Off</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr
                    key={result.houseNumber}
                    style={{
                      backgroundColor: index % 2 === 0 ? "#111" : "#1c1c1c",
                      borderTop: "1px solid #333",
                    }}
                  >
                    <td style={{ padding: 14, textAlign: "center" }}>
                      House {result.houseNumber}
                    </td>
                    <td style={{ padding: 14, textAlign: "center" }}>
                      {result.city}, {result.state}
                    </td>
                    <td style={{ padding: 14, textAlign: "center" }}>
                      ${result.guess.toLocaleString()}
                    </td>
                    <td style={{ padding: 14, textAlign: "center" }}>
                      ${result.actualPrice.toLocaleString()}
                    </td>
                    <td style={{ padding: 14, textAlign: "center" }}>
                      ${result.difference.toLocaleString()}
                    </td>
                    <td style={{ padding: 14, textAlign: "center" }}>
                      {result.percentOff.toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            style={{
              marginTop: 24,
              border: "2px solid white",
              borderRadius: 12,
              padding: 20,
              fontWeight: "bold",
            }}
          >
            <div style={{ marginBottom: 10 }}>
              Total Guess Amount: ${totalGuessAmount.toLocaleString()}
            </div>
            <div style={{ marginBottom: 10 }}>
              Total Actual Amount: ${totalActualAmount.toLocaleString()}
            </div>
            <div style={{ marginBottom: 10 }}>
              Total Dollar Amount Off: ${totalDifference.toLocaleString()}
            </div>
            <div style={{ fontSize: 22, ...glowingGreenScoreStyle }}>
              FINAL SCORE: {totalScore.toFixed(2)} / 100.00
            </div>
          </div>

          <button
            onClick={() => handleButtonPress("play-again", resetGame)}
            style={{
              ...getButtonStyle("play-again"),
              marginTop: 24,
              padding: "14px 22px",
              fontSize: 16,
            }}
          >
            PLAY AGAIN
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const currentResult = results[results.length - 1];
    const message = getResultMessage(currentResult.pointsEarned);
    const messageColor = getResultMessageColor(currentResult.pointsEarned);

    return (
      <div
        onClick={goToNextHouse}
        style={{
          minHeight: "100vh",
          backgroundColor: "black",
          padding: 24,
          fontFamily: "Lexend, sans-serif",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          cursor: "pointer",
          ...screenAnimationStyle,
        }}
      >
        <div style={{ width: "100%", maxWidth: 760 }}>
          <h1
            style={{
              marginTop: 0,
              marginBottom: 10,
              color: messageColor,
              fontWeight: "bold",
              fontSize: 34,
            }}
          >
            {message}
          </h1>

          <p style={{ marginTop: 0, marginBottom: 20, opacity: 0.8 }}>
            House {currentHouseIndex + 1} results
          </p>

          <div
            style={{
              overflow: "hidden",
              border: "1px solid white",
              borderRadius: 12,
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14,
                color: "white",
              }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid white" }}>
                  <th style={{ padding: 14, textAlign: "center" }}>Category</th>
                  <th style={{ padding: 14, textAlign: "center" }}>Result</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ backgroundColor: "#111", borderTop: "1px solid #333" }}>
                  <td style={{ padding: 14, textAlign: "center" }}>Location</td>
                  <td style={{ padding: 14, textAlign: "center" }}>
                    {currentResult.city}, {currentResult.state}
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#1c1c1c", borderTop: "1px solid #333" }}>
                  <td style={{ padding: 14, textAlign: "center" }}>Your Guess</td>
                  <td style={{ padding: 14, textAlign: "center" }}>
                    ${currentResult.guess.toLocaleString()}
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#111", borderTop: "1px solid #333" }}>
                  <td style={{ padding: 14, textAlign: "center" }}>Actual Price</td>
                  <td style={{ padding: 14, textAlign: "center" }}>
                    ${currentResult.actualPrice.toLocaleString()}
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#1c1c1c", borderTop: "1px solid #333" }}>
                  <td style={{ padding: 14, textAlign: "center" }}>Dollar Amount Off</td>
                  <td style={{ padding: 14, textAlign: "center" }}>
                    ${currentResult.difference.toLocaleString()}
                  </td>
                </tr>
                <tr style={{ backgroundColor: "#111", borderTop: "1px solid #333" }}>
                  <td style={{ padding: 14, textAlign: "center" }}>Percent Off</td>
                  <td style={{ padding: 14, textAlign: "center" }}>
                    {currentResult.percentOff.toFixed(2)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            style={{
              marginTop: 24,
              border: "2px solid white",
              borderRadius: 12,
              padding: 20,
              fontWeight: "bold",
            }}
          >
            <div style={{ marginBottom: 10 }}>Performance Message: {message}</div>
            <div style={{ marginBottom: 10 }}>
              Points Earned This Round: {currentResult.pointsEarned.toFixed(2)} / 20.00
            </div>
            <div style={{ fontSize: 20, ...glowingGreenScoreStyle }}>
              Running Total Score: {totalScore.toFixed(2)} / 100.00
            </div>
          </div>

          <p
            style={{
              marginTop: 18,
              opacity: 0.8,
              fontSize: 14,
              textAlign: "center",
            }}
          >
            Tap or click anywhere to continue
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "black",
        color: "white",
        fontFamily: "Lexend, sans-serif",
        padding: 16,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <style>{`
        .price-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 18px;
          border-radius: 999px;
          background: linear-gradient(
            to right,
            #16a34a 0%,
            #22c55e calc(var(--fill-percent) - 8%),
            #4ade80 var(--fill-percent),
            #2a2a2a var(--fill-percent),
            #2a2a2a 100%
          );
          outline: none;
          cursor: pointer;
        }

        .price-slider::-webkit-slider-runnable-track {
          height: 18px;
          border-radius: 999px;
          background: transparent;
          border: 1px solid #666;
        }

        .price-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid #000000;
          margin-top: -6px;
          box-shadow:
            0 0 0 3px #444,
            0 0 10px rgba(34, 197, 94, 0.7),
            0 0 20px rgba(34, 197, 94, 0.35);
        }

        .price-slider.is-submitting::-webkit-slider-thumb {
          background: #16a34a;
          border: 2px solid #ffffff;
          box-shadow:
            0 0 0 3px #14532d,
            0 0 12px rgba(34, 197, 94, 0.85),
            0 0 22px rgba(34, 197, 94, 0.5);
        }

        .price-slider::-moz-range-track {
          height: 18px;
          border-radius: 999px;
          background: transparent;
          border: 1px solid #666;
        }

        .price-slider::-moz-range-thumb {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid #000000;
          box-shadow:
            0 0 0 3px #444,
            0 0 10px rgba(34, 197, 94, 0.7),
            0 0 20px rgba(34, 197, 94, 0.35);
        }

        .skeleton-shimmer {
          position: relative;
          overflow: hidden;
          background: #1b1b1b;
        }

        .skeleton-shimmer::after {
          content: "";
          position: absolute;
          inset: 0;
          transform: translateX(-100%);
          background: linear-gradient(
            90deg,
            rgba(255,255,255,0) 0%,
            rgba(255,255,255,0.08) 45%,
            rgba(255,255,255,0.18) 50%,
            rgba(255,255,255,0.08) 55%,
            rgba(255,255,255,0) 100%
          );
          animation: skeleton-sweep 1.4s ease-in-out infinite;
        }

        @keyframes skeleton-sweep {
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes scoreGlowFade {
          0% {
            text-shadow:
              0 0 4px rgba(34, 197, 94, 0.95),
              0 0 12px rgba(34, 197, 94, 0.95),
              0 0 24px rgba(34, 197, 94, 0.75),
              0 0 40px rgba(34, 197, 94, 0.45);
          }
          100% {
            text-shadow:
              0 0 0 rgba(34, 197, 94, 0),
              0 0 0 rgba(34, 197, 94, 0),
              0 0 0 rgba(34, 197, 94, 0),
              0 0 0 rgba(34, 197, 94, 0);
          }
        }
      `}</style>

      <div style={{ width: "100%", maxWidth: 760, ...screenAnimationStyle }}>
        <img
  src={logo}
  alt="Home Price Showdown"
  style={{
    width: "100%",
    maxWidth: 200,
    display: "block",
    margin: "-20px auto -40px auto"
  }}
/>

        <p style={{ marginTop: 0, marginBottom: 12, opacity: 0.8, fontSize: 14 }}>
          Can you beat the market? House {currentHouseIndex + 1} of {houses.length}
        </p>

        {savedZipCode && !showZipModal && (
          <p style={{ marginTop: 0, marginBottom: 12, opacity: 0.75, fontSize: 13 }}>
            ZIP set to {savedZipCode}
          </p>
        )}

        <div
          style={{
            border: "1px solid #333",
            borderRadius: 16,
            padding: 14,
            backgroundColor: "#111",
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 4, fontSize: 22 }}>
            {showSkeleton ? "Loading listing..." : currentHouse.title}
          </h2>

          <p style={{ marginTop: 0, marginBottom: 10, opacity: 0.85, fontSize: 14 }}>
            {showSkeleton
              ? "Preparing location and home details"
              : `${currentHouse.city}, ${currentHouse.state}`}
          </p>

          {showSkeleton ? (
            <>
              <div
                className="skeleton-shimmer"
                style={{
                  width: "100%",
                  height: 210,
                  borderRadius: 12,
                }}
              />

              <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                <div
                  className="skeleton-shimmer"
                  style={{
                    width: 42,
                    height: 34,
                    borderRadius: 8,
                  }}
                />
                <div
                  className="skeleton-shimmer"
                  style={{
                    width: 42,
                    height: 34,
                    borderRadius: 8,
                  }}
                />
                <div
                  className="skeleton-shimmer"
                  style={{
                    width: 120,
                    height: 18,
                    borderRadius: 8,
                    alignSelf: "center",
                  }}
                />
              </div>

              <div style={{ marginTop: 12 }}>
                <div
                  className="skeleton-shimmer"
                  style={{
                    width: "72%",
                    height: 16,
                    borderRadius: 8,
                    marginBottom: 8,
                  }}
                />
                <div
                  className="skeleton-shimmer"
                  style={{
                    width: "94%",
                    height: 16,
                    borderRadius: 8,
                    marginBottom: 8,
                  }}
                />
                <div
                  className="skeleton-shimmer"
                  style={{
                    width: "80%",
                    height: 16,
                    borderRadius: 8,
                  }}
                />
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "36px minmax(0, 1fr) 36px",
                  alignItems: "center",
                  columnGap: 8,
                }}
              >
                <div style={{ display: "flex", justifyContent: "center" }}>
                  {imageIndex > 0 ? (
                    <button
                      onClick={() =>
                        handleButtonPress("prev-image", goPrevImage)
                      }
                      style={getArrowStyle("prev-image")}
                    >
                      ‹
                    </button>
                  ) : (
                    <div style={{ width: 32 }} />
                  )}
                </div>

                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  style={{
                    width: "100%",
                    overflow: "hidden",
                    borderRadius: 12,
                  }}
                >
                  <img
                    src={currentHouse.images[imageIndex]}
                    alt="House"
                    style={{
                      width: "100%",
                      height: 210,
                      objectFit: "cover",
                      borderRadius: 12,
                      display: "block",
                      opacity: imageTransitioning ? 0.45 : 1,
                      transform: imageTransitioning ? "scale(0.985)" : "scale(1)",
                      transition: "opacity 180ms ease, transform 180ms ease",
                    }}
                  />
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                  <button
                    onClick={() =>
                      handleButtonPress("next-image", goNextImage)
                    }
                    style={getArrowStyle("next-image")}
                  >
                    ›
                  </button>
                </div>
              </div>

              <div
                style={{
                  marginTop: 8,
                  textAlign: "center",
                  opacity: 0.8,
                  fontSize: 13,
                }}
              >
                Image {imageIndex + 1} of {currentHouse.images.length}
              </div>

              <div style={{ marginTop: 10, lineHeight: 1.4, fontSize: 14 }}>
                <div>
                  <strong>Home Details:</strong> {currentHouse.beds} Beds •{" "}
                  {currentHouse.baths} Baths •{" "}
                  {currentHouse.sqft.toLocaleString()} Sq Ft
                </div>

                <div style={{ marginTop: 4 }}>
                  <strong>Features:</strong> {currentHouse.features.join(", ")}
                </div>
              </div>
            </>
          )}

          <div style={{ marginTop: 12 }}>
            <p style={{ fontSize: 18, marginBottom: 8 }}>
              Your Guess: ${guess.toLocaleString()}
            </p>

            <div style={{ position: "relative", paddingTop: 10, paddingBottom: 8 }}>
              <input
                className={`price-slider ${isSubmittingGuess ? "is-submitting" : ""}`}
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                step="10000"
                value={guess}
                onChange={handleSliderChange}
                style={{ "--fill-percent": `${sliderPercent}%` }}
                disabled={showSkeleton || isSubmittingGuess}
              />

              <div
                style={{
                  position: "relative",
                  height: 24,
                  marginTop: 8,
                  width: "100%",
                }}
              >
                {sliderMarks.map((mark) => {
                  const percent =
                    ((mark.value - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;

                  return (
                    <div
                      key={mark.label}
                      style={{
                        position: "absolute",
                        left: `${percent}%`,
                        top: 0,
                        transform:
                          mark.value === MIN_PRICE
                            ? "translateX(0)"
                            : mark.value === MAX_PRICE
                            ? "translateX(-100%)"
                            : "translateX(-50%)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          width: 3,
                          height: 10,
                          backgroundColor: "#8a8a8a",
                          marginBottom: 4,
                          borderRadius: 1,
                        }}
                      />
                      <div
                        style={{
                          fontSize: 10,
                          opacity: 0.82,
                          lineHeight: 1,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {mark.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => handleButtonPress("submit-guess", handleSubmitGuess)}
              style={{
                ...getButtonStyle("submit-guess"),
                marginTop: 12,
                opacity: showSkeleton || isSubmittingGuess ? 0.45 : 1,
                cursor:
                  showSkeleton || isSubmittingGuess ? "not-allowed" : "pointer",
              }}
              disabled={showSkeleton || isSubmittingGuess}
            >
              {isSubmittingGuess ? "Submitting $ Guess..." : "Submit Guess"}
            </button>

            <p style={{ marginTop: 10, fontSize: 13, ...greenScoreStyle }}>
              Current Total Score: {totalScore.toFixed(2)} / 100.00
            </p>
          </div>
        </div>
      </div>

      {showZipModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.78)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: 16,
            zIndex: 1000,
            opacity: 1,
            transition: "opacity 220ms ease",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 430,
              backgroundColor: "#111",
              border: "1px solid #333",
              borderRadius: 16,
              padding: 20,
              color: "white",
              boxShadow: "0 0 24px rgba(0,0,0,0.45)",
              position: "relative",
              transform: "translateY(0px) scale(1)",
              transition: "transform 220ms ease, opacity 220ms ease",
            }}
          >
            <button
              onClick={() => handleButtonPress("close-zip", handleCloseZipModal)}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 34,
                height: 34,
                borderRadius: 999,
                border: "1px solid white",
                backgroundColor: pressedButton === "close-zip" ? "#16a34a" : "black",
                color: "white",
                fontWeight: "bold",
                fontSize: 16,
                cursor: "pointer",
                transform:
                  pressedButton === "close-zip"
                    ? "scale(0.96) translateY(1px)"
                    : "scale(1)",
                boxShadow:
                  pressedButton === "close-zip"
                    ? "0 0 14px rgba(34, 197, 94, 0.7)"
                    : "0 0 0 rgba(0, 0, 0, 0)",
                transition:
                  "background-color 120ms ease, transform 120ms ease, box-shadow 120ms ease",
              }}
            >
              ×
            </button>

            <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 24 }}>
              Enter ZIP Code
            </h2>

            <p style={{ marginTop: 0, marginBottom: 14, opacity: 0.8, fontSize: 14 }}>
              This will eventually help determine which homes the game pulls from.
            </p>

            <input
              type="text"
              inputMode="numeric"
              maxLength={5}
              placeholder="Enter ZIP Code"
              value={zipCode}
              onChange={(e) =>
                setZipCode(e.target.value.replace(/\D/g, "").slice(0, 5))
              }
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: 10,
                border: "1px solid #555",
                backgroundColor: "black",
                color: "white",
                fontSize: 16,
                fontFamily: "Lexend, sans-serif",
                boxSizing: "border-box",
                outline: "none",
              }}
            />

            <button
              onClick={() => handleButtonPress("save-zip", handleSaveZip)}
              style={{
                ...getButtonStyle("save-zip"),
                marginTop: 16,
                width: "100%",
                backgroundColor: "#16a34a",
                boxShadow:
                  pressedButton === "save-zip"
                    ? "0 0 18px rgba(34, 197, 94, 0.8)"
                    : "0 0 14px rgba(34, 197, 94, 0.45)",
              }}
            >
              Save ZIP
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;