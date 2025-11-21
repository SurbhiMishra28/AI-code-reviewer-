import express from "express";
import {
  getUserRepos,
  getRepoPRs,
  getPRDiff
} from "../githubClient.js";
import { reviewPrDiff } from "../openaiClient.js";

const router = express.Router();

router.get("/repos", async (req, res) => {
  try {
    const { githubAccessToken } = req.user;
    const repos = await getUserRepos(githubAccessToken);

    const mapped = repos.map((r) => ({
      name: r.name,
      full_name: r.full_name,
      private: r.private,
      owner: r.owner.login
    }));

    res.json(mapped);
  } catch (err) {
    console.error("Error fetching repos", err.message);
    res.status(500).json({ error: "Failed to fetch repos" });
  }
});

router.get("/prs", async (req, res) => {
  const { owner, repo } = req.query;
  if (!owner || !repo) {
    return res.status(400).json({ error: "owner and repo are required" });
  }

  try {
    const { githubAccessToken } = req.user;
    const prs = await getRepoPRs(githubAccessToken, owner, repo);

    const mapped = prs.map((pr) => ({
      number: pr.number,
      title: pr.title,
      user: pr.user.login,
      created_at: pr.created_at,
      url: pr.html_url
    }));

    res.json(mapped);
  } catch (err) {
    console.error("Error fetching PRs", err.message);
    res.status(500).json({ error: "Failed to fetch PRs" });
  }
});

router.post("/review-pr", async (req, res) => {
  const { owner, repo, prNumber } = req.body;
  if (!owner || !repo || !prNumber) {
    return res.status(400).json({ error: "owner, repo, prNumber required" });
  }

  try {
    const { githubAccessToken } = req.user;
    const diff = await getPRDiff(githubAccessToken, owner, repo, prNumber);

    const review = await reviewPrDiff(diff, `${owner}/${repo}`, prNumber);

    res.json(review);
  } catch (err) {
    console.error("Error reviewing PR", err.message);
    res.status(500).json({ error: "Failed to review PR" });
  }
});

export default router;
