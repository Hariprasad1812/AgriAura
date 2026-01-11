export default function Profile() {
  const userName = localStorage.getItem("userName");

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h2>👤 User Profile</h2>
      <p><b>Username:</b> {userName}</p>
      <p>Role: Farmer</p>
      <p>Status: Logged In</p>
    </div>
  );
}
