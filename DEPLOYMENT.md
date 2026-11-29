# Deploying Studio Ayena to Vercel

A complete walkthrough — from a clean machine to a live, custom-domain storefront.
Estimated time: **8–12 minutes**.

The app is a standard Next.js 16 (App Router) project. Every route is statically
prerendered, so it deploys as pure edge-served HTML/CSS/JS with no database or
server-side secrets required.

---

## 0. What you need

| Requirement | Notes |
| --- | --- |
| Node.js **20 LTS or newer** | `node -v` — 22 is recommended |
| A Vercel account | Free Hobby plan is enough; Pro is required for commercial use |
| The code | Either the GitHub repo `arshpalf-oss/Studio-Ayena-B`, or a local copy |
| (Optional) A domain | e.g. `studioayena.com`, bought from any registrar |

---

## 1. Verify the build locally (2 min)

```bash
git clone https://github.com/arshpalf-oss/Studio-Ayena-B.git
cd Studio-Ayena-B
npm install
npm run build     # must finish with "✓ Compiled successfully"
npm start         # http://localhost:3000
```

If `npm run build` passes, Vercel's build will pass too — it runs the same command.

---

## 2A. Deploy from GitHub (recommended — gives you auto-deploy on every push)

### 2A.1 Push the branch to GitHub

If the work is not yet on GitHub:

```bash
git checkout arena/cd4d3ee1-studio-ayena-b
git push origin arena/cd4d3ee1-studio-ayena-b
```

Then open a pull request and merge it into `main` (or point Vercel at the branch
directly, see step 2A.4). Vercel deploys `main` by default.

### 2A.2 Import the project into Vercel

1. Go to <https://vercel.com/new>.
2. Sign in (GitHub / GitLab / Bitbucket / email).
3. If this is your first time, click **Install** next to your GitHub account so
   Vercel can read your repositories. Grant access to
   `arshpalf-oss/Studio-Ayena-B` (or the whole account).
4. Find **Studio-Ayena-B** in the repository list and click **Import**.

### 2A.3 Configure the build

Vercel detects Next.js automatically. Confirm these values:

| Setting | Value |
| --- | --- |
| Framework Preset | **Next.js** |
| Root Directory | `./` (leave empty) |
| Build Command | `next build` (default — do not change) |
| Output Directory | `.next` (default — do not change) |
| Install Command | `npm install` (default) |
| Node.js Version | **22.x** (Project → Settings → General) |

**Environment variables** (Settings → Environment Variables) — all optional:

| Key | Value | Environments |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` (no trailing slash) | Production |
| `NEXT_PUBLIC_SITE_URL` | `https://staging.your-domain.com` | Preview (optional) |

`NEXT_PUBLIC_SITE_URL` powers canonical URLs, `sitemap.xml`, `robots.txt` and
Open Graph tags. If you omit it, it falls back to `https://studioayena.com`.
You can also add it *after* the first deploy, once you know the Vercel URL, and
then redeploy.

### 2A.4 Deploy

Click **Deploy**.

Vercel will:

1. install dependencies,
2. run `next build` (≈ 20–40 seconds),
3. upload the static output to its CDN,
4. give you a production URL such as `https://studio-ayena-b.vercel.app`.

The build log ends with something like:

```
Route (app)
┌ ○ /
├ ○ /shop
├ ● /product/[slug]        (10 static paths)
...
✓ Generating static pages (34/34)
```

`○` = static, `●` = static with generated paths, `ƒ` = server-rendered. You
should see **no `ƒ` routes** in this project.

> **Deploying a non-`main` branch:** in the import screen choose *Git Branch* →
> `arena/cd4d3ee1-studio-ayena-b`. Vercel will treat it as a preview deployment.

---

## 2B. Deploy without GitHub (Vercel CLI — fastest)

Useful if you want a live URL in ~60 seconds from your own machine.

```bash
# 1. install the CLI once
npm i -g vercel

# 2. from the project root
cd Studio-Ayena-B

# 3. log in (opens the browser, or use --token)
vercel login

# 4. first deploy — creates the project and asks a few questions
vercel
#   Set up and deploy?                → y
#   Which scope?                      → your username/team
#   Link to existing project?         → n
#   What's your project's name?       → studio-ayena
#   In which directory is your code?  → ./  (press Enter)
#   Want to modify these settings?    → n

# 5. promote to production
vercel --prod
```

You will get:

* a preview URL for `vercel`
* a production URL for `vercel --prod` (e.g. `https://studio-ayena.vercel.app`)

To set the environment variable from the CLI:

```bash
vercel env add NEXT_PUBLIC_SITE_URL production
# paste: https://studio-ayena.vercel.app
vercel --prod        # redeploy so the value is baked in
```

---

## 3. Connect a custom domain

1. In the Vercel dashboard open your project → **Settings → Domains**.
2. Type your domain (`studioayena.com`) and click **Add**.
3. Also add the `www` version (`www.studioayena.com`) and choose one as the
   **primary** redirect target (Vercel offers the redirect toggle for you).
4. Vercel shows the DNS records to create at your registrar:

   **Option A — apex/root domain (`studioayena.com`)**
   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `76.76.21.21` |

   **Option B — subdomain (`www` or `shop`)**
   | Type | Name | Value |
   | --- | --- | --- |
   | CNAME | `www` | `cname.vercel-dns.com` |

   > Always copy the exact values Vercel shows you — they occasionally change.

5. Wait for propagation (usually 2–30 minutes, can be up to 48 h). Vercel issues
   a free TLS certificate automatically; the padlock appears once DNS verifies.

6. Update `NEXT_PUBLIC_SITE_URL` to the live domain and redeploy so metadata and
   the sitemap use it:

   ```bash
   vercel env rm NEXT_PUBLIC_SITE_URL production
   vercel env add NEXT_PUBLIC_SITE_URL production   # https://studioayena.com
   vercel --prod
   ```

> **Registrar tip:** if your registrar (GoDaddy, Namecheap, Cloudflare) proxies
> traffic ("orange cloud"), switch the records to **DNS only** first — the proxy
> can interfere with Vercel's certificate validation.

---

## 4. Post-deploy checklist

Open these URLs on the live domain and confirm:

- [ ] `/` — hero image loads, type is Cormorant Garamond + Jost, animations run
- [ ] `/shop` — product grid renders, filters + sorting work, URL updates
- [ ] `/product/chateau-verre` — gallery, size picker, engraving, reviews
- [ ] Add to cart → the drawer slides out → reload the page → **the cart persists**
- [ ] `/checkout` — validation messages appear on empty fields → confirmation screen
- [ ] `/atelier` — the live preview changes as you pick silhouette/frame/glass
- [ ] `/journal`, `/about`, `/contact`, `/shipping`, `/care`, `/gift`
- [ ] `/sitemap.xml` and `/robots.txt` return your production URLs
- [ ] A non-existent URL (`/hello`) renders the branded 404
- [ ] Mobile: resize to 375 px — no horizontal scrolling, filters open as a drawer
- [ ] Lighthouse (Chrome DevTools → Lighthouse → Mobile) — expect 90+ on
      Performance / Accessibility / Best Practices / SEO

Performance notes baked in: AVIF/WebP conversion + responsive `sizes` via
`next/image`, self-hosted subset fonts (no Google Fonts request), long-lived
`Cache-Control` on `/images/*`, zero client-side date/time hydration mismatches.

---

## 5. Environment variables reference

| Key | Required | Example | Effect |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | optional | `https://studioayena.com` | Canonical URLs, sitemap, robots, OG images |

Nothing else is needed. There is **no database** and **no payment provider**:
the checkout is a demo that validates input and shows an order confirmation
locally. (More on this below.)

---

## 6. Going live for real — the two things to swap

### 6.1 Payments

`src/components/checkout/CheckoutClient.tsx` currently fabricates an order ID
after validating card fields. To take real money:

1. Create a Stripe account and add `STRIPE_SECRET_KEY` +
   `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` in Vercel.
2. Add a route handler `src/app/api/checkout/route.ts` that creates a
   `PaymentIntent` (or a Checkout Session) server-side.
3. Install `@stripe/stripe-js` and mount `<PaymentElement />` in place of the
   card fields in step 2 of the checkout.
4. Confirm the payment client-side, then clear the cart only on success.

Never put secret keys in `NEXT_PUBLIC_*` variables.

### 6.2 A real catalogue

Products live in `src/data/products.ts` (typed, 10 entries). To move to a CMS:

* **Sanity / Contentful / Shopify Storefront API:** fetch in a Server Component
  and map the response to the `Product` type in `src/data/types.ts`. Because
  every page is static, add `export const revalidate = 3600` to refresh hourly, or
  use `revalidatePath` from a webhook.
* **Keep the images** in `public/images/products/` and preserve the filenames —
  the art-directed crops (`focus`, `zoom`) in the data file keep working.

---

## 7. Common problems

| Symptom | Fix |
| --- | --- |
| Build fails: `npm ERR! ERESOLVE` | Delete `node_modules` + `package-lock.json`, run `npm install` locally, commit the new lockfile |
| `Invalid src prop … hostname not configured` | Every image here is local. If you add a remote CDN, allow its host in `next.config.ts` → `images.remotePatterns` |
| Fonts look like Times New Roman | Fonts are self-hosted via `@fontsource`; make sure the imports at the top of `src/app/layout.tsx` were not removed |
| Images 404 on the live site | Filenames are case-sensitive on Vercel (Linux). Keep them exactly as in `src/data/products.ts` |
| Domain shows "Invalid Configuration" | DNS not verified yet, or proxy enabled at the registrar. Use the exact records Vercel shows, DNS-only |
| Preview deployment shows `localhost` links | Set `NEXT_PUBLIC_SITE_URL` for the Preview environment too |
| Changes not appearing | Vercel caches `/_next/static` aggressively; redeploy. Client-side data (cart) also persists in `localStorage` — "Clear site data" to reset |

---

## 8. Everyday workflow after launch

```bash
# new work
git checkout main
git pull
git checkout -b feature/winter-edit
# ...edit...
npm run build            # always build before pushing
git commit -am "Add winter edit"
git push -u origin feature/winter-edit
```

Open a pull request → Vercel posts a **Preview URL** on the PR → review it →
merge → Vercel deploys **Production** automatically. Rollbacks live under
Deployments → ⋯ → **Promote to Production**.

### Useful Vercel CLI commands

```bash
vercel ls                 # list deployments
vercel logs <deployment>  # stream logs
vercel env ls             # list env vars
vercel domains ls         # domains on the project
vercel rollback           # roll back to the previous production deploy
vercel --prod             # deploy current folder to production
```

---

## 9. Costs & limits (as of 2026)

* **Hobby (free):** plenty for this site — 100 GB fast data transfer/month,
  unlimited static deployments, free TLS. Not licensed for commercial use, so a
  commercial storefront needs Pro.
* **Pro ($20/user/month):** commercial use, 1 TB transfer, team members,
  analytics, password-protected previews, spend management.
* Custom domain: free to connect; you only pay your registrar (~£10–15/year).

That's everything. Import → Deploy → point your domain → you are open for
business.
