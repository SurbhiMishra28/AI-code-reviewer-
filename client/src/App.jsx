import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import RepoList from "./components/RepoList.jsx";
import PRList from "./components/PRList.jsx";
import ReviewPanel from "./components/ReviewPanel.jsx";

const API_BASE = "http://localhost:5000";

function App() {
  const [token, setToken] = useState(null);
  const [repos, setRepos] = useState([]);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [prs, setPrs] = useState([]);
  const [selectedPr, setSelectedPr] = useState(null);
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("token");
    if (t) {
      localStorage.setItem("authToken", t);
      setToken(t);
      window.history.replaceState({}, "", "/");
    } else {
      const stored = localStorage.getItem("authToken");
      if (stored) setToken(stored);
    }
  }, []);

  const handleLogin = () => {
  
  window.location.href = `${API_BASE}/auth/github/url`;
};

  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  const fetchRepos = async () => {
    const res = await fetch(`${API_BASE}/api/repos`, {
      headers: authHeaders
    });
    const data = await res.json();
    setRepos(data);
  };

  const fetchPrs = async (owner, repo) => {
    const res = await fetch(
      `${API_BASE}/api/prs?owner=${owner}&repo=${repo}`,
      { headers: authHeaders }
    );
    const data = await res.json();
    setPrs(data);
  };

  const reviewPr = async (owner, repo, number) => {
    setLoading(true);
    setReview(null);
    const res = await fetch(`${API_BASE}/api/review-pr`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders
      },
      body: JSON.stringify({ owner, repo, prNumber: number })
    });
    const data = await res.json();
    setReview(data);
    setLoading(false);
  };

  const handleSelectRepo = (repo) => {
    setSelectedRepo(repo);
    setSelectedPr(null);
    setReview(null);
    fetchPrs(repo.owner, repo.name);
  };

  const handleSelectPr = (pr) => {
    setSelectedPr(pr);
    setReview(null);
    reviewPr(selectedRepo.owner, selectedRepo.name, pr.number);
  };

  useEffect(() => {
    if (token) {
      fetchRepos();
    }
  }, [token]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "#e5e7eb",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      }}
    >
      <Navbar onLogin={handleLogin} token={token} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1.1fr 1.6fr",
          gap: "1rem",
          padding: "1rem"
        }}
      >
        <RepoList
          repos={repos}
          selectedRepo={selectedRepo}
          onSelectRepo={handleSelectRepo}
        />
        <PRList
          prs={prs}
          selectedPr={selectedPr}
          onSelectPr={handleSelectPr}
        />
        <ReviewPanel
          selectedRepo={selectedRepo}
          selectedPr={selectedPr}
          review={review}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;
