# INMEH Hub OS — Deployment Guide

## What's in this package
- `index.html`    — The complete INMEH Hub OS application (pre-compiled, no dependencies)
- `server.js`     — Node.js server for self-hosting
- `package.json`  — Node package config
- `netlify.toml`  — Netlify deployment config

---

## Option 1: Netlify (FREE — recommended, live in 2 minutes)

1. Go to https://netlify.com → Sign up free
2. Click **"Add new site"** → **"Deploy manually"**
3. Drag this entire folder onto the Netlify drop zone
4. Your app is live at a URL like `https://random-name-123.netlify.app`

**Add a custom domain (e.g. os.inmeh.ie):**
1. In Netlify → Site settings → Domain management → Add custom domain
2. Enter your domain (e.g. `os.inmeh.ie`)
3. Netlify gives you DNS records — add them in your domain registrar
4. SSL certificate is automatic and free
5. Done — your OS is live at your own domain

---

## Option 2: Vercel (FREE)

1. Go to https://vercel.com → Sign up free
2. Click **New Project** → **Browse** → Upload this folder
3. Deploy → live in 60 seconds
4. Add custom domain in Project Settings → Domains

---

## Option 3: GitHub Pages (FREE)

1. Create a GitHub account → New repository (name it `inmeh-os`)
2. Upload `index.html` to the repository
3. Settings → Pages → Source: main branch → Save
4. Live at `https://yourusername.github.io/inmeh-os`

Custom domain: Add a `CNAME` file containing your domain, then configure DNS.

---

## Option 4: Self-host on a VPS (£5/month — DigitalOcean, Hetzner, etc.)

```bash
# On your server:
git clone <your-repo> || upload files via FTP/SCP
cd inmeh-hub-os
node server.js

# To keep running 24/7:
npm install -g pm2
pm2 start server.js --name inmeh
pm2 save
pm2 startup
```

Add Nginx as a reverse proxy for HTTPS with your domain:
```nginx
server {
    server_name os.inmeh.ie;
    location / {
        proxy_pass http://localhost:3000;
    }
}
```
Then: `certbot --nginx -d os.inmeh.ie` for free SSL.

---

## Option 5: Railway (FREE tier, easiest VPS)

1. Go to https://railway.app
2. New Project → Deploy from GitHub or upload
3. Set start command: `node server.js`
4. Gets a `.railway.app` URL instantly
5. Add custom domain in settings

---

## Sharing with your team

Once deployed at a URL (e.g. `https://os.inmeh.ie`):

- **CEO (you):** Log in with `ceo@inmeh.ie` / PIN `1234` (change this immediately)
- **Team members:** Go to the URL → "Create account" → enter the invite code from Access & Sharing
- **Investors:** You control what they see — create a "Board Director" role with limited access

**Important:** Each person's data is stored in THEIR browser's localStorage.
This means everyone shares the same URL but has their own session.
For shared data across all users, you would need a backend database (contact a developer).

---

## Updating the app

When a new version of `index.html` is ready:
1. Replace `index.html` in your hosting
2. Netlify/Vercel: drag and drop the new file → instant update
3. All users get the update on next page load
4. Data in localStorage is preserved

---

## Security notes

- PINs are hashed (one-way) before storage — never stored in plain text
- Sessions are stored in localStorage (browser-side only)
- The CEO invite code prevents random signups
- For production with sensitive data, consider adding a proper backend

---

## Your default login

| Field | Value |
|-------|-------|
| URL   | Your deployed URL |
| Email | ceo@inmeh.ie |
| PIN   | 1234 |

**Change your PIN immediately** via Access & Sharing → Team Accounts → Change PIN
