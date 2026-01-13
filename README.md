# Dreamshare Website

A responsive, production-ready website built with Next.js 14, featuring dynamic content integration with The Movie Database (TMDB) API. Showcases popular movies and celebrities with full accessibility, SEO optimization, and Google Analytics tracking.

![Dreamshare Homepage](./public/images/hero-background.jpg)

## 🌟 Features

- **Responsive Design**: Mobile-first approach with seamless adaptation across all devices
- **Dynamic Content**: Real-time movie and celebrity data from TMDB API
- **Load More Functionality**: Pagination for movies and partners sections
- **Interactive Modal**: "See Other Partners" modal with additional celebrities
- **SEO Optimized**: Comprehensive meta tags, semantic HTML, and schema.org markup
- **Accessible**: WCAG AA compliant with keyboard navigation and screen reader support
- **Analytics Ready**: Google Tag Manager and Google Analytics 4 integration
- **Performance Optimized**: Next.js Image optimization, code splitting, and lazy loading

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- TMDB API key (free at https://www.themoviedb.org/settings/api)

### Installation

1. **Clone the repository**

   ```bash
   cd dreamshare-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
   NEXT_PUBLIC_TMDB_BASE_URL=https://api.themoviedb.org/3
   NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p/w500

   # Optional: Add these when you have GTM/GA accounts
   NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
dreamshare-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with SEO & GTM
│   │   ├── page.tsx            # Homepage
│   │   └── globals.css         # Global styles & design system
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Hero.tsx            # Hero section
│   │   ├── HowItWorks.tsx      # Movies section (TMDB)
│   │   ├── MeetPartner.tsx     # Celebrities section (TMDB)
│   │   ├── PartnersModal.tsx   # Partners modal with load more
│   │   ├── Activities.tsx      # Activity grid
│   │   ├── CreateActivity.tsx  # Search section
│   │   ├── Footer.tsx          # Footer
│   │   ├── Button.tsx          # Reusable button
│   │   ├── Modal.tsx           # Reusable modal
│   │   ├── MovieCard.tsx       # Movie card component
│   │   └── PartnerCard.tsx     # Partner card component
│   ├── services/
│   │   └── tmdb.ts             # TMDB API service
│   ├── lib/
│   │   └── gtm.ts              # Google Tag Manager utilities
│   └── types/
│       └── index.ts            # TypeScript type definitions
├── public/
│   └── images/                 # Static images
├── .env.local.example          # Environment variables template
├── next.config.js              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

## 🎨 Design System

The application uses a comprehensive design system with CSS custom properties:

- **Colors**: Primary coral (#FF4E50), neutral grays
- **Typography**: Montserrat font family
- **Spacing**: Consistent 8px baseline grid
- **Components**: Reusable buttons, cards, modals
- **Responsive**: Mobile (320px+), Tablet (769px+), Desktop (1025px+)

## 🔌 API Integration

### TMDB API

The application integrates with The Movie Database (TMDB) API:

- **Popular Movies**: Displayed in "How Dreamshare Works?" section
- **Popular People**: Displayed in "Meet a Partner" section
- **Load More**: Pagination for both sections
- **Image Optimization**: Next.js Image component with TMDB CDN

### API Endpoints Used

- `GET /movie/popular` - Fetch popular movies
- `GET /person/popular` - Fetch popular celebrities

## 📊 Analytics & Tracking

### Google Tag Manager Events

- `button_click` - Track button interactions
- `modal_open` - Track modal openings
- `load_more` - Track pagination

### Google Analytics 4

- Page views (automatic)
- Custom events via GTM
- User behavior tracking

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Skip-to-content link
- Screen reader friendly
- Color contrast compliance (WCAG AA)

## 🔍 SEO Features

- Comprehensive meta tags
- Open Graph tags for social sharing
- Twitter Card meta tags
- Schema.org structured data (WebSite)
- Semantic HTML structure
- Proper heading hierarchy

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**

   ```bash
   npm install -g vercel
   ```

2. **Deploy**

   ```bash
   vercel --prod
   ```

3. **Set environment variables**

   Add your environment variables in the Vercel dashboard under Settings > Environment Variables

### Deploy to Netlify

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Deploy the `.next` folder** to Netlify

3. **Configure environment variables** in Netlify dashboard

## 📈 Performance

Run Lighthouse audit for performance metrics:

```bash
# In Chrome DevTools:
1. Open DevTools (F12)
2. Navigate to Lighthouse tab
3. Select all categories
4. Click "Generate report"
```

**Target Scores:**

- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

## 🛠️ Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Code Quality

- **TypeScript**: Type safety throughout
- **ESLint**: Code quality and consistency
- **CSS Modules**: Scoped styling
- **Semantic HTML**: Best practices

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is created for demonstration purposes.

## 🙏 Credits

- Design by [Hope Nyambura](https://hopenyambura.co.ke/)
- Movie data from [TMDB](https://www.themoviedb.org)
- Built with [Next.js](https://nextjs.org)

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ using Next.js 14 and TypeScript**
