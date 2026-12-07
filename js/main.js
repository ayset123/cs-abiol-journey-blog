/**
 * Journey Blog - Main Application Script (main.js)
 * Handles:
 * 1. Responsive Mobile Navigation Menu
 * 2. Home Page: Post Filtering & Live Search
 * 3. Post Page: Dynamic Article Rendering, Reading Time, & Scroll Progress Bar
 * 4. Contact Page: Client-side Form Validation & Feedback
 */

(function () {
  "use strict";


  function setStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage quota or privacy-mode errors
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      toggleBtn.innerHTML = theme === "dark"
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  /* --------------------------------------------------------------------------
     3. Mobile Navigation Menu
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    const menuBtn = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* --------------------------------------------------------------------------
     4. Utilities: Reading Time & Badge Class
     -------------------------------------------------------------------------- */
  function calculateReadingTime(htmlContent) {
    const plainText = htmlContent.replace(/<[^>]*>/g, " ").trim();
    const wordCount = plainText.split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(wordCount / 180));
    return `${minutes} min read`;
  }

  function getBadgeClass(category) {
    if (category === "ojt") return "badge badge-ojt";
    if (category === "reflection") return "badge badge-reflection";
    return "badge badge-year";
  }

  /* --------------------------------------------------------------------------
     5. Home Page: Render Posts, Filter, Search, & Bookmarks
     -------------------------------------------------------------------------- */
  function initHomePage() {
    const grid = document.getElementById("posts-grid");
    if (!grid || typeof BLOG_POSTS === "undefined") return;

    let activeFilter = "all";
    let searchQuery = "";

    const filterButtons = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("search-input");
    function renderPosts() {
      const query = searchQuery.trim().toLowerCase();

      const filtered = BLOG_POSTS.filter(function (post) {
        const matchesCategory =
          activeFilter === "all" ||
          post.category === activeFilter;

        const matchesSearch =
          !query ||
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.tags.some(function (t) { return t.toLowerCase().includes(query); });

        return matchesCategory && matchesSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <p>No posts match your current filter or search.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(function (post) {
        const readTime = calculateReadingTime(post.content);
        return `
          <article class="post-card">
            <div class="post-card-top">
              <span class="${getBadgeClass(post.category)}">${post.badge}</span>
            </div>
            <h2><a href="post.html?id=${encodeURIComponent(post.id)}">${post.title}</a></h2>
            <p>${post.excerpt}</p>
            <div class="post-meta">
              <span>${post.date} &bull; ${readTime}</span>
              <a class="read-more" href="post.html?id=${encodeURIComponent(post.id)}">Read &rarr;</a>
            </div>
          </article>
        `;
      }).join("");

    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const chosen = btn.getAttribute("data-filter") || "all";
        const wasActive = btn.classList.contains("active");
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        if (wasActive) {
          activeFilter = "all";
        } else {
          btn.classList.add("active");
          activeFilter = chosen;
        }
        renderPosts();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        searchQuery = e.target.value;
        renderPosts();
      });
    }

    renderPosts();
  }

  /* --------------------------------------------------------------------------
     6. Post Detail Page: Load Post by URL Query (?id=...) & Reading Progress
     -------------------------------------------------------------------------- */
  function initPostPage() {
    const articleContainer = document.getElementById("article-content");
    if (!articleContainer || typeof BLOG_POSTS === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const postId = params.get("id") || BLOG_POSTS[0].id;
    const postIndex = BLOG_POSTS.findIndex(function (p) { return p.id === postId; });
    const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : BLOG_POSTS[0];

    document.title = `${post.title} | CS Journey Blog`;

    const readTime = calculateReadingTime(post.content);
    const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
    const nextPost = postIndex >= 0 && postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

    articleContainer.innerHTML = `
      <a class="back-link" href="index.html">&larr; Back to all posts</a>
      <header class="article-header">
        <span class="${getBadgeClass(post.category)}">${post.badge}</span>
        <h1>${post.title}</h1>
        <div class="article-meta">
          <span>${post.date}</span>
          <span>&bull;</span>
          <span>${readTime}</span>
        </div>
      </header>
      <div class="article-body">
        ${post.content}
      </div>
      <div class="tag-list">
        ${post.tags.map(function (tag) { return `<span class="tag">#${tag}</span>`; }).join("")}
      </div>
      <nav class="post-nav" aria-label="Post navigation">
        ${prevPost ? `
          <a class="post-nav-link" href="post.html?id=${encodeURIComponent(prevPost.id)}">
            <span class="post-nav-label">&larr; Previous Post</span>
            <span class="post-nav-title">${prevPost.title}</span>
          </a>` : "<div></div>"}
        ${nextPost ? `
          <a class="post-nav-link" href="post.html?id=${encodeURIComponent(nextPost.id)}" style="text-align: right;">
            <span class="post-nav-label">Next Post &rarr;</span>
            <span class="post-nav-title">${nextPost.title}</span>
          </a>` : ""}
      </nav>
    `;

    // Reading progress bar on scroll
    const progressBar = document.getElementById("reading-progress");
    if (progressBar) {
      window.addEventListener("scroll", function () {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = `${progress}%`;
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. Contact Page: Form Validation & Submission Feedback
     -------------------------------------------------------------------------- */
  function initContactPage() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      feedback.className = "form-feedback";

      if (!name || !email || !message) {
        feedback.textContent = "Please fill in your name, email address, and message.";
        feedback.classList.add("error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = "Please enter a valid email address.";
        feedback.classList.add("error");
        return;
      }

      feedback.textContent = `Thanks, ${name}! Your message has been recorded locally for this demo.`;
      feedback.classList.add("success");
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     8. Initialize All Modules on DOM Ready
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initHomePage();
    initPostPage();
    initContactPage();
  });
})();
