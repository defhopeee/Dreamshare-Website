# Quick Start Guide

## Prerequisites Needed

Before running the Dreamshare website, you need:

1. **TMDB API Key** (Required)

   - Go to https://www.themoviedb.org/signup
   - Create a free account
   - Go to https://www.themoviedb.org/settings/api
   - Request an API key (select "Developer")
   - Copy your API key

2. **Node.js** (v18 or higher)
   - Check if installed: `node --version`
   - Download from https://nodejs.org if needed

## Setup Steps

### 1. Install Dependencies

```bash
cd "C:\Users\user\OneDrive\Desktop\Movie Recommendation System\dreamshare-website"
npm install
```

### 2. Configure Environment Variables

Create a file named `.env.local` in the project root with:

```env
# REQUIRED - Get from https://www.themoviedb.org/settings/api
NEXT_PUBLIC_TMDB_API_KEY=YOUR_API_KEY_HERE

# These are optional (already have defaults)
NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p/w500

# Optional - Add when you set up GTM/GA
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Replace `YOUR_API_KEY_HERE` with your actual TMDB API key!**

### 3. Run Development Server

```bash
npm run dev
```

### 4. Open in Browser

Navigate to: http://localhost:3000

## What You'll See

- **Hero Section**: "Share Your Holiday Dream" with background image
- **How Dreamshare Works?**: 3 popular movies from TMDB
  - Click "Load more movies" to see more
- **Meet a Partner**: 4 popular celebrities from TMDB
  - Click "See other partners" to open modal with more
- **Activities Grid**: 7 activity categories
- **Create Activity**: Search form section
- **Footer**: Links and branding

## Troubleshooting

### "API key is required" error

- Make sure you created `.env.local` file
- Check that `NEXT_PUBLIC_TMDB_API_KEY` is set correctly
- Restart dev server after adding env variables

### Images not loading

- Verify your API key is active on TMDB
- Check browser console for errors
- Make sure internet connection is working

### Port already in use

- Change port: `npm run dev -- -p 3001`
- Or kill the process using port 3000

## Build for Production

### Test Production Build

```bash
npm run build
npm run start
```

### Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Import repository
4. Add environment variables in Vercel dashboard
5. Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## Next Steps

1. ✅ Get TMDB API key
2. ✅ Run `npm install`
3. ✅ Create `.env.local` with API key
4. ✅ Run `npm run dev`
5. ✅ Test the website locally
6. 📋 (Optional) Set up Google Analytics
7. 📋 (Optional) Deploy to Vercel
8. 📋 (Optional) Run Lighthouse audit

## Need Help?

See the full documentation:

- [README.md](README.md) - Complete documentation
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide
- [LIGHTHOUSE_REPORT.md](LIGHTHOUSE_REPORT.md) - Performance analysis
