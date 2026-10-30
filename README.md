# Janardhana Chari Sunkara - Engineering & Developer Portfolio

A clean, modern, high-performance single-page portfolio website tailored for **Janardhana Chari Sunkara** (Electrical Engineer & Full-Stack Developer).

Built with semantic **HTML5**, **Tailwind CSS**, and **Vanilla JavaScript**, featuring a dark-mode optimized aesthetic, smooth animations, interactive project cards, and an ATS-friendly resume companion.

---

## 🌟 Key Features

- **Dark-Mode Aesthetic**: Sleek deep-slate background (`#0b0f17`), neon cyan/emerald glowing accents, and glassmorphic panels.
- **8 Comprehensive Sections**:
  1. **Hero Section**: Headline, punchy 3-sentence engineering bio, CTAs ("View Projects", "Contact Me", "Download Resume"), and interactive terminal card.
  2. **About Me**: Engineering story (from electrical systems to full-stack), philosophy, and 4 core strength cards.
  3. **Technical Skills**: Categorized badge grid (Frontend, Backend & Databases, Hardware/Programming Tools, Core Competencies).
  4. **Work Experience**: Sleek timeline showcasing full-stack impact and industrial automation systems.
  5. **Featured Projects**: 4 modern cards with live demo/repo links, tags, key engineering features, and dynamic category filtering.
  6. **Education & Certifications**: B.Tech degree card + verified certifications.
  7. **Contact Section**: One-click copy email button with toast feedback, direct links, and an interactive contact form.
  8. **Footer**: Navigation anchors, copyright, and smooth back-to-top button.
- **ATS-Friendly Resume**: Includes `resume.html` with a one-click "Print / Save as PDF" function designed for recruiters.
- **Zero Heavy Build Tooling**: Loads instantly without `node_modules` or build steps—ready to host on GitHub Pages, Netlify, or Vercel.

---

## 📂 File Architecture

```
Portfolio/
├── index.html            # Main single-page portfolio
├── resume.html           # Clean, printable ATS-friendly resume companion
├── assets/
│   ├── css/
│   │   └── styles.css    # Custom scrollbar, grid pattern, glow effects, keyframes
│   └── js/
│       └── main.js       # Mobile menu, nav spy, filters, copy email, contact form
└── README.md             # Documentation and deployment instructions
```

---

## 🚀 How to Run Locally

You do not need to install complex dependencies. You can run the portfolio in any of these ways:

### Option 1: Direct File Open
Double-click `index.html` in your file explorer to open it directly in any browser (Chrome, Edge, Firefox, Brave).

### Option 2: Live Server (VS Code)
If using VS Code:
1. Install the **Live Server** extension.
2. Right-click `index.html` and click **"Open with Live Server"**.

### Option 3: Python Local Server
Run in PowerShell / Terminal:
```powershell
python -m http.server 3000
```
Then open `http://localhost:3000` in your browser.

---

## ⚙️ Customization Guide

### 1. Update Contact Information & Links
In `index.html` and `resume.html`:
- Replace `janardhana.sunkara@example.com` with your actual email address.
- Replace `https://github.com` with your GitHub profile URL (`https://github.com/your-username`).
- Replace `https://linkedin.com` with your LinkedIn profile URL (`https://linkedin.com/in/your-username`).

### 2. Connect the Contact Form to a Backend
The contact form currently validates fields and simulates successful submission with a toast notification. To receive real emails without backend code:
- Register at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com).
- Add the form endpoint:
  ```html
  <form id="contact-form" action="https://formspree.io/f/{your_form_id}" method="POST">
  ```

---

## 🌐 Free One-Click Deployment

### Deploy to GitHub Pages:
1. Create a repository on GitHub named `portfolio` or `<your-username>.github.io`.
2. Push this folder to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Janardhana Chari Sunkara Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings > Pages > Branch**, select `main`, and click **Save**. Your site will be live in 1-2 minutes!

### Deploy to Vercel or Netlify:
- Drag and drop this folder onto [Netlify Drop](https://app.netlify.com/drop) or import the repository in [Vercel](https://vercel.com).
