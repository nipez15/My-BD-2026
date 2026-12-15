# Birthday website — setup guide

This is a one-page, responsive birthday reflection website for GitHub Pages.

## Files
- `index.html` — page content
- `style.css` — visual design and responsive layout
- `script.js` — copy-account button and feedback-form link
- `images/` — your photographs

## Add your photographs
Upload your photos into the `images` folder in GitHub and use these exact filenames:
- `profile.jpg` — wide hero/photo-break image
- `memory-1.jpg`
- `memory-2.jpg`
- `memory-3.jpg`

You can use fewer photos. If you do not have three memory photos, remove the unused image elements from `index.html` or leave them until you are ready.

For best results, use JPG or WebP images. Keep image file sizes reasonably small (ideally under 1–2 MB each).

## Connect anonymous feedback (required before launch)
GitHub Pages is static hosting. It cannot save form responses by itself.

1. Create a free form at https://tally.so/
2. Add four long-answer questions:
   - What do you genuinely appreciate about me?
   - What do you think I need to improve?
   - What is one thing you wish I would do differently?
   - What advice would you give me as I enter another year?
3. Do not add name or email fields if you want responses to be anonymous.
4. Review Tally's settings and privacy notice. Avoid enabling respondent identification or collecting personal information if you want an anonymous experience.
5. Copy the form's public URL.
6. Open `script.js` and replace the empty value below with your URL:
   `const TALLY_FORM_URL = "";`
   Example:
   `const TALLY_FORM_URL = "https://tally.so/r/your-form-id";`

Note: A form without name/email fields does not necessarily mean absolute anonymity. The form provider may process technical metadata. Review the provider's current privacy and settings before making an anonymity promise.

## Publish with GitHub Pages
1. Create a new public GitHub repository, for example `birthday-2026`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `images` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Your public website URL will appear in the Pages section.

## Editing text
Open `index.html` in GitHub, click the pencil/edit icon, make changes, and commit them. The site will update after GitHub Pages redeploys.

## Important
- The account details are included exactly as supplied for this site. Double-check them before publishing.
- The feedback button will not submit responses until the Tally URL is configured.
- Replace or remove the sample photo filenames with your own images.
