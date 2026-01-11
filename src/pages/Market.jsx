export default function Market() {
  return (
    <div style={{ padding: 16 }}>
      <h2>💰 Market Prices</h2>
      <p>Today’s crop prices in nearby markets</p>

      <div
        style={{
          background: "#ffffff",
          padding: 16,
          borderRadius: 16,
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
          marginTop: 16,
        }}
      >
        <p><b>Crop:</b> Paddy</p>
        <p><b>Market:</b> Salem</p>
        <p><b>Price:</b> ₹2,100 / quintal</p>
      </div>

      <div
        style={{
          background: "#ffffff",
          padding: 16,
          borderRadius: 16,
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
          marginTop: 12,
        }}
      >
        <p><b>Crop:</b> Maize</p>
        <p><b>Market:</b> Erode</p>
        <p><b>Price:</b> ₹1,850 / quintal</p>
      </div>
    </div>
  );
}
