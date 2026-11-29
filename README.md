# Ugandans in Italy – website

The official website of **Ugandans in Italy**: a connected, visible and thriving Ugandan community in Italy.

It is a plain static website (HTML, CSS and a little JavaScript). There is nothing to install or build, so it runs on GitHub Pages as it is.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page in English |
| `it.html` | Home page in Italian (the EN / IT switch moves between the two) |
| `president.html` | Message from the President |
| `guide.html` | Newcomer's guide: first things to do when you arrive in Italy |
| `styles.css` | Shared styles and the phone/tablet layout rules |
| `script.js` | "See more" buttons, gallery albums, business search and the contact form |
| `images/` | All photos and logos used on the site |

## Put the site online with GitHub Pages

1. Upload every file above, including the whole `images` folder, to the main branch of this repository. `index.html` must sit at the top level of the repository, not inside a folder.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, then **Save**.
4. After a minute or two, the page shows the site's address, for example `https://<your-username>.github.io/<repository-name>/`.

### Using the ugandansinitaly.com domain

1. In **Settings → Pages → Custom domain**, enter `ugandansinitaly.com` and save. GitHub adds a `CNAME` file to the repository.
2. At the company where the domain is registered, add the DNS records GitHub lists in its documentation ("Managing a custom domain for your GitHub Pages site"): four `A` records for the bare domain and a `CNAME` record for `www` pointing to `<your-username>.github.io`.
3. Once the domain works, tick **Enforce HTTPS** in the same settings page.

## How the forms work

- **Newsletter:** the button opens the Google Form.
- **Contact form:** "Send message" opens the visitor's own email app with a message to ugandansinitaly@gmail.com already filled in. Nothing is stored on the website.
- **WhatsApp community and membership requests:** these open an email to ugandansinitaly@gmail.com.

## Making changes

- **Text:** edit `index.html` for English and `it.html` for Italian. Remember to change both so the two languages stay the same.
- **Photos:** put the new image in `images/` and change the matching `src="images/..."` in the HTML. Keep photos under about 1,400 px wide so the site loads quickly on phones.
- **Events, leaders and businesses:** each one is a block of HTML in `index.html` and `it.html`; copy an existing block and change the text.

Commit the changes, and GitHub Pages republishes the site automatically within a few minutes.

## Before launch

- Replace the placeholder text in the About section: "[Our story: how and why the initiative started.]"
- Ask a native Italian speaker to read `it.html`.
- Add a privacy policy and cookie policy page (the footer mentions them; this is needed under GDPR because the site links to forms that collect personal data).
