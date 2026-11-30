# Ahli Al-Sifah Team · فريق أهلي السيفة

Squad page and membership registration for Ahli Al-Sifah Team (est. 2010).

- **Members** open the link on any phone with **no account**: they choose *Player* or *Management*, choose *Existing / New / From another team*, add their photo and details, upload a copy of their ID (plus a resignation document if they come from another team), and sign the matching contract. They get a code (e.g. `AAS-7K3P9QX2`) to check their status and download their contract PDF.
- **Admins** sign in to approve requests, open ID copies and resignation documents, print contracts and the team roster, invite members by WhatsApp, edit the contract terms, manage admins, and see the activity log (who approved whom, and when).
- English and Arabic, mobile-friendly, PDFs in either language.

Hosting: **GitHub Pages** (the website) + **Supabase** free tier (database, private file storage, admin login).

---

## Go live in 4 steps (about 15 minutes)

### 1. Create the Supabase project
1. Go to <https://supabase.com>, sign up (free) and click **New project**. Pick a name (e.g. `ahli-alsifah`), a database password, and the region closest to Oman (e.g. *Middle East (Bahrain)* or *Central EU (Frankfurt)*).
2. When it's ready, open **SQL Editor → New query**, paste everything from [`supabase/schema.sql`](supabase/schema.sql) and click **Run**. This creates the tables, the security rules and the two storage buckets.
3. Open **Project Settings → API** and copy:
   - **Project URL**
   - **anon public** key

### 2. Put the keys in `config.js`
Edit `config.js` in this repo (on GitHub: open the file → ✏️ edit):

```js
window.AAS_CONFIG = {
  SUPABASE_URL: "https://YOUR-PROJECT.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOi...",
  SITE_URL: "https://salehaljabri990.github.io/ahli-alsifah/"
};
```

The anon key is meant to be public. The database rules only let visitors **submit** an application and read the approved squad; applications, phone numbers, ID numbers and documents are readable **only by admins**.

### 3. Turn on GitHub Pages
Repo → **Settings → Pages** → *Source: Deploy from a branch* → Branch **main**, folder **/ (root)** → **Save**.
After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

In Supabase → **Authentication → URL Configuration**, set **Site URL** to that same address (so admin sign-up emails link back to the site).

### 4. Make yourself the owner
1. Open the live site → **Admin** → choose a **username** and password → **Create admin account**. (In Supabase → Authentication → Sign In / Providers → Email, turn **Confirm email** off — usernames have no inbox.)
2. In Supabase **SQL Editor**, run (with your email):
   ```sql
   insert into public.admins (user_id, email, name, is_owner)
   select id, email, 'Saleh Aljabri', true from auth.users where email = 'YOUR_USERNAME@users.ahli-alsifah.app'
   on conflict (user_id) do update set is_owner = true;
   ```
3. Back on the site → **Admin** → **Sign in**. You now have the full admin desk.

To add more admins: they create an admin account on the site with a username, then you add their username in **Admin → Admins**.

**Invite links:** registration only works through an invite link. Create one in **Admin → Invite members**, choose how long it is valid (1–30 days or a date) and optionally a maximum number of sign-ups, then share it on WhatsApp. You can revoke a link at any time.

---

## Files

| File | What it is |
|---|---|
| `index.html` | Page layout and design |
| `app.js` | All the logic: sign-up wizard, admin desk, PDFs, translations, contract text |
| `config.js` | Your Supabase URL and key |
| `logo.png` | Team crest |
| `supabase/schema.sql` | Database tables, security rules and storage buckets |

## Good to know
- **Privacy:** ID copies and resignation documents are stored in a private bucket; admins open them through short-lived links. Removing a member also deletes their files.
- **Contract versions:** when the owner publishes new terms (Admin → Contracts), new applicants sign the new version; existing members keep the version they signed, and their PDF shows that version.
- **Spam:** the form is open to anyone with the link. If you ever get junk sign-ups, remove them in the admin desk; Supabase can also add a CAPTCHA (Authentication → Bot protection) if needed.
- **Free tier limits:** Supabase free gives 500 MB database and 1 GB file storage — enough for thousands of members. Free projects pause after a week with no visits; open the dashboard to resume.
