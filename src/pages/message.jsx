import { useEffect, useState } from "react";

import Confetti from "react-confetti";
import img from "../assets/father2.jpg";
import { useNavigate } from "react-router-dom";

export default function Message() {
  const navigate = useNavigate();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  return (
    <div style={styles.container}>
      {showConfetti && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}

      <div style={styles.card}>
        <img src={img} style={styles.img} />

        <h1 style={styles.text}>Happy Birthday Pappa </h1>

        {/* ✅ BUTTON FIXED */}
        <button style={styles.button} onClick={() => navigate("/memory")}>
          Continue
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0b1220",
    textAlign: "center",
  },

  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
  },

  img: {
    width: "90%",
    maxWidth: "320px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
  },

  text: {
    fontSize: "22px",
    fontWeight: "600",
    color: "white",
  },

  button: {
    marginTop: "10px",
    padding: "12px 20px",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",

    // 🔥 IMPORTANT (visibility fix)
    backgroundColor: "#22c55e",
    color: "white",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
  },
};