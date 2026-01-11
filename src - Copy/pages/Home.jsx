import Card from "../components/Card";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2>AgriAura🌾</h2>
      <p>Smart farming guidance at your fingertips</p>

      <button
        style={{
          padding: "14px",
          margin: "20px 0",
          backgroundColor: "#2e7d32",
          color: "white",
          border: "none",
          borderRadius: 10,
          width: "100%",
          fontSize: 16,
          cursor: "pointer",
        }}
        onClick={() => navigate("/chat")}
      >
        🎤 Ask Now
      </button>

      <Card
        title="🌱 Crop Advisory"
        description="Crop health & disease guidance"
        onClick={() => navigate("/advisory")}
      />

      <Card
        title="🌦 Weather Tips"
        description="Weather based farming advice"
        onClick={() => navigate("/weather")}
      />

      <Card
        title="💰 Market Prices"
        description="Daily crop market rates"
        onClick={() => navigate("/market")}
      />

      <Card
        title="📜 Govt Schemes"
        description="Government agriculture schemes"
        onClick={() => navigate("/schemes")}
      />
    </div>
  );
}
