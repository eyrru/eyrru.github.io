# Elias Yan — Portfolio

A static site: plain HTML, CSS and JavaScript with no build step. It runs on GitHub Pages as is.

```
index.html   page structure and copy
styles.css   design system, layout, animations, responsive rules
script.js    case study data (CASES), filters, modal, form, scroll effects
assets/      your photos, screenshots and résumé PDF (create this folder)
```

## Launch on GitHub Pages (about 5 minutes)

1. Create a new **public** repository on GitHub. Name it `<your-username>.github.io` if you want it at
   `https://<your-username>.github.io`, or give it any name to get `https://<your-username>.github.io/<repo>`.
2. Upload these files to the repository root (**Add file → Upload files**, then drag them in), or push them with git:
   ```
   git init
   git add .
   git commit -m "Launch portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**,
   select `main` and `/ (root)`, then **Save**.
4. Wait a minute or two, then refresh. Your live URL appears at the top of the Pages settings.

Optional: to use a custom domain such as `eliasyan.com`, add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

## Before you launch: checklist

- [ ] **Add real numbers** to each case study's `outcome` in `script.js` (views, sales, follower growth, latency, users). Numbers sell much harder than adjectives.
- [ ] **Add visuals**: put screenshots or video stills in `assets/` and add `image: "assets/therva.jpg"` to a case to replace its gradient cover.
- [ ] **Add your photo**: in `index.html`, replace the `portrait-placeholder` div with `<img src="assets/elias.jpg" alt="Elias Yan">`.
- [ ] **Add your résumé** at `assets/Elias_Yan_Resume.pdf`. Consider a web version without your phone number and mailing address, since the file will be public.
- [ ] **Embed a reel** (optional, high impact): a 30–60 s YouTube or Vimeo cut of your best footage in the hero or the Bossity/SEN cases.
- [ ] **Check the promises** match what you can deliver: "reply within 48 hours" (contact section) and "Open to freelance projects & internships" (hero badge).
- [ ] **Form delivery**: the form opens the visitor's email app. To receive submissions directly instead, create a free Formspree form, set
      `<form action="https://formspree.io/f/XXXX" method="POST">`, and remove the submit handler at the bottom of `script.js`.

## Editing tips

- Case studies live in the `CASES` array at the top of `script.js`. Set `wide: true` for a large card and keep the grid balanced: two wide cards make one row, three normal cards make one row.
- Link straight to a case study with `#case-<id>`, for example `.../#case-therva`. That's useful in DMs and cold emails.
- Colors and fonts are CSS variables at the top of `styles.css`.
- Animations switch off automatically for visitors who set "reduce motion" in their system settings.
