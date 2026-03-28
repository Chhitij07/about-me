# Chhitij Saraswat - Portfolio

A simple, fast, zero-dependency, and highly interactive vanilla HTML/CSS/JS portfolio.

## Architecture

This project requires **NO build steps**. It's built with modern Vanilla JS and Vanilla CSS variables.

-   `index.html`: The semantic structure and modal templates.
-   `css/style.css`: Contains the design system, typography (Google Fonts Outfit/Inter), responsive layout, and dark-theme glassmorphism.
-   `js/script.js`: Powers the `IntersectionObserver` scroll animations and the core interaction logic for the "Deep Dive" contextual drawers.

## How to Deploy to GitHub Pages (Free Hosting)

Since this project has no build step, deploying to GitHub Pages takes less than 2 minutes.

1.  **Initialize Git:**
    ```bash
    git init
    git add .
    git commit -m "Initial commit ✨"
    ```
2.  **Create a Repository:**
    Go to GitHub, create a new empty repository (public).
3.  **Push the Code:**
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git push -u origin main
    ```
4.  **Enable GitHub Pages:**
    - Go to your repository **Settings** on GitHub.
    - Click on **Pages** in the left sidebar.
    - Under the **Build and deployment** section, select **Deploy from a branch**.
    - For the branch, select `main` (or `master`) and folder `/(root)`.
    - Click **Save**.
5.  **You're Live!**
    GitHub will provision an SSL certificate and give you a URL like `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`.
