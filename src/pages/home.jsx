import img from "../assets/father1.jpg";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={img} style={styles.img} />

        <h1 style={styles.title}>A small page, made with intent</h1>

        <p style={styles.text}>
         Just something simple and meaningful.
        </p>

        <button style={styles.button} onClick={() => navigate("/message")}>
          Enter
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
    background: "#0f172a",
    color: "white",
  },
  card: {
    textAlign: "center",
    padding: "25px",
    borderRadius: "16px",
    background: "#111827",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    maxWidth: "400px",
    width: "90%",
  },
  img: {
    width: "100%",
    maxWidth: "300px",
    borderRadius: "12px",
    marginBottom: "15px",
  },
  title: {
    fontSize: "18px",
    marginBottom: "10px",
  },
  text: {
    fontSize: "14px",
    opacity: 0.8,
    marginBottom: "15px",
  },
  button: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#2563eb",
    color: "white",
  },
};