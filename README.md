# Professional Portfolio Website - React

A modern, fully responsive personal portfolio website built with React. Features include dark mode toggle, smooth animations, multiple pages with different content sections, and a professional design.

## 🚀 Features

- ✨ **Fully Responsive Design** - Mobile, tablet, and desktop support
- 🌙 **Dark Mode Toggle** - Switch between light and dark themes
- 🎨 **Theme Colors** - Choose from 6 different accent colors (Blue, Purple, Green, Red, Pink, Orange)
- ⚡ **Smooth Animations** - CSS transitions and animations throughout
- 📱 **Mobile-First Approach** - Optimized for all screen sizes
- ♿ **Accessible** - WCAG compliant with proper focus styles
- 🔍 **SEO Ready** - Proper semantic HTML
- 💾 **localStorage Support** - Persists user preferences
- 🎯 **Production Ready** - Optimized build and clean code

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js           # Navigation bar with dark mode toggle
│   ├── Navbar.css
│   ├── Footer.js           # Footer with copyright info
│   ├── Footer.css
│   ├── ProjectCard.js      # Reusable project card component
│   └── ProjectCard.css
├── pages/
│   ├── Home.js             # Hero section and features
│   ├── Home.css
│   ├── About.js            # About, education, career objective
│   ├── About.css
│   ├── Projects.js         # Projects showcase
│   ├── Projects.css
│   ├── Skills.js           # Skills with progress bars
│   ├── Skills.css
│   ├── Resume.js           # Resume preview and download
│   ├── Resume.css
│   ├── Contact.js          # Contact form and social links
│   ├── Contact.css
│   ├── Settings.js         # Theme and display settings
│   └── Settings.css
├── styles/
│   └── global.css          # Global styles and CSS variables
├── ThemeContext.js         # React Context for theme management
├── App.js                  # Main app with routing
├── App.css
├── index.js                # Entry point with ThemeProvider
└── index.css

public/
├── index.html              # HTML template
├── favicon.ico
└── manifest.json

package.json               # Dependencies and scripts
```

## 🛠️ Technologies Used

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **CSS3** - Modern styling with CSS variables
- **React Hooks** - useState, useContext, useEffect
- **LocalStorage API** - Persist user settings

## 📦 Installation

1. **Navigate to the project:**
```bash
cd c:\Users\ASUS\Desktop\portfolio
```

2. **Dependencies are already installed**, but to install manually:
```bash
npm install
```

## 🚀 Development & Running

### Start Development Server
```bash
npm start
```
The app will open at `http://localhost:3000` with hot reload enabled.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `build/` folder.

### Serve Production Build Locally
```bash
npm install -g serve
serve -s build
```

## 🎨 Customization

### Update Personal Information
Edit the following sections in the respective pages:

**Home Page** (`src/pages/Home.js`):
- Name and title
- Introduction text
- Hero buttons

**About Page** (`src/pages/About.js`):
- Education details
- Career objective
- Technologies of interest

**Projects Page** (`src/pages/Projects.js`):
- Project details (title, description, tech stack)
- GitHub and live demo links

**Skills Page** (`src/pages/Skills.js`):
- Skill categories and proficiency levels
- Competencies

**Resume Page** (`src/pages/Resume.js`):
- Contact information
- Professional summary
- Experience details
- Education
- Certifications

**Contact Page** (`src/pages/Contact.js`):
- Contact information
- Social media links

### Theme Customization

The portfolio uses CSS variables for theming. Edit `src/styles/global.css` to customize:

```css
:root {
  /* Light Mode Colors */
  --bg-primary: #ffffff;
  --bg-secondary: #f8f9fa;
  --text-primary: #212529;
  --primary-color: #3b82f6;
  --secondary-color: #8b5cf6;
}
```

### Color Themes

Six pre-built color themes are available:
- **Blue** (default)
- **Purple**
- **Green**
- **Red**
- **Pink**
- **Orange**

Users can switch colors from the Settings page.

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

All components are mobile-first and fully responsive.

## 🌙 Dark Mode

- Toggle available in the navbar
- Settings are saved to localStorage
- Automatically applied on page reload

## 🎯 Pages Overview

| Page | Purpose |
|------|---------|
| Home | Hero section with introduction and call-to-action |
| About | Education, career objective, and technologies |
| Projects | Showcase of projects with descriptions and links |
| Skills | Technical skills with proficiency levels |
| Resume | Resume preview and download option |
| Contact | Contact form and social media links |
| Settings | Theme, color, and display preferences |

## ✅ Performance Optimizations

- Code splitting with React Router
- Optimized CSS with variables
- Smooth animations using CSS transitions
- Lazy loading ready for images
- Production build: ~82KB gzipped

## 🔐 Security

- No external API calls in production
- Contact form is client-side (implement backend for email)
- XSS protection through React
- CSRF considerations for future server integration

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Focus styles on all interactive elements
- Keyboard navigation support
- Sufficient color contrast ratios
- Responsive text sizing

## 📱 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
PORT=3001 npm start
```

### Build Fails
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
npm run build
```

### Dark Mode Not Working
- Clear localStorage in DevTools
- Check browser console for errors
- Verify ThemeContext is properly wrapped in index.js

## 📦 Deployment

### Deploy to GitHub Pages
1. Add homepage to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio"
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Deploy:
```bash
npm run build
npm run deploy
```

### Deploy to Vercel
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import GitHub repository
4. Vercel auto-detects React and deploys

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify
3. Or connect GitHub repository for auto-deployment

## 📝 Future Enhancements

- [ ] Backend integration for contact form
- [ ] Blog section
- [ ] Testimonials carousel
- [ ] Search functionality
- [ ] Analytics integration
- [ ] Multi-language support
- [ ] PWA features

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Your Name - Full Stack Developer | AI Enthusiast

## 🤝 Contributing

Contributions are welcome! Feel free to fork and submit pull requests.

## 📧 Contact

- Email: your.email@example.com
- GitHub: [github.com/yourprofile](https://github.com/yourprofile)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)

---

**Last Updated**: February 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
