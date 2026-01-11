export default function Card({ title, description, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#ffffff",
        padding: 18,
        marginBottom: 16,
        borderRadius: 22,
        boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
        cursor: "pointer",
        transition: "all 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow =
          "0 12px 22px rgba(46,125,50,0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 6px 14px rgba(0,0,0,0.08)";
      }}
    >
      <h3>{title}</h3>
      <p style={{ fontSize: 14 }}>{description}</p>
    </div>
  );
}
