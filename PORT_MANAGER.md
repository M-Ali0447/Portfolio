# 🔌 Port Manager - Portfolio

## Port Muammosini Hal Qilish

### ❌ Muammo: "EADDRINUSE: address already in use"

Bu xatolik port band bo'lganda chiqadi.

---

## 🛠️ Hal Qilish Usullari

### **1️⃣ USUL: Portni Tozalash (Tavsiya etiladi)**

#### Linux/Mac:
```bash
# Port 3001 ni tozalash
lsof -ti:3001 | xargs kill -9

# Yoki NPM script bilan
cd portfolio
npm run kill-port
```

#### Windows (PowerShell):
```powershell
# Port 3001 ni topish
Get-NetTCPConnection -LocalPort 3001

# To'xtatish
Stop-Process -Id [PID] -Force
```

#### Windows (CMD):
```cmd
# Port ni topish
netstat -ano | findstr :3001

# To'xtatish (PID ni almashtiring)
taskkill /PID [PID] /F
```

---

### **2️⃣ USUL: Boshqa Portga O'tish**

Portfolio endi **PORT 3002** da ishlaydi!

#### Server ishga tushirish:
```bash
cd portfolio

# Development mode - PORT 3002 (yangi default)
npm run dev

# Yoki aniq port ko'rsatish:
npm run dev:3001  # Port 3001
npm run dev:3003  # Port 3003
```

#### Saytni ochish:
```
🌐 http://localhost:3005/en  (Yangi default port)
🌐 http://localhost:3001/en  (Eski port)
🌐 http://localhost:3003/en  (Alternativ)
```

---

## 🚀 Tez Ishga Tushirish

### Avtomatik port tozalash va ishga tushirish:
```bash
cd portfolio

# Port ni tozalash va server ishga tushirish
npm run kill-port && npm run dev
```

### Yoki qo'lda:
```bash
# 1. Portni tozalash
lsof -ti:3002 | xargs kill -9

# 2. Server ishga tushirish
cd portfolio
npm run dev
```

---

## 📋 Barcha Portlarni Tekshirish

### Qaysi portlar band:
```bash
# Linux/Mac
lsof -i :3001
lsof -i :3002
lsof -i :3003

# Barcha Next.js jarayonlar
ps aux | grep "next dev"
```

### Barcha Next.js jarayonlarni to'xtatish:
```bash
pkill -f "next dev"
pkill -f "next start"
```

---

## ⚙️ NPM Scripts (package.json)

```json
{
  "scripts": {
    "dev": "next dev -p 3002",          // Asosiy dev server (PORT 3002)
    "dev:3001": "next dev -p 3001",     // Port 3001
    "dev:3003": "next dev -p 3003",     // Port 3003
    "start": "next start -p 3005",       // Production (PORT 3002)
    "start:3001": "next start -p 3001",  // Production port 3001
    "kill-port": "lsof -ti:3002 | xargs kill -9 || echo 'Port is free'"
  }
}
```

---

## 🔍 Port Band Bo'lsa Sabablari

1. **Eski server hali ishlamoqda**
   ```bash
   # Tekshirish
   ps aux | grep "next"
   
   # To'xtatish
   pkill -f "next"
   ```

2. **Boshqa dastur portni ishlatmoqda**
   ```bash
   # Qaysi dastur ishlatyapti?
   lsof -i :3001
   
   # Natija:
   # COMMAND   PID  USER
   # node    12345  user
   ```

3. **Zombie process (to'xtatilmagan jarayon)**
   ```bash
   # Barcha zombie process larni topish
   ps aux | grep defunct
   
   # Tozalash
   kill -9 [PID]
   ```

---

## 🎯 Tavsiya Etilgan Ish Tartibi

### Development boshlash:
```bash
cd portfolio

# 1. Avval tozalash
npm run kill-port

# 2. Server ishga tushirish
npm run dev

# 3. Brauzerda ochish
# http://localhost:3002/en
```

### Production deploy:
```bash
cd portfolio

# 1. Build qilish
npm run build

# 2. Production server
npm run start

# 3. Test qilish
# http://localhost:3002/en
```

---

## 🐛 Troubleshooting

### Xato: "Cannot find module"
```bash
cd portfolio
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Xato: "Port is already in use"
```bash
# Usul 1: Port o'zgartirish
npm run dev:3003

# Usul 2: Portni tozalash
lsof -ti:3005 | xargs kill -9
npm run dev
```

### Server ishlamayapti
```bash
# Barcha Next.js jarayonlarni to'xtatish
pkill -f "next"

# .next papkani tozalash
rm -rf .next

# Qaytadan ishga tushirish
npm run dev
```

---

## 💡 Pro Tips

1. **Har doim bitta port ishlatish:**
   - Development: `3005`
   - Production: `3005`
   - Backup: `3005`

2. **Port tozalash script:**
   ```bash
   # ~/.bashrc yoki ~/.zshrc ga qo'shing
   alias kill-port="lsof -ti:3005 | xargs kill -9"
   alias portfolio-dev="cd ~/portfolio && npm run dev"
   ```

3. **Avtomatik restart:**
   ```bash
   # nodemon bilan
   npm install -g nodemon
   nodemon --exec "npm run dev"
   ```

---

## 📊 Hozirgi Holat

✅ **Default Port:** 3003  
✅ **Alternativ Portlar:** 3001, 3003  
✅ **Kill script:** `npm run kill-port`  
✅ **Multi-port support:** ✓  

---

## 🎉 Tayyor!

Endi portfolio saytingiz:
- ✅ Port 3002 da ishlaydi
- ✅ Port conflict muammosiz
- ✅ Oson boshqarish scriplar bilan
- ✅ Alternativ portlar mavjud

**Server ishga tushirish:**
```bash
cd portfolio
npm run dev
```

**Ochish:**
```
http://localhost:3003/en
```
