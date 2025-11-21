function RepoList({ repos, selectedRepo, onSelectRepo }) {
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
        Your Repositories
      </h2>
      <div style={{ maxHeight: "70vh", overflowY: "auto" }}>
        {repos.map((r) => (
          <div
            key={r.full_name}
            onClick={() => onSelectRepo(r)}
            style={{
              padding: "0.4rem 0.5rem",
              marginBottom: "0.25rem",
              borderRadius: "0.5rem",
              cursor: "pointer",
              background:
                selectedRepo?.full_name === r.full_name
                  ? "#1d4ed8"
                  : "#020617",
              border:
                selectedRepo?.full_name === r.full_name
                  ? "1px solid #1d4ed8"
                  : "1px solid #1f2937",
              fontSize: "0.85rem"
            }}
          >
            {r.full_name}
          </div>
        ))}
        {repos.length === 0 && (
          <p style={{ fontSize: "0.8rem", color: "#9ca3af" }}>
            No repos loaded yet or none accessible.
          </p>
        )}
      </div>
    </div>
  );
}

export default RepoList;
