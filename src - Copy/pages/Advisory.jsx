import advice from "../data/advice.json";
import PageContainer from "../components/PageContainer";

export default function Advisory() {
  return (
    <PageContainer>
      <h2>🌱 Crop Advice</h2>

      <p><b>Problem:</b> {advice.problem}</p>
      <p><b>Reason:</b> {advice.reason}</p>

      <ul>
        {advice.actions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </PageContainer>
  );
}
