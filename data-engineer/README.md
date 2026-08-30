# Portfolio Website

This is a static single-page portfolio designed to be hosted directly on GitHub Pages without any global tooling or server runtime.

## Files

- `index.html`: page shell
- `styles.css`: all styling and animations
- `main.js`: content and interactions
- `resume/Anurag_Patil_Resume.pdf`: downloadable resume file used by the hero section CTA
- `favicon.svg`: site icon

## Customize

Edit the `portfolio` object near the top of `main.js` to replace the placeholder values with your own:

- name and hero copy
- resume file path
- hero and contact social links
- experience
- projects
- about section content
- skills
- phone and email

## Publish To GitHub Pages

1. Push the repository to GitHub.
2. Open the repository settings.
3. Go to `Pages`.
4. Set the source to `Deploy from a branch`.
5. Choose the `main` branch and the `/ (root)` folder.
6. Save.

GitHub Pages will host this as a static website.

## Notes

- The hero resume button downloads the local PDF file configured in `main.js`.
- The contact form is GitHub Pages compatible because it opens a prefilled `mailto:` link instead of using a backend.
- No libraries are installed globally or required to run the site.