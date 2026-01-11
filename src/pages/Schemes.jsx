import schemes from "../data/schemes.json";
import PageContainer from "../components/PageContainer";

export default function Schemes() {
  return (
    <PageContainer>
      <h2>📜 Govt Schemes</h2>

      {schemes.map((scheme, index) => (
        <div key={index} style={{ marginBottom: 16 }}>
          <h4>{scheme.name}</h4>
          <p>{scheme.description}</p>
        </div>
      ))}
    </PageContainer>
  );
}
