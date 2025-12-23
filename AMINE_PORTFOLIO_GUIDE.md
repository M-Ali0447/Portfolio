# 🎨 Amine Portfolio - Professional Portfolio Website

## 🚀 Quick Start

Amine Portfolio saytini ko'rish uchun:

```bash
cd portfolio
npm run dev
```

Sayt manzili: **http://localhost:3005/en**

---

## 📋 Sayt Bo'limlari

### 1. **Hero Section** - Asosiy Sahifa
- ✅ "Hi, I'm Amine" greeting
- ✅ Professional title va description
- ✅ 2 ta CTA tugma (See Projects, Hire Me)
- ✅ 3 ta statistika kartasi (24+ Years, 100+ Projects, 95% Satisfaction)
- ✅ Animated background
- ✅ Scroll indicator

### 2. **What Drives Me** - Professional Ma'lumotlar
- ✅ 3 ustun layout
- ✅ Languages & Technologies (10+ items)
- ✅ Education & Certifications
- ✅ Projects & Achievements
- ✅ Icon bilan har bir ustun
- ✅ Hover animatsiyalari

### 3. **Philosophy Section** - Crafting Digital Excellence
- ✅ 2 ustun layout (matn + 3D animatsiya)
- ✅ 3 ta asosiy prinsip:
  - User-Centric Design
  - Performance Optimization
  - Agile Development
- ✅ Animated orbitlar va particles

### 4. **Featured Work** - Loyihalar Portfolio
- ✅ Filter tugmalari (All, Web Design, Mobile Apps, etc.)
- ✅ 3 ta asosiy loyiha:
  - BICY E-commerce
  - GameHub Landing
  - Healthcare App
- ✅ Har bir loyihada:
  - Texnologiyalar badges
  - Results metrics
  - CTA tugmalari (Live Demo, GitHub, etc.)
- ✅ Masonry grid layout

### 5. **Services** - Xizmatlar (4x2 Grid)
- ✅ 4 ta asosiy xizmat:
  - Web Development
  - App Development
  - Digital Marketing
  - Email Marketing
- ✅ Har birida 5-6 ta feature
- ✅ Icon va gradient ranglari

### 6. **Testimonials** - Mijozlar Fikrlari
- ✅ Carousel slider
- ✅ 3 ta testimonial
- ✅ Rating stars
- ✅ Client ma'lumotlari
- ✅ Navigation buttons
- ✅ Pagination dots

### 7. **Blog Highlights** - So'nggi Maqolalar
- ✅ 3 ta blog post kartochkasi
- ✅ Date va read time
- ✅ Excerpt preview
- ✅ Read More links

### 8. **Contact** - Aloqa Bo'limi
- ✅ 2 ustun layout (info + form)
- ✅ 4 ta kontakt ma'lumoti:
  - Email
  - Phone
  - Address
  - Availability
- ✅ 7 ta social links
- ✅ Contact form:
  - Name, Email, Subject, Message
  - File attachment
  - Preferred contact method
  - Privacy checkbox
- ✅ Response time va confidentiality badges

### 9. **Footer**
- ✅ Newsletter subscription
- ✅ Tagline: "Crafting digital experiences since 2000"
- ✅ Copyright va links
- ✅ Privacy Policy, Terms, Cookies
- ✅ Animated background

---

## 🎨 Dizayn Xususiyatlari

### Rang Palitra:
```css
Primary: #2563EB (Blue)
Secondary: #7C3AED (Purple)
Accent: #10B981 (Green)
Backgrounds: #FFFFFF, #F8FAFC, #F1F5F9
Text: #1E293B, #475569
```

### Gradient Kombinatsiyalar:
- Blue → Cyan: `from-blue-500 to-cyan-500`
- Purple → Pink: `from-purple-500 to-pink-500`
- Green → Emerald: `from-green-500 to-emerald-500`
- Orange → Red: `from-orange-500 to-red-500`

### Tipografiya:
- Font Family: Inter (Google Fonts)
- Headings: Font Weight 700
- Body: Font Weight 400
- Line Height: 1.6

---

## ✨ Animatsiyalar

### Framer Motion Effektlar:
1. **Page Entry Animations**
   - Fade in + Slide up
   - Staggered delays

2. **Hover Effects**
   - Scale transformations
   - Color transitions
   - Shadow enhancements

3. **Scroll Animations**
   - `whileInView` triggers
   - Viewport once: true

4. **Background Animations**
   - Rotating gradients
   - Pulsing circles
   - Floating particles

---

## 📱 Responsive Design

### Breakpoints:
```css
Mobile: < 768px
Tablet: 768px - 1024px
Desktop: > 1024px
```

### Mobile Optimizations:
- Hamburger menu
- Stacked layouts
- Touch-friendly buttons
- Optimized images

---

## 🔧 Texnik Stack

- **Framework:** Next.js 16.1.0
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Fonts:** Inter (Google Fonts)

---

## 📂 Fayl Strukturasi

```
portfolio/
├── app/[lang]/
│   ├── amine-page.tsx          # Asosiy Amine sahifasi
│   ├── dictionaries/
│   │   └── amine-en.json       # Amine content (EN)
├── components/sections/
│   ├── AmineHeroSection.tsx
│   ├── AmineDrivesSection.tsx
│   ├── AminePhilosophySection.tsx
│   ├── AmineFeaturedWork.tsx
│   ├── AmineServicesSection.tsx
│   ├── AmineContactSection.tsx
│   ├── AmineTestimonialsSection.tsx
│   ├── AmineBlogSection.tsx
│   └── AmineFooter.tsx
```

---

## 🌐 Saytni Ko'rish

### Development Mode:
```bash
npm run dev
```
URL: http://localhost:3005/en

### Production Build:
```bash
npm run build
npm run start
```

---

## 🎯 Performance Optimizatsiya

### Lighthouse Goals:
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

### Optimizations:
- ✅ Next.js Image component
- ✅ Dynamic imports
- ✅ CSS-in-JS optimized
- ✅ Lazy loading sections
- ✅ Debounced scroll events

---

## 📊 SEO Features

- ✅ Semantic HTML markup
- ✅ Meta tags optimized
- ✅ Open Graph tags
- ✅ Structured data ready
- ✅ XML sitemap ready
- ✅ robots.txt configured

---

## 🚀 Keyingi Qadamlar

### Content Personalization:
1. `amine-en.json` faylini tahrirlang
2. Rasmlarni `/public/projects/` ga qo'shing
3. Profile image: `/public/images/amine-profile.jpg`
4. Company logos: `/public/testimonials/`

### Feature Additions:
- [ ] Dark mode toggle
- [ ] Blog CMS integration
- [ ] Contact form backend (EmailJS)
- [ ] Google Analytics
- [ ] Multi-language support (FR, ES)

### Deployment:
- **Vercel:** Automatic deployment
- **Netlify:** Alternative option
- **Custom domain:** Configure DNS

---

## 📧 Support

Savol yoki yordam kerak bo'lsa:
- Email: hello@amine.dev
- Documentation: AMINE_PORTFOLIO_GUIDE.md

---

**Made with ❤️ using Next.js & TypeScript**
