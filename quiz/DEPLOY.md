# Host Your Quiz App (Free Options)

## Option 1: Netlify Drop (Easiest – No Account Required for Preview)

1. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Drag and drop the **quiz** folder onto the page
3. You’ll get an instant live URL like `https://random-name.netlify.app`
4. Sign up to keep the site and use a custom domain

---

## Option 2: GitHub Pages

1. Create a new repository on GitHub (e.g. `quiz-app`)
2. Push the contents of the **quiz** folder to the repo
3. Go to **Settings → Pages**
4. Source: **Deploy from a branch**
5. Branch: **main** (or **master**), folder: **/ (root)**
6. Save — your site will be at `https://YOUR_USERNAME.github.io/quiz-app`

---

## Option 3: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. In a terminal, go to the quiz folder: `cd quiz`
3. Run: `vercel`
4. Log in or create an account when asked
5. Follow the prompts; you’ll get a live URL

---

## Option 4: Cloudflare Pages

1. Go to **[pages.cloudflare.com](https://pages.cloudflare.com)**
2. Click **Create a project** → **Direct Upload**
3. Upload the **quiz** folder as a zip (select all files, right‑click → Compress)
4. Deploy — you’ll get a URL like `https://your-project.pages.dev`

---

## Option 5: Surge.sh

1. Install: `npm install -g surge`
2. In the quiz folder: `surge .`
3. Enter email and password to create an account (first time only)
4. You’ll get a URL like `https://something.surge.sh`
