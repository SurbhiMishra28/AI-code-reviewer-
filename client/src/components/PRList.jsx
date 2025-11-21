function PRList({ prs, selectedPr, onSelectPr }) {
  return (
    <div
      style={{
        border: "1px solid #1f2937",
        borderRadius: "0.75rem",
        padding: "0.75rem",
        background: "#020617"
      }}
    >
      <h2 style={{ fontSize: "0.95rem", marginBottom: "0.5rem" }}>
        Pull Requests
      </h2>
      <div style={{ maxHeight: "70vh", overflowY: "auto" }}>
        {prs.map((pr) => (
          <div
            key={pr.number}
            onClick={() => onSelectPr(pr)}
            style={{
              padding: "0.4rem 0.5rem",
              marginBottom: "0.25rem",
              borderRadius: "0.5rem",
              cursor: "pointer",
              background:
                selectedPr?.number === pr.number ? "#1d4ed8" : "#020617",
              border:
                selectedPr?.number === pr.number
                  ? "1px solid #1d4ed8"
                  : "1px solid #1f2937",
              fontSize: "0.8rem"
            }}
          >
            <div>
              #{pr.number} – {pr.title}
            </div>
            <div style={{ color: "#9ca3af", fontSize: "0.75rem" }}>
              by {pr.user}
            </div>
          </div>
        ))}
        {prs.length === 0 && (
          <p style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
            Select a repo to view its PRs.
          </p>
        )}
      </div>
    </div>
  );
}

export default PRList;
