# Punith Godlolla — Personal Portfolio Website

Personal portfolio website for **Punith Godlolla** (B.Tech CSE — AI & ML, Artificial Intelligence and Machine Learning, Kuppam Engineering College, 2025–2029) built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks required).

Designed for a **Computer Science Engineering** student interested in **Artificial Intelligence and Machine Learning**, ready to host for free on **GitHub Pages**.

---

## Features

- **Dark-first modern design** (black, dark navy, electric blue accents) with a **Dark / Light theme toggle** saved in `localStorage`.
- **Fully responsive** across mobile, tablet, and desktop screens.
- **Complete sections**:
  - Home (intro, typing animation, profile portrait, Resume download, social icons)
  - About Me (background, goals, technical focus cards, quick facts)
  - Skills (animated progress indicators for Programming, Web, and AI/ML tools)
  - Education (vertical academic timeline)
  - Projects (category filter tabs + Live Demo & Source Code buttons)
  - Certifications (credentials with issuing organization, date, and links)
  - Achievements (academic, workshop, coding, and hackathon highlights)
  - Contact Me (direct links + client-side validated form with honest mailto fallback — no fake success messages)
  - Footer (copyright year, social links, smooth back-to-top button)
- **Vanilla JS interactions**: mobile drawer menu, smooth scrolling, active navigation highlighting, typing animation, scroll reveal animations (`IntersectionObserver`), theme persistence, project filtering, and accessible form validation.
- **Accessibility & performance**: semantic HTML5, skip link, ARIA labels, keyboard navigation, `prefers-reduced-motion` support, inline SVG icons (zero external JS libraries), and lazy-loaded project screenshots.

---

## Project Folder Structure

```text
portfolio/
├── index.html          # Main semantic HTML5 structure
├── css/
│   └── style.css       # Styling, dark/light theme variables, animations, responsive layout
├── js/
│   └── script.js       # Interactive features & contact form validation
├── images/
│   ├── profile.png     # Profile image placeholder (replace with your photo)
│   ├── project1.png    # Hospital Appointment Booking System preview
│   ├── project2.png    # AI-Based Student Performance Prediction preview
│   ├── project3.png    # Personal Portfolio Website preview
│   └── project4.png    # Machine Learning Prediction System preview
├── resume/
│   └── resume.pdf      # Placeholder resume PDF (replace with your actual resume)
└── README.md           # Documentation, GitHub & GitHub Pages guide
```

---

## How to Customize Personal Information

Open `index.html` and `js/script.js` in VS Code (or any editor) and replace these placeholders:

1. **Your Name & Brand Monogram**
   - Search `index.html` for `[Your Name]` and replace with your full name.
   - Replace `YN` inside `.brand-mark` with your initials (e.g., `PK`).
2. **Email & Social Links**
   - Replace `your.email@example.com` in **both** `index.html` and `PORTFOLIO_EMAIL` at the top of `js/script.js`.
   - Replace `https://github.com/YOUR-USERNAME` and `https://linkedin.com/in/YOUR-PROFILE` with your real profile URLs.
3. **Profile Photo & Project Screenshots**
   - Replace `images/profile.png` with a square headshot (e.g., 500×500 px). Keep the filename `profile.png` or update the `src` path in `index.html`.
   - Replace `images/project1.png` through `images/project4.png` with real screenshots of your projects (16:9 ratio works best, e.g., 1280×720 px).
4. **Resume PDF**
   - Replace `resume/resume.pdf` with your real PDF resume (keeping the exact name `resume.pdf`).
5. **Education, Skills, Certifications & Achievements**
   - Update `[Your College Name]`, `[X.XX / 10.0]`, `[Your School Name]`, and `[XX.X%]`.
   - Adjust skill bar percentages by updating both the visible text (e.g., `85%`), `aria-valuenow`, and `--level: 85%`.
   - Replace placeholder Live Demo and GitHub Source links for your projects and certification URLs.
6. **Typing Animation Roles**
   - Edit the `roles` array inside `js/script.js` to customize the rotating subtitles.

### Contact Form Behavior

Because GitHub Pages only hosts static files (HTML/CSS/JS), it cannot send emails by itself. The form validates user input and lets visitors click **Open in Email App** to send their message directly.

---

## Preview Locally

You can open `index.html` directly by double-clicking it in File Explorer. For the best experience in VS Code, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

---

## GitHub Integration Guide (Beginner Friendly)

### 1. Create a GitHub Account
- Visit https://github.com and click **Sign up**.
- Verify your email and pick a clean username (this username will appear in your live website URL).

### 2. Create a New Repository
1. Click the **`+`** icon in the top-right corner of GitHub and choose **New repository**.
2. Repository name: `personal-portfolio`
3. Visibility: select **Public** (required for free GitHub Pages hosting).
4. Leave "Add a README file" **unchecked** if you are uploading from your computer.
5. Click **Create repository**.
6. Copy the repository URL shown (looks like `https://github.com/punithreddy9747/personal-portfolio.git`).

### 3. Connect Your Local Project & Push with Git
Open **Terminal** or **PowerShell** inside your `portfolio` folder and run these commands one by one:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

**What each command does:**
- `git init` — Starts Git tracking inside your `portfolio` folder.
- `git add .` — Stages all files (`index.html`, `css/`, `js/`, `images/`, `resume/`, `README.md`) for saving.
- `git commit -m "Initial portfolio website"` — Saves a snapshot of your project with a short message.
- `git branch -M main` — Names the primary branch `main`.
- `git remote add origin YOUR_GITHUB_REPOSITORY_URL` — Links your local folder to your GitHub repository.
- `git push -u origin main` — Uploads your code to GitHub.

*(Alternative without command line: Inside your empty GitHub repo, click **uploading an existing file** and drag all files and folders in, then click **Commit changes**.)*

---

## Step-by-Step Deployment Using GitHub Pages

1. Open your `personal-portfolio` repository on GitHub.
2. Click the **Settings** tab near the top right.
3. In the left sidebar, select **Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, select **`main`** and folder **`/ (root)`**.
6. Click **Save**.
7. Wait **1–3 minutes** for GitHub to build and deploy your site (you can watch progress under the **Actions** tab).
8. Refresh **Settings → Pages** — your live website link will appear at the top!

**Expected live URL:**
```text
https://punithreddy9747.github.io/personal-portfolio/
```

---

## How to Update Your Live Website

Whenever you edit code, add a project, or replace your resume/images:

```bash
git add .
git commit -m "Describe what you updated"
git push
```

GitHub Pages automatically rebuilds and updates your live site within 1–2 minutes. Hard-refresh your browser (`Ctrl + Shift + R` on Windows or `Cmd + Shift + R` on Mac) to see the latest version.

---

## Troubleshooting Common Deployment Issues

| Problem | Likely Cause & Fix |
| :--- | :--- |
| **404 Page Not Found** | Make sure `index.html` is directly in the root folder (not nested inside an extra `portfolio/` subfolder), and check that the filename is lowercase `index.html`. |
| **Images or CSS not loading** | File paths on GitHub Pages are **case-sensitive**. Verify `images/profile.png`, `css/style.css`, and `js/script.js` match exact spelling and lowercase names. Use relative paths (`css/style.css`), **not** leading slashes (`/css/style.css`). |
| **Old version still showing** | Wait 1–2 minutes after `git push`, check the **Actions** tab for a green checkmark, and hard-refresh (`Ctrl + Shift + R`). |
| **Pages option locked / not free** | Ensure your repository visibility is set to **Public** under **Settings → General → Danger Zone**. |
| **`git push` rejected** | Run `git pull origin main --rebase` if you edited files directly on GitHub, then run `git push` again. |

---

## License

Free to customize and use for your personal portfolio.
