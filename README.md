# AI GitHub PR Reviewer 🚀

An AI-powered GitHub Pull Request reviewer that:

- Lets you log in with GitHub
- Fetches your repositories
- Lists open pull requests
- Uses OpenAI to review the PR diff
- Shows issues (bugs, security, performance, style) with suggestions

## 🧱 Tech Stack

**Backend**
- Node.js
- Express
- GitHub REST API
- OpenAI Chat Completions API
- JWT

**Frontend**
- React (Vite)
- Simple dashboard layout

---

## ⚙️ Setup Instructions

### 1️⃣ Clone or Download

Extract the project and open the folder in VS Code:

```bash
cd ai-pr-code-reviewer
```

---

### 2️⃣ Backend Setup (`server/`)

```bash
cd server
npm install
```

Create a `.env` file based on `.env.example`:

```env
PORT=5000
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_REDIRECT_URI=http://localhost:5000/auth/github/callback
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
CLIENT_URL=http://localhost:5173
```

> ⚠️ Do NOT commit `.env` to GitHub.

Run backend:

```bash
npm run dev
```

The API will run on: `http://localhost:5000`

---

### 3️⃣ GitHub OAuth App Banana

Go to:

GitHub Settings → Developer Settings → OAuth Apps → **New OAuth App**

Fill:

- Application name: `AI PR Reviewer`
- Homepage URL: `http://localhost:5173`
- Authorization callback URL: `http://localhost:5000/auth/github/callback`

Copy:

- **Client ID** → put in `.env`
- **Client Secret** → put in `.env`

---

### 4️⃣ Frontend Setup (`client/`)

In a new terminal:

```bash
cd client
npm install
npm run dev
```

The app will be available at: `http://localhost:5173`

---

### 5️⃣ Flow

1. Open `http://localhost:5173`
2. Click **Login with GitHub**
3. Authorize the app
4. See your repos → select one
5. See its open PRs → select one
6. Wait for AI review 🚀

---

## 📌 API Overview

### `GET /auth/github/url`

- Returns GitHub OAuth authorize URL.

### `GET /auth/github/callback`

- GitHub redirects here.
- Exchanges `code` → access token.
- Creates JWT and redirects back to frontend with `?token=...`.

### `GET /api/repos` (auth required)

- Returns user's repositories.

### `GET /api/prs?owner=&repo=` (auth required)

- Returns open PRs for a repo.

### `POST /api/review-pr` (auth required)

- Body: `{ "owner": string, "repo": string, "prNumber": number }`
- Fetches diff for PR.
- Sends diff to OpenAI for review.
- Returns structured JSON with issues and summary.

---

## 🧠 Future Improvements

- Post review comments back to GitHub PR automatically
- More advanced UI (Tailwind + animations)
- Caching + rate limit handling
- Multi-file diff viewing in UI

---

## 📜 License

MIT (add if you want)
