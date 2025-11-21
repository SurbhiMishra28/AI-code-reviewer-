function Navbar({ onLogin, token }) {
  return (
    <div
      style={{
        padding: "0.75rem 1rem",
        borderBottom: "1px solid #1f2937",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#020617"
      }}
    >
      <h1 style={{ fontSize: "1.1rem", fontWeight: "600" }}>
        AI GitHub PR Reviewer
      </h1>
      {!token ? (
        <button
          onClick={onLogin}
          style={{
            padding: "0.4rem 1rem",
            borderRadius: "999px",
            border: "none",
            background: "#22c55e",
            color: "#020617",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          Login with GitHub
        </button>
      ) : (
        <span style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
          Logged in ✅
        </span>
      )}
    </div>
  );
}

export default Navbar;
