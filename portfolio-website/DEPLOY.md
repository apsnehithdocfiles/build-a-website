Deployment

GitHub Pages (recommended):

1. Create a new GitHub repository.
2. From this folder run:

```bash
cd portfolio-website
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo>.git
git push -u origin main
```

The included Actions workflow (`.github/workflows/gh-pages.yml`) will publish the repository root to GitHub Pages automatically on push to `main`.

Netlify (drag & drop or CLI):

- Drag the contents of the `portfolio-website` folder into the Netlify Sites "Sites" area, or use the CLI:

```bash
# install once
npm install -g netlify-cli
# deploy interactively
netlify deploy --dir=. --prod
```

Vercel (one-command):

```bash
npm i -g vercel
vercel --prod
```

Notes

- If you push the `portfolio-website` folder contents as the repo root, the provided GitHub Actions workflow will deploy the site to Pages.
- For private repositories or custom domains, follow GitHub/Netlify/Vercel docs to configure DNS and secrets.
