import axios from "axios";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function reviewPrDiff(diffText, repo, prNumber) {
  const systemPrompt = `
You are a senior software engineer acting as a GitHub pull request reviewer.
You review code diffs for:
- bugs / logical errors
- security vulnerabilities
- performance issues
- code style and best practices

You are given a unified diff (git diff) of a pull request.

You must respond in STRICT JSON:
{
  "summary": string,
  "issues": [
    {
      "type": "bug" | "security" | "performance" | "style",
      "severity": "low" | "medium" | "high",
      "description": string,
      "file_hint": string,
      "line_hint": string,
      "suggested_fix": string
    }
  ],
  "overall_rating": number,
  "review_comment": string
}
`;

  const userPrompt = `
Repo: ${repo}
PR: #${prNumber}

Here is the diff of the PR:

\`\`\`diff
${diffText.substring(0, 12000)}
\`\`\`
(If diff is truncated, still do best effort review.)
`;

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.2
    },
    {
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  const content = response.data.choices[0].message.content;

  let json;
  try {
    json = JSON.parse(content);
  } catch {
    const cleaned = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    json = JSON.parse(cleaned);
  }

  return json;
}
