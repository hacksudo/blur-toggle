# 🌓 Hacksudo Dark & Blur Toggle (Firefox Extension)

A lightweight Firefox extension that allows users to switch between:

- 🌙 Dark Mode
- 🌫 Blur Mode (Privacy Screen)
- ☀ Normal Mode

With a single click on the toolbar icon, the extension cycles through the three modes.

---

## 🚀 Features

✔ One-click toggle  
✔ Works on all websites  
✔ No tracking  
✔ No analytics  
✔ No remote scripts  
✔ Fully client-side  

---

## 🛠 How It Works

The extension injects local CSS into the active tab using Firefox WebExtension APIs.

Modes:

1. Dark Mode → Applies invert + hue-rotate CSS filter  
2. Blur Mode → Applies full-page blur effect  
3. Normal Mode → Removes all injected styles  

No data is collected or transmitted.

---

## 📦 Installation (Temporary - Developer Mode)

1. Open Firefox
2. Go to: `about:debugging#/runtime/this-firefox`
3. Click **Load Temporary Add-on**
4. Select `manifest.json`
6. right click on addon and do pin to toolbar
7. Done
---

## 🔐 Privacy

This extension:

- Does NOT collect user data
- Does NOT track browsing activity
- Does NOT communicate with external servers
- Does NOT store personal information

---

## 📁 Project Structure

manifest.json
background.js
styles.css
blur.css
icon.png


---

## 🧠 Permissions Used

- `activeTab` → To inject CSS into the current tab
- `tabs` → To manage tab state
- `<all_urls>` → To allow styling on all websites

---

## 📄 License

MIT License

---

## ✨ Author

Vishal Waghmare
Hacksudo.com
