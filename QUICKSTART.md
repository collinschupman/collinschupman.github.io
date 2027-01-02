# Quick Start Guide - Audio Portfolio Website

Welcome! Your professional audio programmer portfolio is ready to use. Here's how to get started.

## 📁 Project Location

```
/Users/collinschupman/Desktop/audio-portfolio
```

## 🚀 Quick Commands

### Development Server
```bash
cd /Users/collinschupman/Desktop/audio-portfolio
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

### Export Static Site
```bash
npm run build
# Output will be in the `out/` directory
```

## 🎨 Customization (What You Need to Change)

### 1. Update Your Personal Info
**File:** `src/app/page.tsx`

Change:
- Hero heading, current role, and previous studios
- Description text
- Call-to-action buttons

### 2. Update Your Projects
**File:** `src/components/ProjectsGrid.tsx`

Keep the four highlighted projects in `featuredProjects` in display order. Give each a short `story` about the people or experience, followed by a `description` of the engineering contribution. Keep each to two lines. The archive uses only the description and sorts by four-digit `year`, newest first. Add other projects only to `projects`. Use `detailsLink` for an optional internal write-up. **Explore all projects** opens the full archive, with filters for `Games`, `Creative Tools`, `Embedded & Interactive`, and `Independent`.
```typescript
const projects = [
  ...featuredProjects.map(project => ({ ...project, story: undefined })),
  {
    title: 'Your Real Project',
    year: '2026',
    description: 'What it does and why it matters',
    tags: ['C++', 'DSP', 'Unreal'],
    category: 'Creative Tools',
    image: '/your-project.webp',
    link: 'https://example.com/',
  },
  // Add more...
]
```

### 3. Update Your Experience
**File:** `src/app/page.tsx` (About me and Technical expertise)

Change:
- Job titles and dates
- Company names
- Your achievements and responsibilities

### 4. Update Social Links
**File:** `src/components/ContactLinks.tsx` (shared by the hero and footer)

Change:
- GitHub URL
- LinkedIn URL
- Email address

### 5. Update Homepage Assets
Use `public/` for optimized card images. Set `imageFit: 'contain'` for artwork that should not be cropped to a square. Keep descriptions to two lines at the narrowest card width.

When replacing the portrait, update both `public/profile-portrait.webp` (900 × 900) and `public/profile-portrait-small.webp` (520 × 520 for screens up to 768px). Keep the font and grain preloads in `src/app/layout.tsx` in sync with `src/app/globals.css`. The Latin WOFF2 subsets include the math symbols and superscripts used in the engineering notes.

The homepage uses `public/social-preview.jpg` for link previews, `src/app/favicon.ico` for browser tabs, and `src/app/apple-icon.png` (180 × 180) for Apple home screens. Ear Tuner and its engineering and research pages share `public/ear-tuner/social-preview.jpg`. Both previews are 1200 × 630. If the site moves, update the URLs in `src/app/page.tsx` and `src/app/ear-tuner/Project.tsx`.

The City, Ride, and Orbit banners each use three files in `public/`: `<name>-banner.mp4` (1296 × 432), `<name>-banner-small.mp4` (960 × 320 for City, 1200 × 400 for Ride and Orbit), and `<name>-banner.webp` for initial loading and reduced motion. Keep each pair of videos in sync as silent 30 fps H.264 loops with fast start and a 3:1 frame. Compare file size and line detail before recompressing an existing loop.

The display crops to 15:4 on desktop and 20:9 on mobile. Automatic playback waits until at least 20% of a banner has been visible for half a second. Check both crops and the static poster when replacing media.

Place your public résumé at `public/resume.pdf`. The Résumé navigation link opens the PDF in a new tab. Replace the PDF to update it, or remove it to hide the link on the next build.

### 6. Update Selected Press & Recognition
In `src/app/page.tsx`, keep `pressItems` in reverse chronological order, with undated sources last (omit `year`). Set `featured: true` on a selection across disciplines. The remaining entries appear under **Show more coverage**.

For a card with a verified award, nomination, or favorable review, add one short `label` and source `href` to `src/data/recognition.ts` and reference it from the card’s `recognition` field. Reuse the same `href` for matching press entries. Omit recognition when there is no strong source.

Add a `youtubeId` to a press item to show a video beside its article. Featured projects and music use `VideoPreview` with a `youtubeId`, a title and an optional `start` time in seconds. Players load only when a visitor opens a preview. For videos that cannot play embedded, use `watchOnly` to open YouTube directly at the specified time.

## 🌐 Deploy to GitHub Pages

### Simple 3-Step Process:

1. **Create GitHub Repository**
   - Go to [github.com/new](https://github.com/new)
   - Create `yourusername.github.io` (for user site)
   - Or create any repo name (for project site)

2. **Push Your Code**
   ```bash
   cd /Users/collinschupman/Desktop/audio-portfolio
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Select "GitHub Actions" as source
   - Done! Your site deploys automatically

**Full instructions:** See `DEPLOYMENT.md`

## 📦 Project Structure

```
src/
├── app/
│   ├── page.tsx          ← Main page (edit your content here)
│   ├── layout.tsx        ← Navigation & Footer wrapper
│   └── globals.css       ← Global styling
└── components/
    ├── Navigation.tsx    ← Top nav bar
    ├── Footer.tsx        ← Footer with links
    ├── ContactLinks.tsx  ← Shared contact details
    ├── PortfolioCard.tsx ← Project, activity and music cards
    └── ProjectsGrid.tsx  ← All projects (edit your projects here)
```

## 🎯 Content Sections on Homepage

1. **Hero** - Main headline and CTA buttons
2. **Skills** - 3 columns: Pro Audio, Game Audio, Technologies
3. **Projects** - Featured portfolio pieces
4. **Experience** - Job history and achievements
5. **Contact** - Call to action and social links

## 🛠 Tech Stack

- **Next.js 16** - React framework with static export
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons
- **GitHub Actions** - Automated deployment

## 💡 Pro Tips for Audio Programmers

- **Showcase metrics:** Include latency, CPU usage, sample rates
- **Link code:** Add GitHub links to open-source audio projects
- **Technical depth:** Mention DSP algorithms, audio frameworks (JUCE, RtAudio, Wwise)
- **Before/after:** Show audio processing improvements with metrics
- **Cross-platform:** Highlight Windows, macOS, Linux support
- **Real-time:** Emphasize low-latency implementations
- **Game integrations:** Show Unreal/Unity audio work

## 🔍 Testing Before Deploy

```bash
# Build for production
npm run build

# Test the built site locally
npm start

# Visit http://localhost:3000
```

## ❓ Common Questions

**Q: How often can I update?**
A: Push to GitHub anytime. Site redeployed automatically.

**Q: Can I use a custom domain?**
A: Yes! See instructions in DEPLOYMENT.md

**Q: How much does hosting cost?**
A: Free! GitHub Pages hosting is complimentary.

**Q: Can I add more pages?**
A: Yes, create files in `src/app/` with Next.js App Router.

## 🎓 Next Steps

1. ✅ Customize your personal information
2. ✅ Add your real projects
3. ✅ Update your experience
4. ✅ Test locally: `npm run dev`
5. ✅ Create GitHub repo
6. ✅ Push code and enable GitHub Pages
7. ✅ Share your portfolio!

## 📚 Documentation

- **Full README:** See `README.md` for comprehensive documentation
- **Deployment Guide:** See `DEPLOYMENT.md` for hosting options
- **Next.js Docs:** [https://nextjs.org](https://nextjs.org)
- **Tailwind CSS:** [https://tailwindcss.com](https://tailwindcss.com)

## 🆘 Need Help?

1. Check the README.md for detailed information
2. Review DEPLOYMENT.md for hosting questions
3. Look at the component structure to understand the layout
4. The code is well-commented and uses standard React patterns

---

**Your portfolio is ready to showcase your audio programming expertise to the world! 🎵**
