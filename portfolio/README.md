# Developer portfolio

Plain HTML, CSS and JavaScript. No build step, nothing to install.

    index.html          page structure and the About / Skills text
    css/style.css       all styling (colours are at the top)
    js/data.js          YOUR DETAILS: edit this one
    js/main.js          projects, certificates, menu, contact form
    js/intro.js         welcome character and voice
    js/sound.js         soft pops and chimes
    assets/             icons, project pictures, certificates, resume

## Run locally
Double-click `index.html`. Or run `python -m http.server 8000` in this folder and open http://localhost:8000.

## Fill in your details (js/data.js)
- `name`, `email`, `education`, `achievements`
- `github`, `linkedin`: full URLs starting with https://
- Each project's `tech`, `repo` and `demo`. The Live Demo button appears only when `demo` is filled.
- **Before publishing, set `showPlaceholders: false`.** Anything still empty is then hidden.

Also put your name in the `<title>`, description and `og:title` lines of `index.html`, so search engines and link previews show it.

## Add a project
Copy one `{ ... }` block inside `projects`, paste it, separate blocks with a comma, and edit it.
Put its picture in `assets/thumbs/` (4:3, under about 200 KB) and set `image: "assets/thumbs/name.png"`.


## Add a certificate
1. Copy the PDF or image into `assets/certificates/`. Use names without spaces.
2. Add to `certificates`:

       { title: "...", event: "...", date: "...", file: "assets/certificates/name.pdf", preview: "" },

For a PDF, set `preview` to a screenshot of it if you want a picture on the card.

## Resume
Save it as `assets/resume.pdf` and set `resume: "assets/resume.pdf"`. To update it, replace the file.

## Contact form
1. Get a free access key at https://web3forms.com using your email address.
2. Paste it into `web3formsKey`. This key is meant to be public.
3. Send yourself a test message from the published site.

Without a key the form opens the visitor's email app (if `email` is set).

## Welcome voice
Browsers often block sound until the visitor clicks, so a "Click to hear welcome" button appears in that case.
The default voice is the visitor's own browser voice and differs between devices.
For the same voice everywhere, record the line, save it as `assets/welcome.mp3` and set `welcomeAudio`.
The welcome plays once per browser tab session; the circular arrow replays it.

## Deploy free
**GitHub Pages**
1. Create a public repository named `your-username.github.io`.
2. Upload the *contents* of this folder (so `index.html` is at the top level).
3. In Settings > Pages, choose "Deploy from a branch", `main`, `/ (root)`.
4. After a minute or two the site is at https://your-username.github.io

**Netlify:** open https://app.netlify.com/drop and drag this folder onto the page.

## Credits
Technology logos: Devicon (MIT). Interface icons: Bootstrap Icons (MIT). Logos belong to their owners.
