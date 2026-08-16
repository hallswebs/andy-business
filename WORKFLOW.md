# Andy's Business - Project Workflow Guide

> **Andy — you don't need this file.** Read `ANDY-START-HERE.md` instead.
> This one is the technical reference for Matthew.

## 🔗 The Website Chain

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│   💻 VS Code + GitHub Copilot                                               │
│   ├── Write/edit code with AI assistance                                    │
│   └── Copilot suggests, completes, and generates code                       │
│                                                                             │
│                           │                                                 │
│                           │  git add, commit, push                          │
│                           ▼                                                 │
│                                                                             │
│   🐙 GitHub Repository                                                      │
│   ├── Stores all your code                                                  │
│   ├── Tracks version history                                                │
│   └── Triggers deployment on push                                           │
│                                                                             │
│                           │                                                 │
│                           │  Automatic webhook                              │
│                           ▼                                                 │
│                                                                             │
│   ▲ Vercel                                                                  │
│   ├── Builds the Next.js project                                            │
│   ├── Deploys to global CDN                                                 │
│   └── Provides hosting & SSL                                                │
│                                                                             │
│                           │                                                 │
│                           │  Custom domain DNS                              │
│                           ▼                                                 │
│                                                                             │
│   🌐 GoDaddy Domain                                                         │
│   └── Points your custom domain to Vercel                                   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
andy-business/
├── src/
│   └── app/
│       ├── page.tsx        ← Main landing page
│       ├── layout.tsx      ← Root layout (shared across pages)
│       ├── globals.css     ← Global styles (Tailwind)
│       └── favicon.ico     ← Browser tab icon
├── public/                  ← Static assets (images, etc.)
├── package.json            ← Dependencies & scripts
├── postcss.config.mjs      ← Tailwind v4 is wired in here (no tailwind.config.ts)
├── tsconfig.json           ← TypeScript configuration
└── next.config.ts          ← Next.js configuration
```

## 🔑 Environment variables

Copy `.env.example` → `.env.local` for local dev. The same keys must also be set
in **Vercel → Project → Settings → Environment Variables** for the live site.

| Key | Used by | Required? |
|-----|---------|-----------|
| `GEMINI_API_KEY` | `/api/analyze-driveway` (AI photo tool) | Only for that feature |

---

## 🚀 How to Make Changes

### Step 1: Edit Code in VS Code
- Open any file and make changes
- Use GitHub Copilot (Ctrl+I) to help write code

### Step 2: Save and Push to GitHub
```bash
git add -A
git commit -m "Your change description"
git push
```

### Step 3: Vercel Deploys Automatically
- Vercel detects the push
- Builds and deploys in ~1 minute
- Live on your domain!

---

## 🔧 Useful Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local development server |
| `npm run build` | Build for production |
| `git status` | Check what files changed |
| `git push` | Push changes to GitHub |

---

## 🌐 Links

| Service | URL |
|---------|-----|
| GitHub Repo | https://github.com/hallswebs/andy-business |
| Vercel Dashboard | https://vercel.com/dashboard |
| Live Site | https://hallslandscape.co.uk |
| Local Dev | http://localhost:3000 |

---

## 💡 Quick Tips

1. **Always test locally first** - Run `npm run dev` before pushing
2. **Small commits** - Make small, focused changes with clear messages
3. **Check Vercel** - If something breaks, check the deployment logs
4. **Ask Copilot** - Use AI to help write, debug, and improve code

---

*Built with the power of AI 🤖*
