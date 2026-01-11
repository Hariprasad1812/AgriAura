export default function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef7ee",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1100,   // DESKTOP width
          padding: 24,
        }}
      >
        {children}
      </div>
    </div>
  );
}
