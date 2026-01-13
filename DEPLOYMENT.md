# Deployment Guide

## Quick Deploy to Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications.

### Prerequisites

- GitHub, GitLab, or Bitbucket account
- Vercel account (free at https://vercel.com)

### Steps

1. **Push code to Git repository**

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Dreamshare website"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Import to Vercel**

   - Go to https://vercel.com/new
   - Import your Git repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**

   In Vercel dashboard, add these variables:

   ```
   NEXT_PUBLIC_TMDB_API_KEY=your_api_key
   NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
   NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p/w500
   NEXT_PUBLIC_GTM_ID=your_gtm_id (optional)
   NEXT_PUBLIC_GA_MEASUREMENT_ID=your_ga_id (optional)
   ```

4. **Deploy**

   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site will be live at `your-project.vercel.app`

5. **Run Lighthouse Audit**
   - Open deployed URL in Chrome
   - Open DevTools (F12)
   - Go to Lighthouse tab
   - Run audit and save results

---

## Deploy to Netlify

### Steps

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Deploy to Netlify**

   - Go to https://app.netlify.com
   - Drag and drop your `.next` folder
   - Or connect Git repository

3. **Add Environment Variables**
   - Go to Site Settings > Build & Deploy > Environment
   - Add the same variables as above

---

## Manual Deployment

### Build for Production

```bash
npm run build
npm run start
```

The application will run on http://localhost:3000

### Deploy to any hosting service

- Build the app
- Upload the `.next` folder
- Run `npm start` on the server

---

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test movie API integration
- [ ] Test celebrity API integration
- [ ] Test "Load More" functionality
- [ ] Test "See Other Partners" modal
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse audit
- [ ] Verify GTM/GA tracking
- [ ] Test on multiple browsers
- [ ] Check SEO meta tags (View Page Source)
- [ ] Test accessibility with keyboard navigation

---

## Monitoring

### Google Analytics

After deployment, monitor:

- Page views
- User engagement
- Button clicks (via GTM)
- Modal opens (via GTM)
- Load more events (via GTM)

### Performance Monitoring

Use Vercel Analytics or:

- Google PageSpeed Insights
- Chrome User Experience Report
- Web Vitals measurement

---

## Troubleshooting

### Images not loading

- Check TMDB API key is correct
- Verify `next.config.js` has correct image domains

### API errors

- Check environment variables are set
- Verify TMDB API key is active
- Check network tab for error details

### Build failures

- Run `npm run build` locally first
- Check for TypeScript errors
- Verify all dependencies are installed
