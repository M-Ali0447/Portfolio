# Advanced Portfolio Website

A cutting-edge, interactive portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Features multi-language support (English, Uzbek, Russian), custom animations, and glassmorphism design.

## 🚀 Features

- **Multi-Language Support (i18n)**: Seamless switching between English, Uzbek, and Russian
- **Dynamic Hero Section**: Animated typing effect and particle background
- **Interactive Projects Showcase**: Filterable grid with glassmorphism cards and detailed modals
- **Skills & Experience**: Visual skill charts and animated timeline
- **Contact Form**: Functional form with real-time validation
- **Snow Animation**: Seasonal snow effect with toggle control
- **Custom Cursor**: Enhanced interactive cursor experience
- **Glassmorphism Design**: Modern translucent UI components
- **Fully Responsive**: Optimized for all device sizes
- **Performance Optimized**: Built with Next.js 15 for optimal performance

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Email**: EmailJS (ready to integrate)

## 📦 Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3005](http://localhost:3000) in your browser

## 🔧 Configuration

### Personalization

1. **Profile Image**: Replace `/public/images/profile.jpg` with your own photo
2. **Personal Information**: Update the dictionary files in `app/[lang]/dictionaries/` with your information
3. **Projects**: Edit the projects data in `components/sections/ProjectsSection.tsx`
4. **Skills**: Modify the skills data in `components/sections/SkillsSection.tsx`
5. **Experience**: Update experience data in `components/sections/ExperienceSection.tsx`
6. **Contact Info**: Edit contact details in `components/sections/ContactSection.tsx`

### Email Integration

To enable the contact form with EmailJS:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Update `components/sections/ContactSection.tsx` with your credentials

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy!

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── [lang]/              # Multi-language routes
│   │   ├── dictionaries/    # Translation files
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── sections/            # Page sections
│   └── ui/                  # UI components
├── lib/
│   ├── i18n.ts             # i18n configuration
│   └── utils.ts            # Utility functions
├── public/
│   └── images/             # Static images
└── middleware.ts           # Route middleware
```

## 🎨 Customization

### Colors

Customize colors by editing the gradient classes in component files (look for `from-blue-500 to-purple-600`).

### Languages

To add a new language:
1. Create a new dictionary file: `app/[lang]/dictionaries/[lang-code].json`
2. Add the locale to `lib/i18n.ts`

## 📱 Responsive Design

Fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ⚡ Performance

- Lighthouse Score: 90+
- Optimized images with Next.js Image component
- Code splitting and lazy loading
- Efficient animations with Framer Motion

## 📄 License

MIT License - Feel free to use this template for your portfolio!

---

Built with ❤️ using Next.js 15
