# WONDERS HUB — Website Source Code

**ALLTIME GOD AND WONDERS HUB** storefront, built with plain **HTML, CSS and JavaScript**.
No build step, no framework, nothing to install. Open it in VS Code, or host it on Netlify.
The layout is responsive for phones and tablets (portrait and landscape), with large touch targets and a swipeable category filter row.

## Files

| File | What it does |
|---|---|
| `index.html` | The page structure and text (hero, shop, iCloud, custom request, FAQ, footer) |
| `styles.css` | All the design: colours, layout, phone/desktop responsive styles |
| `config.js` | **Edit this one** — prices, WhatsApp number and email |
| `app.js` | Renders products, search, filters (incl. Top picks), product detail view, WhatsApp links, custom form |
| `assets/` | Original product artwork (SVG, one per product) + the two iCloud “storage full” screenshots |
| `README.md` | This guide |

## Preview it on your computer (VS Code)

**Easiest:** double-click `index.html` — it opens in your browser and works.

**Better (recommended):** use a small local server so everything behaves exactly like online:

1. Open the `wonders-hub-netlify` folder in **VS Code** (File → Open Folder).
2. Install the free **Live Server** extension (Extensions icon → search “Live Server”).
3. Right-click `index.html` → **Open with Live Server**.

No Live Server? If you have Python installed, run this in the folder and open `http://localhost:8000`:

```bash
python -m http.server 8000
```

## Host it on Netlify

### Option A — Drag and drop (fastest, no account setup beyond Netlify)

1. Go to [app.netlify.com](https://app.netlify.com) and sign in (free).
2. On the dashboard, find the box that says **“Drag and drop your site folder here”**
   (or **Add new site → Deploy manually**).
3. Drag the **`wonders-hub-netlify` folder** itself onto that box —
   or drag **`wonders-hub-netlify.zip`** (the ZIP already has `index.html` at its root, which Netlify needs).
4. Netlify gives you a live link like `https://your-site-name.netlify.app`.
5. To update the site later: edit your files, then drag the folder/ZIP onto the
   **Deploys** page of your site again (Deploy manually / drag to update).

### Option B — Git deploy (auto-updates when you push)

1. Put this folder in a GitHub repository.
2. In Netlify: **Add new site → Import an existing project** → choose the repo.
3. Build command: **leave empty**. Publish directory: **`.`** (the root folder).
4. Deploy. Every `git push` now updates the live site automatically.

### Change your site name / custom domain

In Netlify: **Site configuration → Site details → Change site name** for a nicer
`netlify.app` address, or **Domain management** to connect your own domain.

## Editing the shop (config.js)

Open `config.js` — it is commented in plain English. You can change:

- **Prices** — edit the `price` number on any product (e.g. Netflix `price: 30`).
- **WhatsApp number** — `whatsappNumber` (digits only, with country code) and `whatsappDisplay`.
- **Email** — `email`.
- **Hide a product** — set `available: false` on it.
- **Top picks** — set `topPick: true` to badge a product, list it first, and include it in the Top picks filter.
- **Product artwork / details** — each product has `image`, `imageAlt`, a short `benefit` line and `features` bullets shown on the card and in the tap-to-open detail view. To use a real photo later, drop it in `assets/` and point `image` at it.

After any edit: save, preview locally, then redeploy to Netlify (drag-drop again or `git push`).

## Important: what this static version does NOT have

This is a **static** website (files only). Compared with the Muse-hosted version:

- ❌ **No private owner panel** — you edit prices and shop settings in `config.js` instead.
- ❌ **No database / enquiry storage** — taps and form submissions are not saved anywhere.
- ✅ **Orders go straight to WhatsApp** (+233 50 062 0727) with the message already written.
- ✅ **Email links** open the customer's email app addressed to otiagyeman85@gmail.com.

That is normal for a static site and is all this shop needs: customers browse, tap a product to view its details,
tap Order, and chat with you on WhatsApp.

## Shop rules shown on the site

- WhatsApp orders only: **+233 50 062 0727** · Email: **otiagyeman85@gmail.com**
- Confirm availability, final price and expected delivery time on WhatsApp
- **Payment first**, using the instructions given on WhatsApp; delivery follows
- Delivery time depends on the product
- If the shop can't deliver, the customer won't be made to pay — full refund if already paid
- Apple iTunes Codes: no fixed price (exchange rate changes) — ask for today's price

## Live website

https://wonders-hub.pages.dev/ (Cloudflare Pages)

## GitHub safety

- This is a static site: it needs **no `.env` file and contains no secrets**.
- `.gitignore` blocks `.env`, `.env.*`, keys and credential files from ever being committed.
  Only `.env.example` (names only, no real values) is allowed.
- `config.js` holds public shop information only (prices, WhatsApp number, email) —
  the same information customers see on the website.
- To update the live site after pushing to GitHub, redeploy on Cloudflare Pages
  (or connect the GitHub repo to Cloudflare Pages for automatic deploys).
