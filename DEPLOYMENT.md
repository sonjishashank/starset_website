# Deployment Guide for Starset Solutions Website

## Pre-Deployment Checklist

### 1. Image Optimization
Before deploying, optimize all images in the `/public` folder:

**Large images that need optimization:**
- `Abdul Aziz.jpg` (1.6 MB) - Compress to ~200KB
- `Riyan Shakeeb.jpg` (1 MB) - Compress to ~200KB
- `Shradha Birje.jpg` (1 MB) - Compress to ~200KB
- `Mariam.jpg` (330 KB) - Compress to ~100KB
- `Vishnukanth.jpg` (358 KB) - Compress to ~100KB

**Recommended tools:**
- Online: [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/)
- CLI: `npm install -g sharp-cli` then `sharp -i input.jpg -o output.jpg -q 80`

### 2. Build for Production
```bash
npm run build
```

This will:
- Minify all JavaScript and CSS
- Remove console.log statements
- Split code into optimized chunks
- Generate production-ready files in `/dist`

### 3. Test Production Build Locally
```bash
npm run preview
```

Visit `http://localhost:4173` to test the production build.

## Deployment Options

### Option 1: Vercel (Recommended)
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Your site will be live at `https://your-project.vercel.app`

**vercel.json configuration:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Option 2: Netlify
1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`
3. Select `/dist` as the publish directory

**netlify.toml configuration:**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: Traditional Hosting (cPanel, etc.)
1. Build: `npm run build`
2. Upload contents of `/dist` folder to your web server
3. Configure `.htaccess` for SPA routing:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## Performance Optimizations Applied

### Code Splitting
- React vendor bundle (react, react-dom, react-router-dom)
- UI vendor bundle (framer-motion, lucide-react)
- Radix UI components bundle
- Automatic route-based code splitting

### Build Optimizations
- Terser minification with console removal
- Tree-shaking of unused code
- CSS purging via Tailwind
- Font subsetting (only Poppins and Merriweather)

### Runtime Optimizations
- Lazy loading of route components
- Optimized re-renders with React.memo where needed
- Debounced scroll and resize handlers

## Post-Deployment

### 1. Test Performance
Use these tools to verify optimization:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### 2. Set Up Analytics (Optional)
Add Google Analytics or similar to track visitors.

### 3. Configure CDN (Optional)
For better global performance, use a CDN like:
- Cloudflare (free tier available)
- AWS CloudFront
- Fastly

## Mobile Responsiveness

All pages are now mobile-responsive with breakpoints:
- Mobile: < 768px (1 column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (4 columns)

Test on multiple devices or use browser DevTools device emulation.

## Environment Variables

Create a `.env` file for production (not committed to git):
```
VITE_APP_TITLE=Starset Solutions
VITE_API_URL=https://api.yourdomain.com
```

## Troubleshooting

### Build fails
- Clear cache: `rm -rf node_modules dist && npm install`
- Check Node version: `node -v` (should be 18+)

### Routes don't work after deployment
- Ensure SPA redirect rules are configured (see hosting options above)

### Images not loading
- Check image paths are relative to `/public`
- Verify images are in the `/dist` folder after build

## Support

For issues, contact the development team or check the project README.
