import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 20px",
      }}
    >
      <h3 style={{ margin: 0 }}>🌾 Agri Aura</h3>

      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <span
          style={{ cursor: "pointer", fontWeight: 500 }}
          onClick={() => navigate("/profile")}
        >
          👤 {userName}
        </span>

        <button
          onClick={logout}
          style={{
            background: "#e53935",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
