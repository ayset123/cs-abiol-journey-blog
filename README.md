# CS Journey Blog (SE101 Final Project)

A responsive, zero-template blog website built with **plain HTML5, CSS3, and vanilla JavaScript** documenting my Computer Science journey from 1st Year through 4th Year, On-the-Job Training (OJT), and Final Reflection.

## Folder Structure

```text
journey-blog/
├── index.html        # Home page with hero, stats, filter tabs, search, and post grid
├── post.html         # Dynamic article reader with reading progress bar & prev/next nav
├── about.html        # Author profile, technical skills, and OJT summary
├── contact.html      # Validated contact form and direct links
├── README.md         # Project documentation
├── css/
│   └── styles.css    # Responsive mobile-first styles & dark theme variables
└── js/
    ├── posts.js      # Structured array of all 8 required blog posts
    └── main.js       # Mobile nav, filtering, search, & form logic
```

## Features Included

1. **8 Complete Chronological Posts:** 1st–4th Year, 3 OJT logs, and 1 Final Reflection.
2. **Dark Cyber Theme:** Custom dark palette with a circuit background and frosted-glass cards.
3. **Category Filter & Live Search:** Filter by 1st–4th Year, OJT Logs, or Final Reflection, plus instant keyword search.
4. **Reading Time & Scroll Progress Bar:** Automatically estimates reading time and tracks scroll progress on `post.html`.
5. **Responsive Mobile Navigation:** Collapsible hamburger menu for viewports `<= 768px`.

## Deployment (GitHub + Vercel / Netlify)

1. Personalize `Richard Jr N. Abiol`, `Asian Institute of Science and Technology`, `VioTech I.T. Solutions`, and your email/GitHub handle across the HTML/JS files.
2. Initialize Git and push with meaningful commits:
   ```bash
   git init
   git add .
   git commit -m "feat: initial responsive CS Journey Blog structure"
   git branch -M main
   git remote add origin https://github.com/ayset123/cs-journey-blog.git
   git push -u origin main
   ```
3. Import the repository into **Vercel** or **Netlify** (no build command needed; root directory is `.`).
