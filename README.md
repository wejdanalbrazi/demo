# Mid Lin Interiors - Simple HTML Website

A clean, modern portfolio website built with pure HTML, CSS, and JavaScript - no frameworks, no build tools needed!

## Features

✨ **Fully Responsive** - Works perfectly on desktop, tablet, and mobile  
🌍 **Bilingual** - English and Arabic with RTL support  
🌓 **Dark/Light Mode** - Theme toggle with localStorage persistence  
📱 **Mobile-First** - Optimized for all screen sizes  
🎨 **Modern Design** - Clean, minimalist aesthetic with blue accent (#004e91)  

## How to Use

### Option 1: Open Directly in Browser
1. Simply double-click `index.html`
2. The website will open in your default browser
3. That's it! No installation needed.

### Option 2: Use a Local Server (Recommended)
For best results, use a local web server:

**Using Python 3:**
```bash
cd static-site
python3 -m http.server 8000
```
Then open: http://localhost:8000

**Using Python 2:**
```bash
cd static-site
python -m SimpleHTTPServer 8000
```
Then open: http://localhost:8000

**Using Node.js (if installed):**
```bash
npx serve static-site
```

## File Structure

```
static-site/
├── index.html      # Main HTML file (all content)
├── styles.css      # All styling and responsive design
├── script.js       # Language toggle, theme toggle, form handling
├── images/         # Portfolio images
└── README.md       # This file
```

## Customization

### Change Colors
Edit `styles.css` and modify the CSS variables:
```css
:root {
    --color-primary: #004e91;  /* Blue accent color */
    --color-bg: #ffffff;        /* Background color */
    --color-text: #1a1a1a;      /* Text color */
}
```

### Add/Remove Portfolio Projects
Edit `index.html` and add/remove `portfolio-card` divs in the portfolio section.

### Update Contact Information
Edit `index.html` and update the email, phone, and address in the contact section.

### Change Translations
Edit the `data-en` and `data-ar` attributes in `index.html` to change text.

## Deployment

Upload all files to any web hosting service:
- **Netlify**: Drag and drop the `static-site` folder
- **Vercel**: Deploy via GitHub or drag and drop
- **GitHub Pages**: Push to a repository and enable GitHub Pages
- **Any FTP hosting**: Upload all files to your web server

## Browser Support

✅ Chrome, Firefox, Safari, Edge (all modern versions)  
✅ Mobile browsers (iOS Safari, Chrome Mobile)  
✅ Internet Explorer 11+ (with minor visual differences)

## Features Explained

### Language Toggle
- Click the globe icon to switch between English and Arabic
- Automatically changes text direction (LTR/RTL)
- Preference saved in browser's localStorage

### Dark Mode Toggle
- Click the sun/moon icon to switch themes
- Smooth transitions between light and dark
- Preference saved in browser's localStorage

### Contact Form
- Client-side validation
- Form data is logged to browser console
- Shows success message after submission
- To connect to a backend, modify the form submit handler in `script.js`

## No Build Process Needed

This website uses:
- ✅ Plain HTML5
- ✅ Pure CSS3
- ✅ Vanilla JavaScript (ES6+)
- ❌ No React/Vue/Angular
- ❌ No npm/webpack/vite
- ❌ No build step required

Just open and go!

## License

Free to use and modify for your projects.

---

**Mid Lin Interiors** - Crafting Spaces, Elevating Lives
# middemo
# demo
