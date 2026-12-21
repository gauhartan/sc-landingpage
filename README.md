# Science club – website v1

Plain HTML + CSS + JavaScript. No installation, no build step, no server.
**Double-click `index.html`** to open it in Chrome (or any modern browser).

## Files

```
index.html        the page (structure)
css/style.css     look & layout
css/fonts.css     fonts (embedded, so they also work when opened from disk)
js/main.js        language switch, mobile menu, moving photos
i18n/sv.js        Swedish texts (default language)
i18n/en.js        English texts
img/              logo.png, flags, photos
```

## How to edit

- **Texts:** edit `i18n/sv.js` and `i18n/en.js`. Text in `[square brackets]` is a placeholder.
  In `index.html`, an element with `data-i18n="about.title"` shows the text from `about.title` in the language files.
- **Email, phone, address, Facebook/Instagram links:** these are the same in both languages, so they are written directly in `index.html`.
  Search for `your-domain`, `000 000 00`, `Street name 1`, `your-page` and `your-profile`.
- **Photos:** replace the `.webp` files in `img/` (portrait format, about 640×800 px), keeping the same names.
- **Speed of the moving photos:** `--mosaic-duration` at the top of `css/style.css` (a bigger number means slower).
- **Default language:** `DEFAULT_LANG` at the top of `js/main.js`. The visitor's choice is remembered.
  You can also link directly to a language with `index.html?lang=en`.
