import express from "express";
import jwt from "jsonwebtoken";
import { exchangeCodeForToken, getGitHubUser } from "../githubClient.js";

const router = express.Router();

// 🔹 Step 1: frontend will OPEN this URL directly
router.get("/github/url", (req, res) => {
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID,
    redirect_uri: process.env.GITHUB_REDIRECT_URI,
    scope: "repo read:user",
  });

  const url = `https://github.com/login/oauth/authorize?${params.toString()}`;

  // ⬇️ IMPORTANT: ab JSON nahi, direct redirect
  res.redirect(url);
});

// 🔹 Step 2: GitHub yaha wapas bhejega (?code=...)
router.get("/github/callback", async (req, res) => {
  const { code } = req.query;

  try {
    const accessToken = await exchangeCodeForToken(code);
    const ghUser = await getGitHubUser(accessToken);

    const token = jwt.sign(
      {
        githubAccessToken: accessToken,
        login: ghUser.login,
        avatar_url: ghUser.avatar_url,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    const redirectUrl = `${process.env.CLIENT_URL}/?token=${token}`;
    res.redirect(redirectUrl);
    } catch (err) {
    console.error(
      "GitHub callback error",
      err.response?.data || err.message
    );
    res.status(500).send("GitHub auth failed");
  }

});

export default router;
