# Ugandans in Italy — Community Website

A static site (no backend, no server required) for the Ugandan community in Italy:
intro, a self-updating events calendar, a business directory, and community leadership.

## Files
- `index.html` — page structure
- `styles.css` — all visual design
- `script.js` — **the only file you usually need to edit**
- `assets/` — put leadership and business photos here

## How to update the events calendar
Open `script.js`, find the `EVENTS` array near the top, and copy/edit a block:

```js
{
  date: "2026-09-06",        // YYYY-MM-DD — controls sorting and upcoming/past
  time: "10:00 AM",
  title: "Back-to-School Orientation for New Students",
  city: "Milan",
  tag: "Students",            // short label shown as a pill
  link: ""                    // optional URL, leave "" if none
}
```
Save the file and refresh the page — events automatically sort by date and
split into "Upcoming" / "Past" tabs. No rebuild step needed.

## How to add a business
Edit the `BUSINESSES` array in `script.js` the same way — name, category,
one-line description, city, and a contact link.

## How to add leadership photos
Edit the `LEADERS` array in `script.js`. For each leader:
1. Drop the photo file into `assets/` (e.g. `assets/chairman.jpg`)
2. Set `photo: "assets/chairman.jpg"` and fill in `name` and `bio`

Until a photo is added, the card shows the person's initials as a placeholder,
so the page never looks broken while you're waiting on photos.

## How to publish it
**GitHub Pages (free, recommended):**
1. Create a new GitHub repo and push these files to it.
2. Repo Settings → Pages → set source to the `main` branch, root folder.
3. Your site will be live at `https://<username>.github.io/<repo-name>/`.

**Any other static host** (Netlify, Vercel, a shared hosting cPanel, etc.)
also works — just upload the four files/folders as-is.

## Notes
- Community stats under the hero (member count, cities, founding year) live
  in the `COMMUNITY_STATS` array in `script.js` — update those numbers as
  the community grows.
- The site is fully responsive and works on phones, and the mobile menu
  collapses into a hamburger under ~880px width.
