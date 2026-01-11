import PageContainer from "../components/PageContainer";

export default function Weather() {
  return (
    <PageContainer>
      <h2>🌦️ Weather Tips</h2>
      <p>Simple weather-based farming guidance</p>

      <div
        style={{
          background: "#f9fff9",
          padding: 16,
          borderRadius: 12,
          marginTop: 16,
        }}
      >
        <p><b>Today:</b> Sunny</p>
        <p><b>Temperature:</b> 32°C</p>
        <p><b>Rain Chance:</b> Low</p>

        <hr />

        <p>
          💡 <b>Tip:</b> Good day for irrigation and fertilizer application.
        </p>
      </div>
    </PageContainer>
  );
}
