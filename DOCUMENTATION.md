# Code Axis Technologies - Complete Project Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack & Dependencies](#tech-stack--dependencies)
3. [Project Structure](#project-structure)
4. [Installation & Setup](#installation--setup)
5. [Available Scripts](#available-scripts)
6. [Features](#features)
7. [Pages & Routing](#pages--routing)
8. [Components](#components)
9. [State Management](#state-management)
10. [Styling & Theme](#styling--theme)
11. [Data Structure](#data-structure)
12. [Development Guidelines](#development-guidelines)
13. [Deployment](#deployment)
14. [Contributing](#contributing)

---

## Project Overview

**Code Axis Technologies** is a modern, professional fellowship program website designed to showcase academic and professional development opportunities. The website is built with cutting-edge technologies including React 18, Vite, and Tailwind CSS.

### Key Information
- **Project Name:** Code Axis Technologies
- **Version:** 1.0.0
- **Repository:** `Salma-Shahid/Code-Axis-Technologies`
- **Live Site:** https://code-axis-technologies.vercel.app
- **Primary Language:** JavaScript (97%)
- **Status:** Active Development

### Project Goals
- Provide a seamless user experience for fellowship program exploration
- Showcase company services and internship opportunities
- Enable user registration and login functionality
- Display company mission, vision, and team information
- Facilitate contact and inquiries through integrated forms

---

## Tech Stack & Dependencies

### Core Technologies

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | ^18.3.1 | UI framework for building interactive components |
| **Vite** | ^6.0.7 | Fast build tool and development server |
| **React Router DOM** | ^6.30.1 | Client-side routing and navigation |
| **Tailwind CSS** | ^3.4.17 | Utility-first CSS framework for styling |
| **Zustand** | ^5.0.3 | Lightweight state management library |
| **Framer Motion** | ^11.18.2 | Animation library for smooth interactions |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| Vite Plugin React | ^4.3.4 | React support for Vite |
| PostCSS | ^8.5.1 | CSS processing tool |
| Autoprefixer | ^10.4.20 | Vendor prefix automation |
| TypeScript Types | ^18.3.18 | React type definitions |

---

## Project Structure

```
Code-Axis-Technologies/
├── public/
│   └── favicon.svg              # Site favicon
├── src/
│   ├── assets/                  # Images, icons, and media files
│   ├── components/              # Reusable React components
│   │   ├── Navbar.jsx          # Navigation bar component
│   │   ├── Footer.jsx          # Footer component
│   │   ├── Layout.jsx          # Main layout wrapper
│   │   ├── ThemeToggle.jsx     # Dark/Light mode toggle
│   │   ├── ScrollReveal.jsx    # Scroll animation wrapper
│   │   ├── SectionHeader.jsx   # Section title component
│   │   ├── Notification.jsx    # Toast notification display
│   │   └── Icon.jsx            # SVG icon library
│   ├── data/
│   │   └── siteData.js         # Static site content and configuration
│   ├── pages/                   # Page components for each route
│   │   ├── Home.jsx            # Hero and landing page
│   │   ├── About.jsx           # Company information
│   │   ├── Services.jsx        # Services offered
│   │   ├── Internships.jsx     # Internship programs
│   │   ├── Contact.jsx         # Contact form and info
│   │   ├── Login.jsx           # User login page
│   │   └── Signup.jsx          # User registration page
│   ├── store/
│   │   └── useStore.js         # Zustand store configuration
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── index.html                  # HTML entry point
├── package.json                # Project dependencies and scripts
├── package-lock.json           # Locked dependency versions
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── .gitignore                  # Git ignore rules
└── README.md                   # Basic project information
```

---

## Installation & Setup

### Prerequisites
- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)
- Git for cloning the repository

### Step-by-Step Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Salma-Shahid/Code-Axis-Technologies.git
   cd Code-Axis-Technologies
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```
   This generates optimized files in the `dist/` folder

5. **Preview production build**
   ```bash
   npm run preview
   ```

---

## Available Scripts

```bash
# Development
npm run dev        # Start Vite development server with hot reload
npm run build      # Build optimized production bundle
npm run preview    # Preview the production build locally
```

### What Each Script Does

- **`npm run dev`**
  - Starts a local development server
  - Enables hot module replacement (HMR) for instant updates
  - Perfect for development and testing
  - Access at `http://localhost:5173`

- **`npm run build`**
  - Creates an optimized production build
  - Minifies JavaScript and CSS
  - Optimizes images and assets
  - Output goes to `dist/` directory

- **`npm run preview`**
  - Serves the production build locally
  - Allows testing the build before deployment
  - Access at `http://localhost:4173`

---

## Features

### Core Features
✅ **Dark/Light Mode Toggle**
- Persistent theme preference stored in localStorage
- Smooth transitions between themes
- Applied globally across all pages

✅ **Responsive Design**
- Mobile-first approach
- Optimized for mobile, tablet, and desktop devices
- Flexible layouts using Tailwind CSS

✅ **Multi-Page Application**
- 7 dedicated pages with specific content
- Smooth navigation using React Router
- SEO-friendly URL structure

✅ **Form Validation**
- Client-side validation for all forms
- Real-time error feedback
- Success/error notifications

✅ **Scroll Animations**
- Smooth scroll-reveal effects
- Powered by Framer Motion
- Enhanced user engagement

✅ **Accessibility**
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Screen reader friendly

✅ **SEO Optimization**
- Meta tags in HTML head
- Descriptive page titles
- Open Graph tags for social sharing
- Semantic HTML elements

---

## Pages & Routing

### Route Configuration

| Page | Route | Component | Purpose |
|------|-------|-----------|---------|
| Home | `/` | `Home.jsx` | Landing page with hero section, features, programs preview, metrics, and testimonials |
| About | `/about` | `About.jsx` | Company mission, vision, values, team showcase, and timeline |
| Services | `/services` | `Services.jsx` | Detailed description of fellowship services with icons |
| Internships | `/internships` | `Internships.jsx` | Program cards, benefits listing, and application process |
| Contact | `/contact` | `Contact.jsx` | Contact form, company information, and embedded map |
| Login | `/login` | `Login.jsx` | User login form with email/password validation |
| Sign Up | `/signup` | `Signup.jsx` | User registration form with validation rules |

### Page Descriptions

#### Home Page (`/`)
- **Hero Section:** Compelling introduction with CTA buttons
- **Features Section:** Key highlights of the fellowship program
- **Programs Preview:** Cards showcasing different programs
- **Metrics Section:** Statistics about success rates and alumni
- **Testimonials:** User feedback and success stories

#### About Page (`/about`)
- **Company Mission:** Core purpose and objectives
- **Vision Statement:** Long-term goals and aspirations
- **Company Values:** Core principles guiding decisions
- **Team Section:** Showcase of team members with photos
- **Company Timeline:** Historical milestones and achievements

#### Services Page (`/services`)
- List of professional services offered
- Each service includes:
  - Service title
  - Detailed description
  - Associated icon
  - Key benefits

#### Internships Page (`/internships`)
- Program cards with details
- Benefits section listing opportunities
- Application process steps
- CTA for applying
- Duration and timeline information

#### Contact Page (`/contact`)
- **Contact Form:**
  - Name field
  - Email field
  - Message textarea
  - Submit button with validation
- **Contact Information:**
  - Email address
  - Phone number
  - Physical address
- **Google Maps embed**
- **Success/Error notifications**

#### Login Page (`/login`)
- Email input field
- Password input field
- Form validation
- Remember me checkbox
- Sign up link
- Error notifications

#### Sign Up Page (`/signup`)
- Full name input
- Email input
- Password input
- Confirm password field
- Terms agreement checkbox
- Form validation
- Success notification after registration
- Login link for existing users

---

## Components

### Navbar Component (`Navbar.jsx`)
**Purpose:** Main navigation bar with links and theme toggle

**Features:**
- Responsive navigation menu
- Mobile hamburger menu (collapsible)
- Links to all main pages
- Theme toggle button
- Active route highlighting
- Sticky positioning option

**Props:** None (uses React Router context)

**Key Methods:**
- `toggleMenu()` - Toggles mobile menu visibility
- `toggleTheme()` - Switches between dark/light mode

---

### Footer Component (`Footer.jsx`)
**Purpose:** Site footer with links and information

**Features:**
- Company information section
- Quick links to main pages
- Social media links
- Newsletter signup (optional)
- Copyright notice
- Responsive columns layout

**Content Sections:**
- About Company
- Quick Links
- Services
- Contact Info
- Follow Us (social media)

---

### Layout Component (`Layout.jsx`)
**Purpose:** Main layout wrapper for consistent page structure

**Structure:**
- Navbar at top
- Page content in middle
- Footer at bottom

**Features:**
- Consistent styling across pages
- Proper spacing and padding
- Responsive container

---

### ThemeToggle Component (`ThemeToggle.jsx`)
**Purpose:** Dark/Light mode toggle button

**Features:**
- SVG icons for sun/moon
- Smooth transition animations
- Persists preference in localStorage
- Accessible (ARIA labels)

**Usage:**
```jsx
<ThemeToggle />
```

---

### ScrollReveal Component (`ScrollReveal.jsx`)
**Purpose:** Wraps content to add scroll-triggered animations

**Features:**
- Fade-in animation on scroll
- Slide animations (left, right, up, down)
- Customizable delay and duration
- Stagger effect for multiple children

**Props:**
- `children` - Content to animate
- `direction` - Animation direction (up, down, left, right)
- `delay` - Animation delay in seconds

**Usage:**
```jsx
<ScrollReveal direction="up" delay={0.2}>
  <div>Animated Content</div>
</ScrollReveal>
```

---

### SectionHeader Component (`SectionHeader.jsx`)
**Purpose:** Consistent section title styling

**Props:**
- `title` - Section title text
- `subtitle` - Optional subtitle text

**Usage:**
```jsx
<SectionHeader 
  title="Our Services"
  subtitle="What We Offer"
/>
```

---

### Notification Component (`Notification.jsx`)
**Purpose:** Display toast notifications for user feedback

**Features:**
- Success messages (green)
- Error messages (red)
- Auto-dismiss after 5 seconds
- Position at top-right
- Smooth fade animation

**Usage:**
```jsx
const showNotification = useNotificationStore();
showNotification('Success!', 'success');
showNotification('Error occurred', 'error');
```

---

### Icon Component (`Icon.jsx`)
**Purpose:** SVG icon library for consistent iconography

**Includes Icons:**
- Home, About, Services, Internships
- Contact, Login, Logout
- Menu, Close, Search
- Theme icons (Sun, Moon)
- Social media icons
- Various feature icons
- Success, error, warning icons

**Usage:**
```jsx
import Icon from './components/Icon';

<Icon name="home" size={24} className="text-blue-500" />
```

---

## State Management

### Zustand Store (`store/useStore.js`)

The application uses Zustand for lightweight state management.

**Store Configuration:**

```javascript
// Theme State
- isDarkMode: boolean - Current theme setting
- toggleTheme() - Toggle between dark/light mode

// Notifications
- notifications: array - Active notification messages
- addNotification(message, type) - Add notification
- removeNotification(id) - Remove notification

// User Authentication
- user: object | null - Current user data
- isAuthenticated: boolean - Login status
- login(credentials) - Handle user login
- logout() - Handle user logout
```

**Usage Example:**
```jsx
import { useStore } from './store/useStore';

function MyComponent() {
  const isDarkMode = useStore(state => state.isDarkMode);
  const toggleTheme = useStore(state => state.toggleTheme);
  
  return (
    <button onClick={toggleTheme}>
      {isDarkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
```

---

## Styling & Theme

### Tailwind CSS Configuration

**Color Palette:**
```
- Primary: Black (#000000)
- Secondary: White (#FFFFFF)
- Grey Shades: 
  - #1F2937 (dark grey)
  - #374151 (medium grey)
  - #9CA3AF (light grey)
```

### Dark Mode
- Implemented using Tailwind's `dark:` prefix
- Toggled via theme store
- Applied globally to entire app
- Smooth transitions between modes

### CSS Custom Properties (`index.css`)
- Global font families
- Animation keyframes
- Base typography styles
- Responsive breakpoints

### Responsive Breakpoints
```
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
```

---

## Data Structure

### Site Data (`data/siteData.js`)

Contains all static content for the website:

**Services Data:**
```javascript
{
  id: unique identifier,
  title: "Service Name",
  description: "Service description",
  icon: "icon-name",
  features: ["feature1", "feature2"]
}
```

**Internship Programs:**
```javascript
{
  id: unique identifier,
  title: "Program Name",
  duration: "duration in months",
  description: "program description",
  benefits: ["benefit1", "benefit2"],
  requirements: ["requirement1"]
}
```

**Team Members:**
```javascript
{
  id: unique identifier,
  name: "Team Member Name",
  position: "Job Title",
  image: "image-url",
  bio: "short biography"
}
```

---

## Development Guidelines

### Code Style

**File Naming:**
- Components: PascalCase (e.g., `Navbar.jsx`, `ThemeToggle.jsx`)
- Utilities: camelCase (e.g., `useStore.js`, `siteData.js`)
- CSS files: lowercase with hyphens (e.g., `index.css`)

**Component Structure:**
```jsx
// Import statements
import React, { useState } from 'react';
import Icon from './Icon';

// Component definition
function ComponentName({ prop1, prop2 }) {
  // State and hooks
  const [state, setState] = useState(false);
  
  // Event handlers
  const handleClick = () => {};
  
  // Render
  return (
    <div className="component-class">
      {/* JSX content */}
    </div>
  );
}

// Export
export default ComponentName;
```

### Best Practices

1. **Component Reusability**
   - Keep components small and focused
   - Extract repeated patterns into separate components
   - Use props for customization

2. **Performance**
   - Use React.memo for expensive components
   - Implement lazy loading for pages
   - Optimize images and assets

3. **Accessibility**
   - Use semantic HTML elements
   - Include ARIA labels
   - Ensure keyboard navigation
   - Maintain color contrast ratios

4. **State Management**
   - Keep state close to where it's used
   - Use Zustand for global state
   - Avoid prop drilling

5. **Styling**
   - Use Tailwind utility classes
   - Avoid inline styles
   - Keep CSS organized by component
   - Use dark mode classes consistently

---

## Deployment

### Deployment to Vercel

The project is currently deployed on Vercel at: https://code-axis-technologies.vercel.app

**Deployment Steps:**

1. **Connect Repository**
   - Push code to GitHub
   - Connect GitHub account to Vercel

2. **Configure Build**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Deploy**
   - Push to main branch
   - Vercel automatically builds and deploys

4. **Environment Variables**
   - Add any necessary API keys in Vercel dashboard
   - Variables are available during build and runtime

### Build Output
- Production build generates optimized files in `dist/` folder
- Automatic minification and optimization
- Service worker caching (if configured)
- CDN distribution for fast loading

### Performance Optimization
- Image optimization via Vite
- Code splitting for pages
- Tree-shaking for unused code
- Gzip compression
- Browser caching headers

---

## Contributing

### Getting Started
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly in development mode
5. Commit with clear messages: `git commit -m "Add feature description"`
6. Push to your fork: `git push origin feature/your-feature-name`
7. Open a Pull Request with detailed description

### Reporting Issues
- Use GitHub Issues tab
- Include detailed description
- Provide steps to reproduce
- Include screenshots if relevant
- Mention browser and OS used

### Code Review Process
1. Submit PR with description
2. Wait for feedback from maintainers
3. Make requested changes
4. Request re-review
5. Once approved, PR will be merged

---

## Troubleshooting

### Common Issues

**Issue: Dependencies not installing**
```bash
# Solution: Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Issue: Port 5173 already in use**
```bash
# Solution: Use different port
npm run dev -- --port 3000
```

**Issue: Styles not applying**
- Clear browser cache
- Restart development server
- Check Tailwind configuration
- Verify CSS import in main.jsx

**Issue: Routes not working**
- Check React Router setup in App.jsx
- Verify page component paths
- Ensure components are properly exported

---

## Contact & Support

For issues, questions, or suggestions:
- **GitHub Issues:** https://github.com/Salma-Shahid/Code-Axis-Technologies/issues
- **Live Site:** https://code-axis-technologies.vercel.app
- **Repository:** https://github.com/Salma-Shahid/Code-Axis-Technologies

---

## License

This project is available for educational and commercial use. Please check the repository for specific license information.

---

**Last Updated:** June 2026  
**Project Status:** Active Development  
**Maintained By:** Salma Shahid
