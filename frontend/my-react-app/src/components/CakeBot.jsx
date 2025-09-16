import { useState, useEffect, useRef } from "react";
import { usePollinationsImage } from "@pollinations/react";
import { useNavigate } from "react-router-dom";

export default function CakeBot() {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [cakeType, setCakeType] = useState("any");
  const [frostingType, setFrostingType] = useState("any");
  const [decorations, setDecorations] = useState("");
  const [generateClicked, setGenerateClicked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [typewriterText, setTypewriterText] = useState("");
  const [showImage, setShowImage] = useState(false);
  const [error, setError] = useState(null);
  const [timeoutReached, setTimeoutReached] = useState(false);

  // State for managing cake history
  const [cakeHistory, setCakeHistory] = useState([]);
  const [currentCake, setCurrentCake] = useState(null);
  const [isCustomizing, setIsCustomizing] = useState(false);

  const timeoutRef = useRef(null);
  const generationStartTime = useRef(null);
  const [generationPrompt, setGenerationPrompt] = useState("");
  const [shouldGenerate, setShouldGenerate] = useState(false);
  const [displayPrompt, setDisplayPrompt] = useState(""); // New state to track the prompt used for display

  // Enhanced prompt engineering
  const buildCakePrompt = (basePrompt, isCustomization = false) => {
    // Base prompt structure with more specific guidance
    let enhancedPrompt = `photorealistic high-quality cake, ${basePrompt}`;

    // Add cake type specification if selected
    if (cakeType !== "any") {
      enhancedPrompt += `, ${cakeType} cake`;
    }

    // Add frosting type specification if selected
    if (frostingType !== "any") {
      enhancedPrompt += `, ${frostingType} frosting`;
    }

    // Add decorations if specified
    if (decorations.trim()) {
      enhancedPrompt += `, decorated with ${decorations}`;
    }

    // Quality and style specifications
    enhancedPrompt +=
      ", professional food photography, detailed, sharp focus, studio lighting, masterpiece, 8k";

    // Negative prompts to avoid common issues
    const negativePrompt =
      "blurry, distorted, bad anatomy, weird colors, unnatural, disfigured, poorly drawn, mutation, mutated, extra limb, ugly, disgusting, poorly drawn hands, poorly drawn face, deformed, bad art, drawing, cartoon, illustration";

    if (isCustomization && currentCake) {
      return `Modify this cake design: ${currentCake.basePrompt} with these changes: ${basePrompt}. ${enhancedPrompt}. Maintain consistency with original design. Negative: ${negativePrompt}`;
    }

    return `${enhancedPrompt}. Negative: ${negativePrompt}`;
  };

  const imageUrl = usePollinationsImage(
    shouldGenerate ? generationPrompt : "",
    {
      width: 512,
      height: 512,
      nologo: true,
      seed: Math.floor(Math.random() * 1000000),
      steps: 30,
    }
  );

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    setError(null);
    setTimeoutReached(false);
    setGenerateClicked(true);
    setShowImage(false);
    setLoading(true);
    setTypewriterText("");
    generationStartTime.current = Date.now();

    // Set the display prompt to the current prompt
    setDisplayPrompt(prompt);

    // Build the prompt and set it for generation
    const cakePrompt = buildCakePrompt(prompt, isCustomizing);
    setGenerationPrompt(cakePrompt);
    setShouldGenerate(true);

    // Set timeout for 1.5 minutes
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      if (loading) {
        setTimeoutReached(true);
      }
    }, 90000);
  };

  const handleCreateNew = () => {
    setCurrentCake(null);
    setPrompt("");
    setCakeType("any");
    setFrostingType("any");
    setDecorations("");
    setGenerateClicked(false);
    setShowImage(false);
    setIsCustomizing(false);
    setError(null);
    setTimeoutReached(false);
    setGenerationPrompt("");
    setShouldGenerate(false);
    setDisplayPrompt("");
    clearTimeout(timeoutRef.current);
  };

  const handleCustomize = (cake) => {
    setCurrentCake(cake);
    setPrompt("");
    setCakeType(cake.cakeType);
    setFrostingType(cake.frostingType);
    setDecorations(cake.decorations);
    setIsCustomizing(true);
    setGenerateClicked(false);
    setShowImage(false);
    setError(null);
    setTimeoutReached(false);
    setGenerationPrompt("");
    setShouldGenerate(false);
    setDisplayPrompt("");
    clearTimeout(timeoutRef.current);
  };

  const handleClearHistory = () => {
    setCakeHistory([]);
    setCurrentCake(null);
  };

  useEffect(() => {
    // Only process if generation was triggered by user
    if (generateClicked && !imageUrl && generationPrompt && shouldGenerate) {
      const messages = [
        "🍰 Preparing your ingredients...",
        "🍰 Mixing the batter...",
        "🍰 Baking at perfect temperature...",
        "🍰 Adding the finishing touches...",
      ];
      let messageIndex = 0;
      let index = 0;

      const interval = setInterval(() => {
        setTypewriterText(messages[messageIndex].slice(0, index + 1));
        index++;

        if (index === messages[messageIndex].length) {
          index = 0;
          messageIndex = (messageIndex + 1) % messages.length;
          // Add a small delay between messages
          setTimeout(() => {
            setTypewriterText("");
          }, 800);
        }
      }, 50);

      return () => clearInterval(interval);
    }

    if (generateClicked && imageUrl && generationPrompt && shouldGenerate) {
      const img = new Image();
      img.src = imageUrl;
      img.onload = () => {
        // Check for error images
        if (img.width === 1 && img.height === 1) {
          setError(
            "Couldn't create this cake. Please try a different description."
          );
          setLoading(false);
          setGenerationPrompt("");
          setShouldGenerate(false);
          return;
        }

        clearTimeout(timeoutRef.current);
        setLoading(false);
        setShowImage(true);
        setShouldGenerate(false);

        // Save to history
        const newCake = {
          id: Date.now() + Math.random().toString(36).substring(2, 9),
          basePrompt: displayPrompt, // Use displayPrompt instead of current prompt
          cakeType,
          frostingType,
          decorations,
          imageUrl,
        };

        setCakeHistory((prev) => [newCake, ...prev.slice(0, 4)]); // Keep last 5 cakes
        setCurrentCake(newCake);
        setIsCustomizing(false);
      };

      img.onerror = () => {
        setError("Failed to load cake image. Please try again.");
        setLoading(false);
        setGenerationPrompt("");
        setShouldGenerate(false);
        clearTimeout(timeoutRef.current);
      };
    }
  }, [generateClicked, imageUrl, generationPrompt, shouldGenerate]);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const handleDownload = () => {
    if (!imageUrl) return;

    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `cake_${
      displayPrompt.trim().replace(/\s+/g, "_") || "design"
    }_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Example prompts for inspiration
  const examplePrompts = [
    "Red velvet cake with cream cheese frosting and raspberries",
    "Chocolate cake with vanilla buttercream and gold leaf decoration",
    "Rainbow layered cake with unicorn theme",
    "Lemon drizzle cake with edible flowers",
    "Black forest cake with chocolate shavings and cherries",
  ];

  const handleExampleClick = (example) => {
    setPrompt(example);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100%",
        background:
          "radial-gradient(circle at top right, #1a1a2e 0%, #16213e 30%, #0f3460 70%, #1a1a2e 100%)",
        padding: "20px",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          background: "rgba(15, 23, 42, 0.85)",
          backdropFilter: "blur(12px)",
          borderRadius: "24px",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 25px -5px rgba(255, 105, 180, 0.15)",
          overflow: "hidden",
          position: "relative",
          zIndex: 10,
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            background: "rgba(30, 41, 59, 0.7)",
            color: "#e2e8f0",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "12px",
            padding: "10px 16px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            fontWeight: 500,
            zIndex: 100,
            transition: "all 0.3s",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "rgba(51, 65, 85, 0.8)";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "rgba(30, 41, 59, 0.7)";
            e.target.style.transform = "translateY(0)";
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Home
        </button>

        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            top: "-50%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "120%",
            height: "200px",
            background:
              "radial-gradient(ellipse at center, rgba(255, 105, 180, 0.15) 0%, transparent 70%)",
            zIndex: -1,
          }}
        ></div>

        <div style={{ padding: "32px" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h1
              style={{
                fontSize: "36px",
                fontWeight: 800,
                background: "linear-gradient(90deg, #ff7eb3, #ff758c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "8px",
                letterSpacing: "-0.5px",
              }}
            >
              {isCustomizing
                ? "Customize Your Masterpiece"
                : "Dream Cake Generator"}
            </h1>
            <p
              style={{
                color: "#94a3b8",
                fontSize: "16px",
                maxWidth: "500px",
                margin: "0 auto",
                lineHeight: 1.5,
              }}
            >
              {isCustomizing
                ? "Refine your cake with additional details"
                : "Describe your perfect cake and watch it come to life"}
            </p>
          </div>

          {isCustomizing && currentCake && (
            <div
              style={{
                marginBottom: "24px",
                textAlign: "center",
                padding: "16px",
                borderRadius: "16px",
                background: "rgba(255, 105, 180, 0.08)",
                border: "1px solid rgba(255, 105, 180, 0.15)",
                backdropFilter: "blur(4px)",
              }}
            >
              <p style={{ color: "#cbd5e1", fontSize: "15px" }}>
                Customizing:{" "}
                <span style={{ color: "#ffb6c1", fontWeight: 500 }}>
                  {currentCake.basePrompt}
                </span>
              </p>
            </div>
          )}

          {/* Cake specification options */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  color: "#cbd5e1",
                  marginBottom: "8px",
                  fontSize: "14px",
                }}
              >
                Cake Type
              </label>
              <select
                value={cakeType}
                onChange={(e) => setCakeType(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  background: "rgba(15, 23, 42, 0.6)",
                  color: "#e2e8f0",
                  fontSize: "14px",
                }}
              >
                <option value="any">Any Type</option>
                <option value="chocolate">Chocolate</option>
                <option value="vanilla">Vanilla</option>
                <option value="red velvet">Red Velvet</option>
                <option value="carrot">Carrot</option>
                <option value="lemon">Lemon</option>
                <option value="cheesecake">Cheesecake</option>
              </select>
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  color: "#cbd5e1",
                  marginBottom: "8px",
                  fontSize: "14px",
                }}
              >
                Frosting Type
              </label>
              <select
                value={frostingType}
                onChange={(e) => setFrostingType(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  background: "rgba(15, 23, 42, 0.6)",
                  color: "#e2e8f0",
                  fontSize: "14px",
                }}
              >
                <option value="any">Any Frosting</option>
                <option value="buttercream">Buttercream</option>
                <option value="cream cheese">Cream Cheese</option>
                <option value="chocolate ganache">Chocolate Ganache</option>
                <option value="whipped cream">Whipped Cream</option>
                <option value="fondant">Fondant</option>
              </select>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginBottom: "24px",
              width: "100%",
              flexDirection: "column",
            }}
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                isCustomizing
                  ? "e.g. add chocolate frosting and sprinkles"
                  : "e.g. galaxy-themed cake with edible glitter"
              }
              style={{
                flex: 1,
                padding: "18px 20px",
                borderRadius: "16px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                background: "rgba(15, 23, 42, 0.6)",
                color: "#e2e8f0",
                fontSize: "16px",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow:
                  "inset 0 1px 4px rgba(0, 0, 0, 0.3), 0 4px 6px rgba(0, 0, 0, 0.1)",
              }}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            />

            <input
              type="text"
              value={decorations}
              onChange={(e) => setDecorations(e.target.value)}
              placeholder="Specific decorations (optional)"
              style={{
                padding: "14px 20px",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                background: "rgba(15, 23, 42, 0.5)",
                color: "#e2e8f0",
                fontSize: "14px",
              }}
            />

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                justifyContent: "center",
                margin: "10px 0",
              }}
            >
              {examplePrompts.map((example, index) => (
                <button
                  key={index}
                  onClick={() => handleExampleClick(example)}
                  style={{
                    background: "rgba(30, 41, 59, 0.5)",
                    color: "#e2e8f0",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "20px",
                    padding: "8px 16px",
                    fontSize: "12px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.background = "rgba(255, 105, 180, 0.2)")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.background = "rgba(30, 41, 59, 0.5)")
                  }
                >
                  {example}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim()}
                style={{
                  background: !prompt.trim()
                    ? "rgba(55, 65, 81, 0.6)"
                    : "linear-gradient(135deg, #ff7eb3, #ff758c)",
                  color: "white",
                  border: "none",
                  borderRadius: "16px",
                  padding: "18px 24px",
                  fontWeight: 600,
                  fontSize: "16px",
                  cursor: !prompt.trim() ? "not-allowed" : "pointer",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: !prompt.trim()
                    ? "none"
                    : "0 4px 20px rgba(255, 105, 180, 0.3), 0 7px 10px rgba(255, 105, 180, 0.15)",
                  transform: "translateY(0)",
                }}
                onMouseOver={(e) => {
                  if (prompt.trim()) {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow =
                      "0 7px 25px rgba(255, 105, 180, 0.4), 0 10px 15px rgba(255, 105, 180, 0.2)";
                  }
                }}
                onMouseOut={(e) => {
                  if (prompt.trim()) {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow =
                      "0 4px 20px rgba(255, 105, 180, 0.3), 0 极 7px 10px rgba(255, 105, 180, 0.15)";
                  }
                }}
                onMouseDown={(极e) => {
                  if (prompt.trim()) {
                    e.target.style.transform = "translateY(1px)";
                  }
                }}
              >
                {isCustomizing ? "Apply Changes" : "Create Cake"}
              </button>

              {currentCake && (
                <button
                  onClick={handleCreateNew}
                  style={{
                    background: "rgba(30, 41, 59, 0.7)",
                    color: "#e2e8f0",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "16px",
                    padding: "18px 24px",
                    fontWeight: 600,
                    fontSize: "16px",
                    cursor: "pointer",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = "rgba(51, 65, 85, 0.8)";
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.2)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = "rgba(30, 41, 59, 0.7)";
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  New
                </button>
              )}
            </div>
          </div>

          {error && (
            <div
              style={{
                padding: "16px",
                background: "极 rgba(220, 38, 38, 0.15)",
                border: "1px solid rgba(220, 38, 38, 0.3)",
                borderRadius: "12px",
                margin: "0 0 24px 0",
                color: "#fecaca",
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <span>{error}</span>
              <button
                onClick={() => setError(null)}
                style={{
                  marginLeft: "12px",
                  background: "rgba(220, 38, 38, 0.2)",
                  border: "1px solid rgba(220, 38, 38, 0.4)",
                  color: "#fecaca",
                  borderRadius: "8px",
                  padding: "4px 12px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.target.style.background = "rgba(220, 38, 38, 0.3)")
                }
                onMouseOut={(e) =>
                  (e.target.style.background = "rgba(220, 38, 38, 0.2)")
                }
              >
                Dismiss
              </button>
            </div>
          )}

          {generateClicked && (
            <div style={{ marginTop: "8px", width: "100%" }}>
              {loading && (
                <div
                  style={{
                    textAlign: "center",
                    marginBottom: "24px",
                    padding: "20px",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "140px",
                      height: "140px",
                      background: "linear-gradient(145deg, #1e293b, #0f172a)",
                      borderRadius: "20px",
                      boxShadow:
                        "inset 0 0 15px rgba(0, 0, 0, 0.5), 0 10px 30px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 105, 180, 0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 24px auto",
                      animation: "ovenPulse 3s infinite",
                    }}
                  >
                    <div
                      style={{
                        width: "80px",
                        height: "80px",
                        background: "rgba(0, 0, 0, 0.7)",
                        border: "4px solid rgba(255, 105, 180, 0.6)",
                        borderRadius: "12px",
                        overflow: "hidden",
                        position: "relative",
                        boxShadow: "inset 0 0 20px rgba(0, 0, 0, 0.8)",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          width: "100%",
                          height: "10%",
                          background:
                            "linear-gradient(to top, #ff7eb3, #ff758c)",
                          borderRadius: "0 0 10px 10px",
                          animation:
                            "cakeRising 4s ease-in-out infinite alternate",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        bottom: "-15px",
                        width: "15px",
                        height: "15px",
                        background: "#ff69b4",
                        borderRadius: "50%",
                        animation: "ovenLightBlink 2s infinite",
                        boxShadow: "0 0 10px #ff69b4",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: "10极 px",
                        width: "100%",
                        height: "10px",
                        background: "rgba(30, 41, 59, 0.8)",
                        borderRadius: "4px",
                      }}
                    />
                  </div>
                  <p
                    style={{
                      fontStyle: "italic",
                      color: "#cbd5e1",
                      marginTop: "16px",
                      fontSize: "18px",
                      fontWeight: 500,
                      minHeight: "28px",
                    }}
                  >
                    {typewriterText}
                    <span
                      style={{
                        animation: "blink 1s steps(2, start) infinite",
                        color: "#ff7eb3",
                      }}
                    >
                      |
                    </span>
                  </p>

                  {timeoutReached && (
                    <p
                      style={{
                        color: "#fecaca",
                        marginTop: "16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      Taking longer than expected... Please be patient
                    </p>
                  )}

                  <style>{`
                    @keyframes cakeRising {
                      0%, 20% { height: 10%; }
                      80%, 100% { height: 85%; }
                    }

                    @keyframes ovenPulse {
                      0% { 
                        box-shadow: 
                          inset 0 0 15px rgba(0, 0, 0, 0.5),
                          0 10px 30px rgba(0, 0, 0, 0.3),
                          0 0 20px rgba(255, 105, 180, 0.4); 
                      }
                      50% { 
                        box-shadow: 
                          inset 0 0 20px rgba(0, 0, 0, 0.6),
                          0 15px 40px rgba(0, 0, 0, 0.4),
                          0 0 30px rgba(255, 20, 147, 0.6); 
                      }
                      100% { 
                        box-shadow: 
                          inset 0 0 15px rgba(0, 0, 0, 极 0.5),
                          0 10px 30px rgba(0, 0, 0, 0.3),
                          0 0 20px rgba(255, 105, 180, 0.4); 
                      }
                    }

                    @keyframes ovenLightBlink {
                      0%, 100% { opacity: 0.6; box-shadow: 0 0 8px #ff69b4; }
                      50% { opacity: 1; box-shadow: 0 0 15px #ff69b4; }
                    }

                    @keyframes blink {
                      to { visibility: hidden; }
                    }
                  `}</style>
                </div>
              )}

              {showImage && currentCake && currentCake.imageUrl && (
                <div
                  style={{
                    marginTop: "16px",
                    background: "rgba(30, 41, 59, 0.6)",
                    padding: "24px",
                    borderRadius: "20px",
                    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.3)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <img
                    src={currentCake.imageUrl}
                    alt="Generated Cake"
                    style={{
                      width: "100%",
                      maxHeight: "400px",
                      objectFit: "contain",
                      borderRadius: "16px",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.3)",
                    }}
                  />
                  <div
                    style={{
                      marginTop: "24px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "16px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "16px",
                        color: "#cbd5e1",
                        flex: 1,
                        background: "rgba(15, 23, 42, 0.4)",
                        padding: "12px 16px",
                        borderRadius: "12px",
                        border: "1px solid rgba(255, 255, 255, 0.05)",
                      }}
                    >
                      <span style={{ color: "#94a3b8" }}>
                        {isCustomizing ? "Customized: " : "Created: "}
                      </span>
                      <span style={{ color: "#ffb6c1", fontWeight: 500 }}>
                        {displayPrompt}
                      </span>
                      {cakeType !== "any" && (
                        <span
                          style={{
                            display: "block",
                            fontSize: "14px",
                            marginTop: "4px",
                          }}
                        >
                          Type: {cakeType}, Frosting: {frostingType}
                        </span>
                      )}
                    </p>
                    <button
                      onClick={handleDownload}
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))",
                        color: "#e2e8f0",
                        padding: "14px 24px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "14px",
                        cursor: "pointer",
                        fontWeight: 600,
                        transition: "all 0.3s",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background =
                          "linear-gradient(135deg, rgba(51, 65, 85, 0.8), rgba(30, 41, 59, 0.9))";
                        e.target.style.transform = "translateY(-2px)";
                        e.target.style.boxShadow =
                          "0 6px 20px rgba(0, 0, 0, 0.3)";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background =
                          "linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))";
                        e.target.style.transform = "translateY(0)";
                        e.target.style.boxShadow =
                          "0 4px 15px rgba(0, 0, 0, 0.2)";
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15 v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                      </svg>
                      Download
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Cake History Panel */}
          {cakeHistory.length > 0 && (
            <div
              style={{
                background: "rgba(15, 23, 42, 0.6)",
                padding: "24px",
                borderRadius: "20px",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)",
                width: "极 100%",
                marginTop: "32px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}
              >
                <h3
                  style={{
                    color: "#ffb6c1",
                    fontSize: "20px",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2极"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2极v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                    <polyline points="10 9 9 9 8 9"></polyline>
                  </svg>
                  Cake History
                </h3>
                <button
                  onClick={handleClearHistory}
                  style={{
                    background: "rgba(220, 38, 38, 0.15)",
                    color: "#fecaca",
                    padding: "8px 16px",
                    border: "1px solid rgba(220, 38, 38, 0.3)",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontWeight: 500,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.background = "rgba(220, 38, 38, 0.25)")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.background = "rgba(220, 38, 38, 0.15)")
                  }
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                  Clear History
                </button>
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  overflowX: "auto",
                  padding: "8px 4px 20px 4px",
                  scrollbarWidth: "thin",
                }}
              >
                {cakeHistory.map((cake) => (
                  <div
                    key={cake.id}
                    style={{
                      cursor: "pointer",
                      border:
                        currentCake?.id === cake.id
                          ? "2px solid rgba(255, 105, 180, 0.8)"
                          : "1px solid rgba(74, 85, 104, 0.4)",
                      borderRadius: "16px",
                      overflow: "hidden",
                      minWidth: "140px",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)",
                      flexShrink: 0,
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = "translateY(-8px)";
                      e.currentTarget.style.boxShadow =
                        "0 12px 25px rgba(255, 105, 180, 0.25)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 8px 20px rgba(0, 0, 0, 0.2)";
                    }}
                    onClick={() => handleCustomize(cake)}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        background: "rgba(0, 0, 0, 0.6)",
                        borderRadius: "20px",
                        padding: "4px 10px",
                        fontSize: "12px",
                        color: "#e2e8f0",
                        zIndex: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                      {cake === cakeHistory[0] ? "Latest" : "Past"}
                    </div>
                    <img
                      src={cake.imageUrl}
                      alt={`Cake ${cake.id}`}
                      style={{
                        width: "140px",
                        height: "140px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    <div
                      style={{
                        padding: "12px",
                        fontSize: "12px",
                        background: "rgba(15, 23, 42, 0.8)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        textAlign: "center",
                        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                      }}
                    >
                      {cake.basePrompt.substring(0, 22)}
                      {cake.basePrompt.length > 22 ? "..." : ""}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              marginTop: "32px",
              textAlign: "center",
              color: "#94a3b8",
              fontSize: "14px",
              padding: "16px",
              borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            }}
          >
            <p>
              For best results, be specific about colors, decorations, and cake
              type
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
