# Sociālās aprūpes centrs „Dižieres” — website

A one-page website in three languages: Latvian (LV), English (EN) and Russian (RU).
It is published on GitHub Pages: https://ywette.github.io/dizieres/

**To change texts, photos, prices or sections, edit the files in the `content/` folder.**
You do not need to touch the HTML or the JavaScript code.

---

## 1. Files and folders

```
index.html                 Page frame (header, footer, empty area for sections). Rarely edited.
content/                   ALL PAGE CONTENT. This is where you edit.
  sections.js              Which sections appear and in which order
  site.js                  Phones, email, address, social media, menu button, footer
  popup.js                 "18 jaunas vietas" popup window
  privacy.js               Privacy policy (window opened from the form consent line and the footer)
  sections/                One file per section:
    hero.js                  First screen: title, sentence, buttons, main photo
    values.js                "Mūsu vērtības" cards
    about.js                 "Par mums" text and photo
    gallery.js               Gallery photos and video
    services.js              "Mūsu pakalpojumi" list
    prices.js                "Mūsu pakalpojumu cenas" price cards
    additional-services.js   Short-term stay
    comparison.js            "Pakalpojumu salīdzinājums" table
    contact-form.js          Contact form texts and settings
    legal-details.js         "Juridiskā informācija un rekvizīti" (legal details, not in the menu)
css/style.css              Design: colours, fonts, spacing
js/render.js               Builds the page from content/ (do not edit)
js/script.js               Behaviour: menu, language switch, popup, form sending (do not edit)
js/translations.js         EN/RU interface texts: browser tab title, Google description, screen-reader labels
images/logo/               Logo
images/photos/             Photos used on the page
images/photos/mobile/      Lighter 800 px wide copies of the same photos, loaded on phones
videos/                    Videos used on the page
```

Each file in `content/` starts with a comment explaining all its fields.

---

## 2. How texts are written

Every text has the three languages next to each other:

```js
title: {
  lv: "Mūsu vērtības",
  en: "Our values",
  ru: "Наши ценности"
},
```

- Change **all three** languages.
- A plain text without `lv/en/ru` (for example `"info@dizieres.lv"`) is the same in every language.
- Keep the quotes `"..."`, the commas `,` between items and the brackets `{ }` `[ ]`.
- If a section disappears after an edit, there is a typing mistake in its file (usually a missing comma or quote).
  Open the browser console (F12 → Console) to see which file has the error. VS Code underlines such mistakes in red.

---

## 3. Common tasks

### Change a phone number or email
Edit `content/site.js` → `phones` or `email`.
This updates the top bar, the header, the footer and the phone links.
Also update the Google business info in `index.html` (the `application/ld+json` block in `<head>`)
and the error message in `content/sections/contact-form.js` (`messages → failed`), which mentions a phone number.

### Change a text
Find the section file in `content/sections/` and edit the text in all three languages.

### Add or remove an item (card, service, bullet point, table row, photo)
Every list is a series of `{ ... }` blocks separated by commas.
- **Add:** copy a whole block, paste it after a comma, and change it.
- **Remove:** delete the whole block, including its comma.

### Add a photo to the gallery
1. Save the photo as `.webp` (about 1600 px on the longest side) in `images/photos/`.
   Also save an 800 px wide copy with the same file name in `images/photos/mobile/` (phones load it).
   Without it, phones simply load the full photo.
2. In `content/sections/gallery.js`, copy a photo block and change it:
   ```js
   {
     image: "images/photos/new-photo.webp",
     width: 1600,
     height: 1200,
     alt: {
       lv: "Short description of the photo",
       en: "...",
       ru: "..."
     }
   },
   ```
   - `width` and `height` are the real pixel size of the photo.
   - `alt` describes the photo for Google and for blind visitors.

### Change a price
1. Change the price card in `content/sections/prices.js` (or `additional-services.js`).
2. Change the same price in the table in `content/sections/comparison.js`.
3. If needed, change the topics list in `content/sections/contact-form.js`.

### Turn the popup on or off
Edit `content/popup.js`:
- `show: false` turns the popup off, `show: true` turns it on.
- `delaySeconds` sets how many seconds after opening the page it appears.
- The popup is shown once per visit.

### Reorder, hide or add sections
Edit the list in `content/sections.js`:
- **Reorder:** move a name up or down.
- **Hide:** delete the name. The file can stay, and you can add the name back later.
- **Add a new section:**
  1. Copy the section file whose layout you want (for example `about.js` → `news.js`).
  2. Give it a new, unique `id` (for example `"jaunumi"`) and change its texts and photos.
  3. Add `'news'` to the list in `content/sections.js` where it should appear.

### Show a section in the top menu
Add a `menu` text to the section file:
```js
menu: { lv: "Jaunumi", en: "News", ru: "Новости" },
```
The menu is built automatically from all sections that have `menu`.
Delete the `menu` line to remove the section from the menu.

---

## 4. Section types

The `type` line in each section file decides its layout. Do not change it in existing files.
When you create a new section, copy a file of the type you need.

| type | Layout | Example file |
|---|---|---|
| `hero` | Big title, sentence, buttons and a large photo | `hero.js` |
| `cards` | Cards with an icon and a title | `values.js` |
| `text-image` | Paragraphs of text next to a photo | `about.js` |
| `gallery` | Photo and video grid | `gallery.js` |
| `icon-list` | List with icons in two columns, optional button | `services.js` |
| `price-cards` | Cards with a title, paragraphs and bullet points | `prices.js` |
| `table` | Table, first column is the row name | `comparison.js` |
| `contact-form` | Contact form (use only once) | `contact-form.js` |
| `details` | Cards with label + value lines (legal details, contacts) | `legal-details.js` |

Common section settings:
- `id`: the section's address in links, for example `"#cenas"`. It must be unique.
- `menu`: the text in the top menu (optional).
- `soft`: `true` gives a light beige background, `false` the normal background.
- `eyebrow`: the small uppercase line above the title.
- `title`: the section title.

**Available icons** (for `cards` and `icon-list`):
`leaf`, `heart-plus`, `home-heart`, `clock`, `bed`, `utensils`, `medical`, `sprout`, `person`, `sun`, `pin`, `mail`, `document`.
**Social media icons** (for `site.js`): `facebook`, `tiktok`, `instagram`.

---

## 5. Contact form

- Messages are sent through **Web3Forms** (web3forms.com) to the email address of the Web3Forms account.
- The access key, email subject and sender name are in `content/sections/contact-form.js` → `web3forms`.
- In the topics list, keep the values `"reservation"` and `"general"`:
  - `"reservation"` is selected automatically by the "Brīvas vietas" and popup buttons.
  - `"general"` hides the extra resident fields.
- Fields are checked before sending (letters in names, numbers in phone, valid email, age up to 120).
  The short error texts are in `contact-form.js` → `errors`.
- A consent checkbox with a link to the privacy policy must be ticked before sending.
  Its text is in `contact-form.js` → `consent`; the policy text is in `content/privacy.js`.
  Each email ends with the line "Piekrišana datu apstrādei: Jā, <date and time>" as a record of consent.
- Emails sometimes land in spam. Mark them "Not spam" in the mailbox.

---

## 6. Publishing changes

1. Save the files.
2. **Raise the version number** in `index.html`: raise every `?v=` number by one (for example `?v=11` → `?v=12`).
   Without this, visitors' browsers may keep showing the old version for a while.
3. Commit and push to GitHub (`main` branch). GitHub Pages updates the site in 1–2 minutes.
4. Check the site with a hard refresh: **Ctrl + F5**.

To preview before publishing, open `index.html` from your computer in a browser (double-click). It works without a server.

---

## 7. Before the official launch

- When the domain dizieres.lv is connected, enter it in GitHub → Settings → Pages → Custom domain.



## 8. Request form

- At the moment form sends data to digital.flow.agent@gmail.com email. After web site launch, update email who will receive information.