import axios from "axios";

const GITHUB_API_BASE = "https://api.github.com";

export async function exchangeCodeForToken(code) {
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID,
    client_secret: process.env.GITHUB_CLIENT_SECRET,
    code,
    redirect_uri: process.env.GITHUB_REDIRECT_URI,
  });

  // 🔹 GitHub docs ke hisaab se yeh bilkul valid pattern hai
  const res = await axios.post(
    "https://github.com/login/oauth/access_token",
    params.toString(),
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  // Debug ke liye chaaho to yeh line temporarily rakh sakti ho:
  // console.log("GitHub token response:", res.data);

  return res.data.access_token;
}

export async function getGitHubUser(accessToken) {
  const res = await axios.get(`${GITHUB_API_BASE}/user`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.data;
}

export async function getUserRepos(accessToken) {
  const res = await axios.get(`${GITHUB_API_BASE}/user/repos?per_page=50`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  return res.data;
}

export async function getRepoPRs(accessToken, owner, repo) {
  const res = await axios.get(
    `${GITHUB_API_BASE}/repos/${owner}/${repo}/pulls?state=open`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  return res.data;
}

export async function getPRDiff(accessToken, owner, repo, prNumber) {
  const res = await axios.get(
    `${GITHUB_API_BASE}/repos/${owner}/${repo}/pulls/${prNumber}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/vnd.github.v3.diff",
      },
    }
  );
  return res.data;
}
