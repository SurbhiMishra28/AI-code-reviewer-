function ReviewPanel({ selectedRepo, selectedPr, review, loading }) {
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
        AI Review
      </h2>

      {!selectedRepo && (
        <p style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
          Select a repository first.
        </p>
      )}
      {selectedRepo && !selectedPr && (
        <p style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
          Select a pull request to review.
        </p>
      )}

      {loading && <p>Reviewing PR with AI... ⏳</p>}

      {review && !loading && (
        <div style={{ fontSize: "0.85rem" }}>
          <p style={{ marginBottom: "0.5rem" }}>{review.summary}</p>
          {review.overall_rating !== undefined && (
            <p style={{ marginBottom: "0.75rem" }}>
              Overall rating: <strong>{review.overall_rating}/10</strong>
            </p>
          )}

          <h3 style={{ fontSize: "0.9rem", marginBottom: "0.4rem" }}>
            Issues ({review.issues?.length || 0})
          </h3>

          <div
            style={{
              maxHeight: "45vh",
              overflowY: "auto",
              borderTop: "1px solid #1f2937",
              paddingTop: "0.4rem"
            }}
          >
            {(!review.issues || review.issues.length === 0) && (
              <p style={{ color: "#22c55e" }}>No major issues found ✅</p>
            )}

            {review.issues?.map((issue, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: "0.5rem",
                  paddingBottom: "0.5rem",
                  borderBottom: "1px solid #111827"
                }}
              >
                <strong>[{issue.type}]</strong> ({issue.severity})<br />
                {issue.description}
                <br />
                <span style={{ color: "#9ca3af" }}>
                  {issue.file_hint} {issue.line_hint}
                </span>
                {issue.suggested_fix && (
                  <details style={{ marginTop: "0.25rem" }}>
                    <summary style={{ cursor: "pointer" }}>
                      Suggested fix
                    </summary>
                    <p>{issue.suggested_fix}</p>
                  </details>
                )}
              </div>
            ))}
          </div>

          {review.review_comment && (
            <>
              <h3 style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
                Overall Review Comment
              </h3>
              <p>{review.review_comment}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ReviewPanel;
