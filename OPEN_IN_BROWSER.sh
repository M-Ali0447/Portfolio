#!/bin/bash

echo "🚀 Portfolio Saytini Ochish"
echo "============================"
echo ""

# Server holatini tekshirish
if ! curl -s http://localhost:3005/en > /dev/null 2>&1; then
    echo "❌ Server ishlamayapti!"
    echo ""
    echo "Serverni ishga tushiring:"
    echo "  cd portfolio"
    echo "  npm run dev"
    exit 1
fi

echo "✅ Server ishlayapti!"
echo ""

# Browser ochish
URL="http://localhost:3005/en"

echo "🌐 Brauzerda ochilmoqda: $URL"
echo ""

# Linux da default browserda ochish
if command -v xdg-open > /dev/null; then
    xdg-open "$URL" 2>/dev/null &
elif command -v gnome-open > /dev/null; then
    gnome-open "$URL" 2>/dev/null &
elif command -v google-chrome > /dev/null; then
    google-chrome "$URL" 2>/dev/null &
elif command -v firefox > /dev/null; then
    firefox "$URL" 2>/dev/null &
else
    echo "⚠️  Browser topilmadi. Qo'lda oching:"
    echo ""
    echo "  $URL"
fi

echo ""
echo "📝 Console xatolarni ko'rish uchun:"
echo "  1. Brauzerda F12 ni bosing"
echo "  2. Console tab ga o'ting"
echo "  3. Qizil xatolarni qidiring"
echo ""
echo "🔧 Agar CSS/JS ishlamasa:"
echo "  1. Ctrl + Shift + Delete (cache tozalash)"
echo "  2. Yoki Ctrl + Shift + N (Incognito)"
echo "  3. Saytni qaytadan oching"
