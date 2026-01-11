export default function PageContainer({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef7ee",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 480,
          background: "#ffffff",
          padding: 20,
          borderRadius: 16,
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
