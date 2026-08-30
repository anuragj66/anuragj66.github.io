# Portfolio Sites

This repository is structured for GitHub Pages under the repository name `anuragj66.github.io`.

When uploaded to that repository and published from the `main` branch root, the sites will be available at:

- `https://anuragj66.github.io/data-engineer/`
- `https://anuragj66.github.io/software-engineer/`

## Structure

```text
data-engineer/
  index.html
  main.js
  styles.css
  favicon.svg
  README.md
  resume/
    Anurag_Patil_Resume.pdf

software-engineer/
  index.html
  main.js
  styles.css
  favicon.svg
  README.md
  resume/
    Anurag_Patil_Resume.pdf
```

## Publish On GitHub Pages

1. Create a public repository named `anuragj66.github.io`.
2. Upload the contents of this folder so that `data-engineer/` and `software-engineer/` are in the repository root.
3. Go to `Settings` > `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select branch `main` and folder `/(root)`.
6. Save and wait for GitHub Pages to finish building.

## Notes

- Keep the `resume/` subfolder inside each site folder, or the resume download link will break.
- Asset paths inside each site use relative links, so the current folder structure must stay intact.
- The main site URLs are folder-based because both portfolios are hosted from the same GitHub Pages repository.