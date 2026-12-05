# Charlie’s Chairs website

Upholstery, restoration, custom builds and fabric sales: Charles Parks, Grand Rapids, MI.
Plain HTML/CSS/JavaScript (no build step) on GitHub Pages, with Supabase for the database, private photo storage and the admin login.
Website by SAP Development Solutions, LLC.

## What’s built and tested

| Area | Status |
| --- | --- |
| Brand: Charles’s business card. The home page opens on a live “digital business card” (wordmark, Upholstery/Fabric Sales · Brasstack, tap-to-call/text/email, Save contact (.vcf), Share), with the two chairs from the card. Black and copper-gold with cream reading sections; the card is the link preview image | Built and tested |
| Pages: Home, Our Work, Services, Shop, Fabrics, YouTube, About, FAQ & Process, Contact, Request a Quote, Policies, Admin, 404 | Built and tested |
| **Photo-first quote form**: up to 10 photos from phone camera or library, previews, remove, per-photo upload status, retry without re-uploading, reference number only after the request is saved | Built and tested |
| **Customer photos are private**: visitors can only add photos to a random folder; nobody but admins can list or open them (1-hour links) | Built and tested |
| Spam protection: hidden trap field, 5 requests per email per day, 60 per hour site-wide, server-side validation | Built and tested |
| **Admin** (`admin.html`): requests with photos, status, private notes, email/call/text buttons, CSV export; Our Work (before/after), Shop (draft/available/reserved/sold), Fabrics, YouTube videos, FAQ, Settings (contact, hours, address, YouTube channel, policies); audit log | Built and tested |
| Shop + fabrics: search and filters, detail view with photo gallery and full-screen viewer, “Ask about this piece”, “Request this fabric”, “Request a swatch” | Built and tested |
| Online checkout | **Not enabled on purpose.** Purchases and fabric orders go through an inquiry. Stripe or Square can be added later without rebuilding the catalog. |
| Email alerts for new requests | **Not set up yet.** Charles checks the Admin page (new requests show a red count). See “Later”. |
| Tests | 13 database tests + 156 browser checks (phone to desktop, keyboard, WCAG 2.2 AA scan, privacy and admin lockout) all pass |

Nothing is made up: no reviews, prices, inventory, hours, timelines, delivery promises or videos. Empty sections show a tidy “coming soon” until Charles adds real content in the Admin page.

## Put it online

### 1. Supabase (database + photo storage), about 10 minutes
Charlie’s Chairs uses the **existing A MAE Zing Deals Supabase project**. Its tables live in their own **`charlies`** schema, so they never mix with A MAE Zing’s tables (both sites have a `products` table), and the setup script only changes permissions inside `charlies`. Tested: A MAE Zing’s tables, permissions, rules and photo bucket are identical before and after.

1. Open the A MAE Zing Deals project at supabase.com.
2. **SQL Editor → New query** → paste ALL of `supabase/migrations/0001_charlies_chairs.sql` → **Run**. (It also creates two photo buckets, `inquiry-photos` and `site-media`, separate from A MAE Zing’s `product-images`.)
3. **Project Settings → Data API → Exposed schemas**: add **`charlies`** (keep `public` there too) → **Save**. Without this the site can’t reach its data.
4. **Authentication → URL Configuration**: leave the Site URL alone. Under **Redirect URLs**, *add* `https://junearness.github.io/Charlie-S-Chairs/admin.html` (this lets Charles reset his password).
5. **Authentication → Sign In / Providers**: **Allow new users to sign up** should already be OFF (A MAE Zing needs it off too). Leave it off.
6. **Authentication → Users → Add user**: `parkscharles838@gmail.com` and a strong password; tick **Auto Confirm User**.
7. **SQL Editor**: run `supabase/make-me-admin.sql`. It makes that login an admin of Charlie’s Chairs **only**. A MAE Zing admins don’t get into Charlie’s admin page, and Charles doesn’t get into A MAE Zing’s.
8. **Project Settings → API Keys**: copy the **Project URL** and the **publishable** key into `data.js` (`supabaseUrl`, `supabaseKey`). Leave `supabaseSchema: "charlies"` as is. Never use the secret / service_role key.

### 2. GitHub Pages
The site lives in the existing repository **JuneArness/Charlie-S-Chairs**.
1. Unzip the update, then **Add file → Upload files** in two batches: first every loose file, then the `supabase` folder. **Commit changes** right after each batch finishes loading (a long wait causes an HTTP 400).
2. **Settings → Pages** should already say **Deploy from a branch → main → / (root)**.
3. Open `https://junearness.github.io/Charlie-S-Chairs/` and press Ctrl+Shift+R.

## Confirm with Charles before launch

- **Business name**: the cards say **Charlie’s Chairs**; the brief said “Charles’s Chairs.” The site uses the card. Confirm.
- **Address**: card says `436 Northpark NE, Grand Rapids, MI 49525`. A public listing shows “Brass Tack House of Upholstery” at `436 N Park St NE`. Until Charles confirms, the site shows the card wording with “Please call or email before visiting” and **no map**. Tick “Address confirmed” in Admin → Settings to show the map link.
- **“Brasstack”** on the card: what it means and whether to feature brass-tack / nailhead trim as a service. Not featured yet.
- Hours, service area, pickup/delivery, payment methods, returns (Admin → Settings).
- The YouTube channel link and videos (Admin → Settings and Videos).
- The two chairs on the card are shown as Charles’s work (per Charles). If one is award-winning, get the award name, giver and year before the site says so.
- Real, unedited photos of finished work for Our Work, pieces for sale and fabrics.
- Have the privacy notice and policies reviewed.

## Later

- **New-request email alerts**: a Supabase Database Webhook or Edge Function that emails Charles when a request arrives (needs an email sender such as Resend).
- **Online checkout** for pieces/fabric with Stripe or Square, once prices, tax, pickup/shipping and returns are decided.
- **Free plan pauses** a project after about a week without activity (as far as I know). A paused project can’t receive quote requests (the form then tells visitors to call or text Charles). Visit the Admin page weekly, or upgrade to Pro (about $25/month, estimate).

## Files

| File | Purpose |
| --- | --- |
| `data.js` | Supabase connection + fallback contact details + quote-form choices |
| `*.html` | Pages |
| `style.css` | Design (colors at the top) |
| `api.js` | Talks to Supabase |
| `site.js` | Fills public pages (shop, fabrics, work, videos, FAQ, contact) |
| `quote.js` | Quote form + photo uploads |
| `admin.js` | Admin dashboard |
| `supabase.js` | Official Supabase client (bundled) |
| `supabase/migrations/0001_charlies_chairs.sql` | Database, storage buckets and security rules |
| `supabase/make-me-admin.sql` | Gives Charles’s login admin access |
| `card-chair-left.webp`, `card-chair-right.webp` | The two chairs from the business card |
| `business-card.jpg` | The printed card (linked from the home page) |
| `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` | Icons and link preview |
| `sitemap.xml`, `robots.txt` | Search engines |
