import { useNavigate } from "react-router-dom";

export default function Memory() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Final Message</h1>

        <p style={styles.text}>
          Wishing you good health, peace, and stability throughout the year.😊
        </p>
        <p style={styles.text}>
            now all this u think that is shit took me 2 hours to build....🥱
</p>
        <p style={styles.small}>—Adi</p>

        <button style={styles.button} onClick={() => navigate("/memory")}>
          Restart
          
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
    background: "#0a0f1c",
    color: "white",
    textAlign: "center",
  },
  card: {
    padding: "30px",
    borderRadius: "16px",
    background: "#111827",
    maxWidth: "420px",
    width: "90%",
  },
  text: {
    fontSize: "16px",
    marginTop: "10px",
    opacity: 0.9,
  },
  small: {
    fontSize: "12px",
    opacity: 0.5,
    marginTop: "10px",
  },
  button: {
    marginTop: "20px",
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#3b82f6",
    color: "white",
  },
};