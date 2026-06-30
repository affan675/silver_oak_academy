// js/main.js - Handles header/footer loading, dark mode, mobile menu
document.addEventListener('DOMContentLoaded', function () {

  const headerContainer = document.getElementById('header-container');
  const footerContainer = document.getElementById('footer-container');

  // Load Header
  if (headerContainer) {
    fetch('../components/header.html')
      .then(response => {
        if (!response.ok) throw new Error('Header not found');
        return response.text();
      })
      .then(html => {
        headerContainer.innerHTML = html;
        executeInlineScripts(headerContainer);
        // Initialise dark mode and mobile menu after header is in DOM
        initDarkMode();
        initMobileMenu();
      })
      .catch(err => console.error('Error loading header:', err));
  }

  // Load Footer
  if (footerContainer) {
    fetch('../components/footer.html')
      .then(response => {
        if (!response.ok) throw new Error('Footer not found');
        return response.text();
      })
      .then(html => {
        footerContainer.innerHTML = html;
        executeInlineScripts(footerContainer);
      })
      .catch(err => console.error('Error loading footer:', err));
  }

  // ---------- Dark Mode ----------
  function initDarkMode() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      htmlElement.classList.add('dark');
      htmlElement.classList.remove('light');
      if (themeIcon) themeIcon.textContent = '☀️';
    } else {
      htmlElement.classList.add('light');
      htmlElement.classList.remove('dark');
      if (themeIcon) themeIcon.textContent = '🌙';
    }

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        if (htmlElement.classList.contains('dark')) {
          htmlElement.classList.remove('dark');
          htmlElement.classList.add('light');
          localStorage.setItem('theme', 'light');
          if (themeIcon) themeIcon.textContent = '🌙';
        } else {
          htmlElement.classList.add('dark');
          htmlElement.classList.remove('light');
          localStorage.setItem('theme', 'dark');
          if (themeIcon) themeIcon.textContent = '☀️';
        }
      });
    }
  }

  // ---------- Mobile Menu ----------
  function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        if (menuIconOpen && menuIconClose) {
          menuIconOpen.classList.toggle('hidden');
          menuIconClose.classList.toggle('hidden');
        }
      });
    }
  }

  // ---------- Run <script> tags inside loaded HTML ----------
  function executeInlineScripts(container) {
    const scripts = container.querySelectorAll('script');
    scripts.forEach(script => {
      const newScript = document.createElement('script');
      Array.from(script.attributes).forEach(attr => {
        newScript.setAttribute(attr.name, attr.value);
      });
      newScript.textContent = script.textContent;
      script.parentNode.replaceChild(newScript, script);
    });
  }
});