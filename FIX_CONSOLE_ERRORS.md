# 🔧 Console Xatolarni Tuzatish

## Console da Ko'riladigan Xatolar

Browser Console da quyidagi xatolar chiqishi mumkin. Ularni qanday hal qilish:

---

## 1. ❌ "Failed to load resource" - 404 Errors

### Alomat:
```
GET http://localhost:3002/_next/static/... 404 (Not Found)
```

### Sabab:
- Development mode da Turbopack static filelarni on-demand generate qiladi
- Ba'zi fayllar hali yaratilmagan

### Hal qilish:
```bash
# 1. Serverni to'xtatish
pkill -f "next dev"

# 2. .next papkani tozalash
cd portfolio
rm -rf .next

# 3. Qaytadan ishga tushirish
npm run dev

# 4. 15-20 soniya kutish
# 5. Brauzerda oching
```

---

## 2. ❌ "Hydration Error" 

### Alomat:
```
Warning: Text content did not match. Server: "..." Client: "..."
Error: Hydration failed because the initial UI does not match...
```

### Sabab:
- Server va Client da turli content generate bo'lmoqda
- Typing animation yoki dynamic content

### Hal qilish:
Bu xato ko'pincha typing animation tufayli normal. Lekin tuzatish uchun:

**HeroSection.tsx da:**
```tsx
// Typing animation faqat client-side ishlashi kerak
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

if (!mounted) return <div>Loading...</div>;
```

---

## 3. ❌ "Cannot read properties of undefined"

### Alomat:
```
TypeError: Cannot read properties of undefined (reading 'xyz')
```

### Sabab:
- Ma'lumot yuklanmagan
- Dictionary cache muammosi

### Hal qilish:
```bash
# Cache ni tozalash
# Brauzerda: Ctrl + Shift + Delete

# Yoki kod da null check:
if (!dictionary?.hero) return null;
```

---

## 4. ⚠️ "WebGL not supported" yoki Canvas Errors

### Alomat:
```
WebGL: CONTEXT_LOST_WEBGL
```

### Sabab:
- GPU driver muammosi
- Ko'p tablar ochiq

### Hal qilish:
```bash
# Qor animatsiyasini o'chirish
# O'ng pastdagi ❄️ tugma bilan

# Yoki kodda:
# OptimizedSnowAnimationWebGL.tsx - Canvas 2D ga fallback qiladi
```

---

## 5. ⚠️ Performance Warnings

### Alomat:
```
⚠️ LCP is slow: 2800ms (target: <2500ms)
⚠️ FPS is low: 45 (target: 60)
```

### Sabab:
- Zaif GPU
- Ko'p animatsiyalar

### Hal qilish:
Bu faqat warning - sayt ishlaydi. Lekin yaxshilash uchun:

```bash
# 1. Qor animatsiyasini o'chirish
# 2. Custom cursor ni o'chirish (mobile da avtomatik o'chadi)
# 3. Reduced motion ni yoqish:
# System Settings → Accessibility → Reduce motion
```

---

## 6. ❌ Module Import Errors

### Alomat:
```
Module not found: Can't resolve '@/lib/...'
```

### Sabab:
- TypeScript path alias muammosi
- Node modules yo'q

### Hal qilish:
```bash
cd portfolio

# 1. Node modules qaytadan o'rnatish
rm -rf node_modules package-lock.json
npm install

# 2. TypeScript cache tozalash
rm -rf .next

# 3. Server qaytadan
npm run dev
```

---

## 7. ⚠️ React Hook Warnings

### Alomat:
```
Warning: React Hook useEffect has a missing dependency
```

### Sabab:
- ESLint warning (kod ishlaydi)
- Dependencies to'liq emas

### Hal qilish:
Bu faqat warning. Production da muammo yo'q. Lekin tuzatish uchun dependency array ga qo'shish kerak.

---

## 8. ❌ Next.js Build Errors

### Alomat:
```
Error: Failed to compile
./components/...
```

### Sabab:
- Syntax xato
- TypeScript type xatosi

### Hal qilish:
```bash
# Terminal da ko'rsatilgan faylni ochish
# Xatoni tuzatish
# Hot reload avtomatik ishlaydi
```

---

## 🔍 Console Xatolarni Topish

### Browser DevTools:
```
1. F12 bosing
2. Console tab
3. Filter: "Errors" tanlang
4. Stacktrace ni o'qing
```

### Xato turlari:
- 🔴 **Error** (qizil) - Muhim, tuzatish kerak
- 🟡 **Warning** (sariq) - O'rta, yaxshilash kerak
- 🔵 **Info** (ko'k) - Ma'lumot, muammo emas

---

## ✅ Normal Console Messages

Quyidagilar **xato emas**, kutilgan output:

```javascript
// ✅ Normal
📊 Performance Metrics: {lcp: 1200, fid: 45, ...}
🎯 Estimated Performance Score: 98/100

// ✅ Normal (Development only)
[HMR] connected
Fast Refresh enabled

// ✅ Normal
FPS: 60 | Particles: 150 | WebGL

// ⚠️ Bu ham normal (first load)
⏳ Compiling /...
✓ Compiled in 200ms
```

---

## 🛠️ Debug Mode

Console da qo'shimcha ma'lumot uchun:

```javascript
// Browser Console da:
localStorage.setItem('debug', 'true');
location.reload();

// Ko'proq log ko'rinadi
```

---

## 📊 Performance Tab

Animatsiya muammolari uchun:

```
1. F12 → Performance tab
2. Record bosing
3. Saytda scroll qiling
4. Stop
5. FPS chart ni tekshiring (60fps bo'lishi kerak)
```

---

## 🔧 Quick Fix Commands

### Barcha muammolarni hal qilish uchun:

```bash
# 1. Serverni to'xtatish
pkill -f "next"

# 2. To'liq tozalash
cd portfolio
rm -rf .next node_modules

# 3. Qaytadan o'rnatish
npm install

# 4. Server
npm run dev

# 5. Browser cache tozalash
# Ctrl + Shift + Delete

# 6. Incognito da ochish
# Ctrl + Shift + N
# http://localhost:3005/en
```

---

## 📝 Log Files

Agar server loglarini saqlash kerak bo'lsa:

```bash
cd portfolio
npm run dev 2>&1 | tee logs/dev-$(date +%Y%m%d-%H%M%S).log
```

---

## 💡 Tips

1. **Incognito mode** - Eng yaxshi test usuli
2. **Hard Refresh** - Ctrl + Shift + R
3. **Disable cache** - DevTools → Network → Disable cache
4. **Clear storage** - DevTools → Application → Clear storage

---

## 🆘 Yordam Kerakmi?

Agar bu qo'llanma yordam bermasa:

1. Console screenshot oling
2. Terminal loglarni saqlang
3. Xato stacktrace ni copy qiling
4. GitHub Issue oching yoki Stack Overflow da savol bering

---

**Eslatma:** Development mode da ba'zi xatolar normal. Production build da ko'pchilik yo'qoladi:

```bash
npm run build
npm run start
```
