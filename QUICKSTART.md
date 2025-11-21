# 🚀 Quick Start Guide

Get your portfolio website up and running in 5 minutes!

## Prerequisites

Make sure you have installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

## Step 1: Setup

Navigate to the project folder:
```bash
cd bindu-portfolio
```

Install all dependencies:
```bash
npm install
```

This will install React, React Router, Lucide icons, and all other required packages.

## Step 2: Run Development Server

Start the development server:
```bash
npm start
```

Your browser will automatically open to:
```
http://localhost:3000
```

The page will reload automatically when you make changes!

## Step 3: Customize Your Content

### Update Personal Information

**Header & Hero Section** (`src/pages/Home/sections/Hero/Hero.js`):
- Your name
- Professional title
- Email and phone
- Location

**About Section** (`src/pages/Home/sections/About/About.js`):
- Your bio
- Professional highlights

**Skills Section** (`src/pages/Home/sections/Skills/Skills.js`):
- Add/remove skills
- Organize by categories

**Experience Section** (`src/pages/Home/sections/Experience/Experience.js`):
- Update job experiences
- Add achievements
- Modify tech stacks

**Education Section** (`src/pages/Home/sections/Education/Education.js`):
- Update degrees
- Add institutions

**Contact Section** (`src/pages/Home/sections/Contact/Contact.js`):
- Update contact info
- Add social media links

### Update Social Media Links

**Footer** (`src/components/Footer/Footer.js`):
```javascript
<a href="YOUR_LINKEDIN_URL" ...>
<a href="YOUR_GITHUB_URL" ...>
```

**Contact Section** (`src/pages/Home/sections/Contact/Contact.js`):
```javascript
<a href="YOUR_LINKEDIN_URL" ...>
<a href="YOUR_GITHUB_URL" ...>
```

### Change Colors

Open `src/index.css` and modify:
```css
:root {
  --primary-color: #2563eb;  /* Your primary color */
  --secondary-color: #1e40af; /* Your secondary color */
  --accent-color: #3b82f6;    /* Your accent color */
}
```

### Add Your Photo

1. Add your image to `public/` folder (e.g., `profile.jpg`)
2. Update `src/pages/Home/sections/Hero/Hero.js`:

Replace:
```javascript
<div className="image-placeholder">
  <div className="placeholder-content">
    <div className="placeholder-icon">BS</div>
    <p className="placeholder-text">WordPress Developer</p>
  </div>
</div>
```

With:
```javascript
<img 
  src="/profile.jpg" 
  alt="Your Name" 
  className="hero-profile-image"
/>
```

Add to `Hero.css`:
```css
.hero-profile-image {
  width: 400px;
  height: 400px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: var(--shadow-xl);
}
```

## Step 4: Build for Production

When ready to deploy:
```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Step 5: Deploy

### Option 1: Netlify (Easiest)
1. Go to [Netlify](https://www.netlify.com/)
2. Drag and drop the `build` folder
3. Your site is live!

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

### Option 3: GitHub Pages
1. Install: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

### Option 4: Traditional Hosting
1. Upload contents of `build/` folder to your hosting
2. Point domain to the folder
3. Done!

## 📝 Common Commands

```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run tests
```

## 🎨 Quick Customization Tips

### Change Section Order
Edit `src/pages/Home/Home.js`:
```javascript
<Hero />
<About />
<Skills />        // Reorder these
<Experience />
<Education />
<Contact />
```

### Hide/Remove a Section
Simply comment out or delete the section in `Home.js`:
```javascript
// <Skills />  // This section won't show
```

### Change Button Text
In `Hero.js`:
```javascript
<button>
  Your Custom Text
  <ArrowRight size={18} />
</button>
```

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
# Kill the process or use different port
PORT=3001 npm start
```

**npm install errors?**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Build errors?**
- Check console for specific errors
- Make sure all imports are correct
- Verify all files are saved

## 📚 Need More Help?

- Check `README.md` for detailed documentation
- Review `PROJECT_STRUCTURE.md` for file organization
- Look at component files for inline comments

## ✅ Checklist Before Going Live

- [ ] Update all personal information
- [ ] Add your social media links
- [ ] Replace placeholder image
- [ ] Test contact form
- [ ] Update meta tags in `public/index.html`
- [ ] Test on mobile devices
- [ ] Run production build
- [ ] Check all links work
- [ ] Test all sections scroll correctly

## 🎉 You're Ready!

Your portfolio is now ready to showcase your skills to the world!

---

**Questions?** Email: yerramsettibindu19@gmail.com
