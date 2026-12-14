<div align="center">

<img src="docs/og-banner.png" alt="Coding with Bugs — a Medium × Stack Overflow inspired home for developers" width="100%" />

<h1>🐞 Coding with Bugs</h1>

<p><strong>Where code meets conversation.</strong><br />
A <b>Medium × Stack Overflow</b> inspired home for developers — read sharp stories, ask hard questions, and share what you learn.</p>

<a href="https://codingwithbugs.vercel.app">
  <img alt="Live Demo" src="https://img.shields.io/badge/🚀_Live_Demo-Visit_Site-2f6bff?style=for-the-badge&labelColor=1d4ed8" />
</a>
<img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
<img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
<img alt="Vercel" src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />

<br /><br />

🌐 **[Live Site](https://codingwithbugs.vercel.app)** &nbsp;·&nbsp;
🗺️ **[Roadmap & Review Log](TODO.md)** &nbsp;·&nbsp;
🐛 **[Report a bug](https://github.com/sarveshkamdi7-collab/codingwithbugs/issues)**

</div>

---

## 📸 Preview

<table>
  <tr>
    <td width="68%" valign="top">
      <img src="docs/preview-desktop.png" alt="Coding with Bugs desktop home page" />
    </td>
    <td width="32%" valign="top">
      <img src="docs/preview-mobile.png" alt="Coding with Bugs mobile home page" />
    </td>
  </tr>
  <tr>
    <td align="center"><sub>🖥️ Desktop — bluish-white hero, story feed, and live sidebar</sub></td>
    <td align="center"><sub>📱 Mobile — fully responsive layout</sub></td>
  </tr>
</table>

---

## 💙 Why this project

Most developer communities make you choose: a quiet place to **read and write** (Medium),
or a busy place to **ask and answer** (Stack Overflow). **Coding with Bugs** puts both on one
calm, bluish-white home page — stories on the left, trending questions on the right, and one
search bar for everything.

> 🚧 This repository currently contains **the completed home page**. The roadmap for detail
> pages, accounts, and a real backend lives in [TODO.md](TODO.md).

---

## ✨ Features

| | Feature |
|---|---|
| 🏡 | **Bluish-white design system** — soft blue canvas, white cards, blue primary, teal accents |
| 📖 | **Medium-style story cards** — author, read time, tags, gradient cover, claps, save |
| 💬 | **Stack Overflow-style questions** — vote score, answer count, accepted badge, views |
| 🔎 | **Instant search** — filters titles, authors, excerpts, and tags as you type |
| 🗂️ | **Smart feed tabs** — For you, Trending, Latest, and Questions |
| 👏 | **Micro-interactions** — clap, bookmark, and follow with live state and animations |
| 🧭 | **Trending sidebar** — hottest questions, top writers, and an explore-tags cloud |
| 📱 | **Responsive** — mobile nav, stacked cards, cover-first mobile layout |
| ♿ | **Accessibility basics** — skip link, semantic landmarks, ARIA states, focus rings, reduced motion |
| ⚡ | **Zero build step** — plain HTML, CSS, and vanilla JavaScript |

---

## 🧱 Tech Stack

| Layer | Choice |
|-------|--------|
| 🎨 UI | HTML5 + hand-written CSS (custom properties, grid, flexbox) |
| ⚙️ Logic | Vanilla JavaScript (ES2020+) |
| 🔤 Type | Google Fonts — Inter & Plus Jakarta Sans |
| 🖼️ Icons | Inline SVG (no icon library) |
| 🚀 Hosting | Vercel — [codingwithbugs.vercel.app](https://codingwithbugs.vercel.app) |

---

## 🛠️ Run locally

```powershell
# Option A — just open it
start index.html
```

```bash
# Option B — local static server (recommended)
npx serve .
```

Then open the URL printed in your terminal. No install, no build, no env vars.

---

## 📂 Project structure

```text
codingwithbugs/
├── index.html            # Header, hero, feed, sidebar, footer
├── styles.css            # Bluish-white theme, layout, responsive rules, animations
├── script.js             # Demo data, card templates, tabs, search, interactions
├── favicon.svg           # Brand icon
├── docs/
│   ├── og-banner.png     # Social preview / README banner
│   ├── preview-desktop.png
│   └── preview-mobile.png
├── TODO.md               # Review log, decisions, and the full roadmap
├── .gitignore
└── README.md
```

---

## 🗺️ Roadmap

- [x] 💙 Bluish-white home page with stories, questions, and sidebar
- [x] 🚀 Deploy to Vercel
- [ ] 📄 Article and question detail pages
- [ ] 👤 Author profiles and tag result pages
- [ ] 🔐 Authentication (GitHub OAuth)
- [ ] 🗄️ Backend + database, persistent claps / saves / follows
- [ ] ✍️ Markdown editor, comments, voting, and notifications
- [ ] 🧪 Tests, accessibility audit, and CI

The full, review-ready plan — including decisions, phases, and acceptance criteria — is in
**[TODO.md](TODO.md)**. You can edit that file as the project evolves.

---

## 🧪 Demo data notice

All stories, questions, writers, and counts are **hardcoded demo data** in `script.js`.
Claps, bookmarks, and follows are kept in memory only, so they reset on refresh. This is
intentional for the home-page milestone; persistence arrives with the backend phase.

---

## 🤝 Contributing

Ideas, design feedback, and bug reports are welcome 🐛

1. 🍴 Fork the repository
2. 🌿 Create a branch: `git checkout -b feature/your-idea`
3. 💾 Commit your changes: `git commit -m "Add your idea"`
4. 📤 Push and open a pull request

Please keep the bluish-white visual language and accessibility basics intact.

---

## 👤 Author

**Sarvesh Kamdi**

- 🐙 GitHub: [@sarveshkamdi7-collab](https://github.com/sarveshkamdi7-collab)
- 🌐 Live project: [codingwithbugs.vercel.app](https://codingwithbugs.vercel.app)

---

<div align="center">

### ⭐ Enjoying the project?

Give it a star — it genuinely helps! 💙

<sub>Made with 💙, ☕, and a few friendly bugs 🐞</sub>

</div>
