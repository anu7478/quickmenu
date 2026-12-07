<p align="center"><img src="assets/cover.svg" alt="QuickMenu" width="100%"></p>

<p align="center">
  <a href="https://anu7478.github.io/quickmenu/"><b>🔴 Live demo (open on your phone)</b></a> ·
  <a href="#features">Features</a> ·
  <a href="#set-up-for-your-restaurant">Set up</a>
</p>

# QuickMenu: QR Menu & WhatsApp Ordering

Paper menus get dirty, prices change, and taking orders on busy nights is slow. **QuickMenu is a digital menu that customers open by scanning a QR code on the table.** They add dishes to a cart and send the order straight to the restaurant's WhatsApp, with the total and GST already calculated.

No app download, no monthly fee, no server: it is a static site that can be hosted free on GitHub Pages.

## Features

- 📱 **Mobile-first menu** with categories, veg / non-veg marks and search
- 🛒 **Cart** with quantity controls, saved even if the customer refreshes
- 🧾 **GST calculation** and order summary
- 💬 **One-tap WhatsApp ordering**: a formatted message with items, table number, notes and total
- ✏️ **Edit one file** (`menu.js`) to change dishes, prices, restaurant name and WhatsApp number
- ⚡ Loads instantly on slow mobile data (no framework, about 10 KB)

## Set up for your restaurant

1. Fork or download this repo
2. Edit `menu.js`: name, address, WhatsApp number and dishes
3. Enable GitHub Pages (Settings → Pages → main branch)
4. Create a QR code for your Pages link and print it on table cards

## How the order message looks

```
*New order – Spice Route Café*
For: Table 4

2 x Butter Chicken = ₹680
1 x Mango Lassi = ₹120

GST: ₹40
*Total: ₹840*
Note: less spicy
```

## Tech stack

HTML5 · CSS (mobile-first) · Vanilla JavaScript · localStorage · WhatsApp click-to-chat API · GitHub Pages

## Roadmap

- [ ] Admin page to edit the menu without touching code
- [ ] Online payment link (UPI) in the order message
- [ ] Hindi / Bengali menu language toggle

---

Built by **Annapurna Kumari**, freelance full-stack developer. Want this for your café, cloud kitchen or bakery? [Message me on LinkedIn](https://www.linkedin.com/in/annapurna-kumari-ba36a8297/).
