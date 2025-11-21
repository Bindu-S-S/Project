# Bindu Yerramsetti - Portfolio Website

A modern, responsive portfolio website built with React showcasing WordPress development expertise, experience, and skills.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with seamless experience across all devices
- **Modern UI**: Clean, professional design with smooth animations and transitions
- **SEO Optimized**: Semantic HTML and meta tags for better search engine visibility
- **Smooth Navigation**: Scroll-to-section functionality with fixed header
- **Interactive Sections**:
  - Hero section with call-to-action
  - About section with key highlights
  - Comprehensive skills showcase
  - Timeline-based experience section
  - Education background
  - Contact form with social links

## 🛠️ Technologies Used

- **React 18.2.0**: Modern JavaScript library for building user interfaces
- **React Router DOM 6.20.0**: Client-side routing
- **Lucide React**: Beautiful, consistent icons
- **CSS3**: Custom styling with CSS variables and animations
- **React Scripts 5.0.1**: Build tooling and development server

## 📁 Project Structure

```
bindu-portfolio/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.js
│   │   │   └── Header.css
│   │   └── Footer/
│   │       ├── Footer.js
│   │       └── Footer.css
│   ├── pages/
│   │   └── Home/
│   │       ├── Home.js
│   │       ├── Home.css
│   │       └── sections/
│   │           ├── Hero/
│   │           │   ├── Hero.js
│   │           │   └── Hero.css
│   │           ├── About/
│   │           │   ├── About.js
│   │           │   └── About.css
│   │           ├── Skills/
│   │           │   ├── Skills.js
│   │           │   └── Skills.css
│   │           ├── Experience/
│   │           │   ├── Experience.js
│   │           │   └── Experience.css
│   │           ├── Education/
│   │           │   ├── Education.js
│   │           │   └── Education.css
│   │           └── Contact/
│   │               ├── Contact.js
│   │               └── Contact.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files:
```bash
cd bindu-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## 📜 Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`
Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm test`
Launches the test runner in interactive watch mode.

## 🎨 Customization

### Colors
Colors are defined using CSS variables in `src/index.css`. You can customize the color scheme by modifying:
```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #1e40af;
  --accent-color: #3b82f6;
  /* ... other colors */
}
```

### Content
Update your personal information in the respective section components:
- **Hero**: `src/pages/Home/sections/Hero/Hero.js`
- **About**: `src/pages/Home/sections/About/About.js`
- **Skills**: `src/pages/Home/sections/Skills/Skills.js`
- **Experience**: `src/pages/Home/sections/Experience/Experience.js`
- **Education**: `src/pages/Home/sections/Education/Education.js`
- **Contact**: `src/pages/Home/sections/Contact/Contact.js`

### Profile Image
Replace the placeholder in the Hero section with your actual image by adding your image to the `public` folder and updating the image path in `Hero.js`.

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

The optimized production build will be in the `build` folder.

### Deployment Options
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **Traditional Hosting**: Upload the `build` folder contents

## 📧 Contact Form Integration

The contact form currently displays a success message. To make it functional:

1. **EmailJS**: Add EmailJS integration
2. **Formspree**: Use Formspree service
3. **Custom Backend**: Create your own API endpoint
4. **Netlify Forms**: Use Netlify's form handling

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: > 769px

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Bindu Sai Shivani Yerramsetti**
- Email: yerramsettibindu19@gmail.com
- Location: Baltimore, MD
- Phone: +1 (667) 802-7331

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Built with [Create React App](https://create-react-app.dev/)

---

**Note**: Remember to update social media links (LinkedIn, GitHub) in the Footer and Contact components with your actual profiles.
