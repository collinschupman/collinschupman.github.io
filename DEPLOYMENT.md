# GitHub Pages Deployment Guide

Your audio portfolio is ready to deploy to GitHub Pages! Follow these steps to get your site live.

## Option 1: User/Organization Site (yourusername.github.io)

This is the simplest option if you want your portfolio as your main GitHub page.

### Step 1: Create Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a repository named `yourusername.github.io` (replace `yourusername` with your GitHub username)
3. Leave it empty, do NOT initialize with README

### Step 2: Configure Your Site

In `next.config.ts`, ensure the config is set for a user site (no basePath needed):

```typescript
const nextConfig: NextConfig = {
  output: "export",
  basePath: "", // Empty for user site
  images: {
    unoptimized: true,
  },
};
```

### Step 3: Push Your Code

```bash
cd /Users/collinschupman/Desktop/audio-portfolio

# Initialize git (already done, but if needed)
git init
git add .
git commit -m "Initial commit: Audio portfolio website"

# Add remote and push
git branch -M main
git remote add origin https://github.com/yourusername/yourusername.github.io.git
git push -u origin main
```

### Step 4: Enable GitHub Actions

1. Go to your repository settings → **Pages**
2. Under "Build and deployment", select **GitHub Actions** as the source
3. Pull requests to `main` run lint and a production build on Node.js 24. Only pushes to `main` publish the site after both checks pass.

Your portfolio will be live at: `https://yourusername.github.io`

---

## Option 2: Project Site (Custom Domain)

Use this option if you want your portfolio at a project URL like `yourusername.github.io/portfolio`

### Step 1: Create Repository

1. Create a repository named `audio-portfolio` (or any name)
2. Leave it empty, do NOT initialize with README

### Step 2: Update Configuration

In `next.config.ts`, add the basePath:

```typescript
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/audio-portfolio", // Or whatever your repo name is
  images: {
    unoptimized: true,
  },
};
```

### Step 3: Push Your Code

```bash
cd /Users/collinschupman/Desktop/audio-portfolio

git init
git add .
git commit -m "Initial commit: Audio portfolio website"

git branch -M main
git remote add origin https://github.com/yourusername/audio-portfolio.git
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to repository settings → **Pages**
2. Select **GitHub Actions** as the source

Your portfolio will be live at: `https://yourusername.github.io/audio-portfolio`

---

## Option 3: Custom Domain

This portfolio uses `collinschupman.com`. GitHub Actions deployments use the Pages custom domain setting, not a `CNAME` file in `public/`.

1. [Verify the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) in your GitHub account's Pages settings. Keep the verification TXT record in DNS.
2. In the repository's **Settings → Pages**, select **GitHub Actions** and save the apex domain under **Custom domain**.
3. In Cloudflare, set the apex A and AAAA records to [GitHub Pages' addresses](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Point the `www` CNAME at `collinschupman.github.io`. Use **DNS only** for these records.
4. Once GitHub issues the certificate, enable **Enforce HTTPS** and check both hostnames.

If the domain changes, update the links in `README.md`, the `site` constants in `src/app/page.tsx` and `src/app/ear-tuner/Project.tsx`, `src/app/sitemap.ts`, `public/robots.txt`, and the address on `public/social-preview.jpg`.

The static export generates `/sitemap.xml` from the public pages and published blog posts. The empty blog and its placeholder are excluded. Add new standalone pages to `src/app/sitemap.ts`. Keep the Google verification TXT record in DNS and check the submitted sitemap in Google Search Console under **Sitemaps**.

Cloudflare Web Analytics uses **Enable with JS Snippet installation** because GitHub Pages is DNS only. Production builds include the cookieless beacon in `src/app/layout.tsx`. Use only the public snippet token from **Web Analytics → Manage site**, never an API key. `npm run dev` does not load the beacon.

---

## Monitoring Your Deployment

### Check Deployment Status

1. Go to your repository
2. Click **Deployments** tab
3. You'll see deployment history from GitHub Actions

### View Live Site

- **User site**: Visit `https://yourusername.github.io`
- **Project site**: Visit `https://yourusername.github.io/audio-portfolio`
- **Custom domain**: Visit your custom domain

### First deployment takes 1-5 minutes
Subsequent deployments are faster.

---

## Troubleshooting

### Site not updating after push?

1. Check **Actions** tab for any failed workflows
2. Verify your `next.config.ts` has correct `basePath`
3. Clear browser cache (Cmd+Shift+R on Mac)
4. Wait 5 minutes for deployment to complete

### 404 errors on pages?

1. Verify `basePath` in `next.config.ts` matches your deployment URL
2. Check that the `out/` directory contains all files: `npm run build`

### Workflow errors?

Check the Actions tab to see the full error message and logs.

---

## Updating Your Portfolio

After deployment, to make changes:

```bash
# Edit files as needed
# For example, update projects in src/components/ProjectsGrid.tsx

# Rebuild and test locally
npm run dev

# Then commit and push
git add .
git commit -m "Update projects and description"
git push
```

The workflow will automatically rebuild and redeploy on every push to `main`.

---

## Performance Tips

- The site is pre-rendered as static HTML, so it loads extremely fast
- GitHub Pages CDN serves your site globally
- No server costs, no maintenance needed
- Built-in HTTPS for custom domains

---

## Next Steps

1. Update your personal information in the site
2. Add your real projects to `ProjectsGrid.tsx`
3. Update social links in `Footer.tsx`
4. Push to GitHub and let the workflow deploy
5. Share your portfolio link!

---

Need help? Check:
- [Next.js Docs](https://nextjs.org)
- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [Tailwind CSS Docs](https://tailwindcss.com)
