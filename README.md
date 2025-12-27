# CleanPro - Professional Cleaning Services Website

A modern, responsive, and highly interactive single-page website for cleaning services in Andhra Pradesh, India.

## 🎨 Features

- **Modern Design**: Professional, clean, and visually appealing design with gradient accents
- **Fully Responsive**: Works perfectly on all devices (desktop, tablet, mobile)
- **Interactive Elements**: 
  - Smooth scroll navigation
  - Animated hero section with particles
  - Interactive service cards with hover effects
  - Image gallery with lightbox
  - Testimonials carousel
  - Scroll-triggered animations
- **WhatsApp Integration**: Direct booking via WhatsApp with pre-filled messages
- **Performance Optimized**: Fast loading with lazy loading and optimized assets
- **SEO Friendly**: Semantic HTML and proper meta tags

## 📁 Project Structure

```
cleaning/
├── index.html                 # Main HTML file (Single Page Application)
├── assets/
│   ├── css/
│   │   ├── style.css          # Main stylesheet (design system, base styles)
│   │   ├── components.css     # Reusable components (buttons, cards, forms)
│   │   └── animations.css     # Animation classes and keyframes
│   ├── js/
│   │   ├── main.js            # Core functionality (navigation, smooth scroll)
│   │   ├── gallery.js         # Gallery lightbox and filters
│   │   ├── animations.js      # Scroll-triggered animations
│   │   └── testimonials.js    # Testimonials carousel
│   └── images/                # Image assets (add your images here)
└── README.md                  # This file
```

## 🚀 Getting Started

### 1. Setup

Simply open `index.html` in a web browser. No build process required!

For local development with live reload, you can use:
- **VS Code**: Use Live Server extension
- **Python**: `python -m http.server 8000`
- **Node.js**: `npx serve`

### 2. Customization

#### Update Contact Information

1. **WhatsApp Number**: 
   - Search for `919876543210` in `index.html` and replace with your number
   - Format: `919876543210` (country code + number, no spaces)

2. **Phone Number**:
   - Search for `+91 98765 43210` and replace
   - Also update in contact section

3. **Email**:
   - Search for `info@cleanpro.in` and replace

#### Update Content

- **Company Name**: Search for `CleanPro` and replace
- **Services**: Edit service cards in the Services section
- **Testimonials**: Update customer reviews in Testimonials section
- **Stats**: Update numbers in Hero and About sections

#### Add Images

1. Add your images to `assets/images/` folder
2. Replace placeholder images in gallery section:
   ```html
   <div class="placeholder-image" style="background: linear-gradient(...)"></div>
   ```
   With:
   ```html
   <img src="assets/images/your-image.jpg" alt="Description">
   ```

#### Colors & Branding

Edit CSS variables in `assets/css/style.css`:
```css
:root {
    --color-primary: #0066CC;      /* Main brand color */
    --color-secondary: #00C896;     /* Secondary color */
    --color-accent: #FF6B35;       /* Accent color */
}
```

## 🎯 Sections

1. **Hero Section**: Eye-catching introduction with animated particles
2. **Services**: 6 service cards with hover effects
3. **About Us**: Company information with features and stats
4. **Gallery**: Before/after images with filter and lightbox
5. **Testimonials**: Customer reviews carousel
6. **Contact**: Contact form and information

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🔧 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with Grid, Flexbox, Custom Properties
- **Vanilla JavaScript**: No frameworks, pure JS for performance
- **Google Fonts**: Poppins, Inter, Montserrat

## 📝 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Option 1: Netlify
1. Drag and drop the project folder to Netlify
2. Done! Your site is live

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in project directory

### Option 3: GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select main branch

### Option 4: Traditional Hosting
Upload all files via FTP to your web hosting provider

## 🎨 Design Features

- **Color Scheme**: Trust Blue (#0066CC) + Fresh Green (#00C896) + Energy Orange (#FF6B35)
- **Typography**: Modern sans-serif fonts (Poppins, Inter)
- **Animations**: Smooth scroll animations, hover effects, transitions
- **Icons**: Custom SVG icons throughout
- **Shadows**: Layered shadows for depth
- **Gradients**: Modern gradient backgrounds and accents

## 📞 Support

For questions or customization help, contact the developer.

## 📄 License

This project is created for CleanPro cleaning services. All rights reserved.

---

**Built with ❤️ for Andhra Pradesh**

