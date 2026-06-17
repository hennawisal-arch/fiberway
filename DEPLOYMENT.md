# Deploying Fibreway

This guide covers a realistic, low-cost deployment using three free-tier services:

- **MongoDB Atlas** — hosted database
- **Render** (or Railway) — Express backend
- **Vercel** (or Netlify) — React frontend

Total cost: $0/month to start. You can later add a custom domain and paid
tiers as traffic grows.

## 1. Database — MongoDB Atlas

1. Create a free account at mongodb.com/cloud/atlas and create a new free
   "M0" cluster.
2. Under **Database Access**, create a database user with a strong
   password (not your Atlas account password).
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere)
   for simplicity, or your hosting provider's specific IP ranges for
   tighter security.
4. Click **Connect** on your cluster, choose "Drivers", and copy the
   connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/fibreway?retryWrites=true&w=majority`
5. Replace `<username>`/`<password>` with the database user you created,
   and make sure the database name (`fibreway`) is included before the `?`.

Save this connection string — it's your `MONGO_URI`.

## 2. Backend — Render

1. Push this project to a GitHub repository (see "Getting your code onto
   GitHub" below if you haven't done this before).
2. Create a free account at render.com and click **New > Web Service**.
3. Connect your GitHub repo. Render will detect `render.yaml` in the repo
   root and pre-fill most settings; otherwise set them manually:
   - **Root directory**: `server`
   - **Build command**: `npm install`
   - **Start command**: `node server.js`
4. Add environment variables (Render dashboard → Environment):
   - `NODE_ENV` = `production`
   - `MONGO_URI` = the connection string from step 1
   - `JWT_SECRET` = a long random string (Render can generate one, or run
     `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
     locally and paste the result)
   - `CLIENT_ORIGIN` = leave blank for now, you'll set this after deploying
     the frontend in step 3
5. Deploy. Render gives you a URL like `https://fibreway-api.onrender.com`.
6. Seed the database: in the Render dashboard, open a Shell for your
   service and run `npm run seed` (or run it locally pointed at your Atlas
   `MONGO_URI` before deploying, which works just as well).
7. Visit `https://fibreway-api.onrender.com/api/health` — you should see
   `{"status":"ok"}`.

**Note:** Render's free tier spins down after inactivity and takes ~30
seconds to wake on the next request. This is fine for a demo/MVP; upgrade
to a paid instance to avoid cold starts for a live client site.

## 3. Frontend — Vercel

1. Create a free account at vercel.com and click **Add New > Project**.
2. Import the same GitHub repo. Set:
   - **Root directory**: `client`
   - **Framework preset**: Vite (Vercel usually detects this automatically)
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
3. Add an environment variable:
   - `VITE_API_URL` = `https://fibreway-api.onrender.com/api` (use your
     actual Render URL from step 2, keep the `/api` suffix)
4. Deploy. Vercel gives you a URL like `https://fibreway.vercel.app`.

## 4. Connect the two

Go back to Render, open your backend service's environment variables, and
set:
- `CLIENT_ORIGIN` = `https://fibreway.vercel.app` (your actual Vercel URL)

Save — Render will redeploy automatically. This locks down CORS so only
your deployed frontend (not just anyone) can call your API with a user's
login token.

## 5. Verify end to end

1. Visit your Vercel URL.
2. Browse the public site — Home, Products, Services should load and the
   product catalog should populate (confirms the frontend can reach the
   backend).
3. Go to `/login` and sign in with a seed account
   (`admin@fibreway.com` / `password123`).
4. You should land on the dashboard. Try submitting a quote request from
   the public `/quote` page, then check it appears in the admin's
   Quotes & Leads table.

If the catalog doesn't load or login fails, check your browser's dev tools
Network tab for the failing request — it's almost always one of: wrong
`VITE_API_URL`, missing `CLIENT_ORIGIN` (CORS blocked), or the Atlas
`MONGO_URI` having the wrong password or a network-access IP restriction.

## Getting your code onto GitHub (if you haven't done this before)

```bash
cd fibreway
git init
git add .
git commit -m "Initial commit"
```

Then create a new empty repository on github.com (don't initialize it with
a README), and run the two commands GitHub shows you afterward, which look
like:

```bash
git remote add origin https://github.com/your-username/fibreway.git
git branch -M main
git push -u origin main
```

## Custom domain (optional, later)

Both Render and Vercel support adding a custom domain for free — you just
point your domain's DNS at them. Update `CLIENT_ORIGIN` on Render to match
your new frontend domain once that's live, or CORS will start blocking
requests again.

## Alternative providers

This same setup works almost identically on:
- **Railway** instead of Render (uses the included `Procfile`)
- **Netlify** instead of Vercel (uses the included `client/public/_redirects`
  file for the same SPA-routing fallback `vercel.json` provides)

The environment variables (`MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`,
`VITE_API_URL`) are the same regardless of which provider you pick.
