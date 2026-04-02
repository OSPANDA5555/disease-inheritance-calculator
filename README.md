# 🌊 Disease Inheritance & Risk Prediction Calculator

A modern web application for calculating genetic disease inheritance risk using Punnett squares. Ported from Python logic with visual enhancements.

## ✨ Features
- **10+ Disease Database** with recessive/dominant inheritance patterns
- **Interactive Punnett Square** - Visual 2x2 grid with color-coded results:
  | Color | Meaning |
  |-------|---------|
  | 🔴 Red | Affected |
  | 🟡 Yellow | Carrier (Recessive only) |
  | 🟢 Green | Normal/Unaffected |
- **Real-time Risk Calculation** matching biological probabilities
- **Fully Responsive** - Works on desktop, tablet, mobile
- **Beautiful Blue Theme** with smooth animations

## 📋 Quick Start
1. Open `index.html` in any browser
2. Select a disease (e.g., \"Cystic Fibrosis\")
3. Choose parent genotypes (AA/Aa/aa)
4. Click **Calculate Risk**
5. View Punnett square, offspring genotypes, and % risk

## 🧬 Example Results
**Cystic Fibrosis (Recessive), Aa × Aa:**
- Offspring: AA, Aa, Aa, aa
- Risk: **25%**
- Visual: 1 red (aa), 2 yellow (Aa), 1 green (AA)

**Huntington's (Dominant), Aa × aa:**
- Offspring: Aa, aa, Aa, aa
- Risk: **50%**

## 🗂️ Files
| File | Description |
|------|-------------|
| `index.html` | Main app structure |
| `style.css` | Blue-themed responsive design |
| `js/disease_db.js` | Database & core algorithms |
| `script.js` | UI logic & Punnett visualization |
| `TODO.md` | Development tracker |

## 🎨 Design
- **Blue Ocean Theme**: Gradients from deep navy to sky blue
- **Enhanced Table**: Larger cells, bold fonts, hover effects
- **Professional UI**: Cards, shadows, smooth transitions

Built with vanilla HTML/CSS/JS - No frameworks needed!

---

⭐ **Enjoy calculating genetic risks!**
