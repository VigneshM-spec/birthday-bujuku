# 🎂 Happy Birthday Bujuku — Project Structure

## 📁 Folder Layout

```
birthday-project/
│
├── index.html                  ← Main page (open this in browser)
│
├── css/
│   └── style.css               ← All styling & animations
│
├── js/
│   └── main.js                 ← All JavaScript logic
│
└── assets/
    ├── images/                 ← All photos go here
    │   ├── cover-photo.jpeg    ← Polaroid photo on lock screen
    │   ├── ribbone.png         ← Ribbon decoration
    │   ├── slide1.jpeg         ← Slideshow image
    │   ├── img1.jpg            ← Gift 1 photos
    │   ├── img22.jpeg
    │   ├── img23.jpeg
    │   ├── 24.jpeg … 32.jpeg
    │   ├── 01.jpeg … 17.jpeg   ← Gift 3 photos
    │   ├── in.jpeg
    │   └── out.jpeg
    │
    ├── videos/
    │   └── vid 1.mp4           ← Gift 2 video
    │
    └── songs/
        └── full song.mp3       ← Background music
```

## 🚀 How to Upload to GitHub

1. Create a new repo on GitHub (e.g. `birthday-surprise`)
2. Upload **all files** keeping the folder structure intact
3. Go to **Settings → Pages → Deploy from branch → main**
4. Share the link! 🎉

## ✏️ Quick Customisations

| What to change | Where |
|---|---|
| Passcode | `js/main.js` → `const CORRECT = "0125"` |
| Start date (love counter) | `js/main.js` → `const START_DATE` |
| Letter text | `index.html` → inside `<div class="letter-card">` |
| Slideshow captions | `index.html` → `<div class="slide-caption">` |
| Gift photo lists | `js/main.js` → `const GIFT_DATA` |
