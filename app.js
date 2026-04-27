// CLI Commands Documentation - Interactive Script
(function() {
  'use strict';

  // ===== SIDEBAR TOGGLE (MOBILE) =====
  function initSidebarToggle() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (!toggle || !sidebar) return;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.classList.add('sidebar-overlay');
    document.body.appendChild(overlay);

    toggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      overlay.classList.toggle('visible', isOpen);
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('visible');
    });
  }

  // ===== SIDEBAR SUBGROUP TOGGLE =====
  function initSubgroupToggle() {
    const subgroups = document.querySelectorAll('.nav-subgroup');
    
    subgroups.forEach(group => {
      const link = group.querySelector('.nav-link.sub');
      if (link) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          group.classList.toggle('open');
        });
      }
    });
  }

  // ===== ACTIVE NAV LINK ON SCROLL =====
  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(section => observer.observe(section));
  }

  // ===== COPY TO CLIPBOARD =====
  function initCopyButtons() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    
    copyBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-command');
        if (!text) return;

        try {
          await navigator.clipboard.writeText(text);
          btn.classList.add('copied');
          btn.textContent = '✓';
          
          setTimeout(() => {
            btn.classList.remove('copied');
            btn.textContent = '📋';
          }, 2000);
        } catch (err) {
          // Fallback for older browsers
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          
          btn.classList.add('copied');
          btn.textContent = '✓';
          
          setTimeout(() => {
            btn.classList.remove('copied');
            btn.textContent = '📋';
          }, 2000);
        }
      });
    });
  }

  // ===== SEARCH FUNCTIONALITY =====
  function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const commandSections = document.querySelectorAll('.command-section');
    const searchIcon = document.querySelector('.search-icon');
    
    if (!searchInput) return;

    let debounceTimer;

    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const query = searchInput.value.toLowerCase().trim();
        performSearch(query, commandSections);
        
        // Update search icon
        if (searchIcon) {
          searchIcon.textContent = query ? '✕' : '🔍';
          searchIcon.style.cursor = query ? 'pointer' : 'default';
        }
      }, 150);
    });

    // Clear search on icon click
    if (searchIcon) {
      searchIcon.addEventListener('click', () => {
        if (searchIcon.textContent === '✕') {
          searchInput.value = '';
          performSearch('', commandSections);
          searchIcon.textContent = '🔍';
          searchIcon.style.cursor = 'default';
          searchInput.focus();
        }
      });
    }
  }

  function performSearch(query, commandSections) {
    if (!query) {
      commandSections.forEach(section => {
        section.classList.remove('search-hidden');
      });
      return;
    }

    commandSections.forEach(section => {
      const text = section.textContent.toLowerCase();
      const isVisible = text.includes(query);
      section.classList.toggle('search-hidden', !isVisible);
    });
  }

  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          
          // Close mobile sidebar
          const sidebar = document.getElementById('sidebar');
          const overlay = document.querySelector('.sidebar-overlay');
          if (sidebar) {
            sidebar.classList.remove('open');
            if (overlay) overlay.classList.remove('visible');
          }
        }
      });
    });
  }

  // ===== INIT =====
  document.addEventListener('DOMContentLoaded', () => {
    initSidebarToggle();
    initSubgroupToggle();
    initScrollSpy();
    initCopyButtons();
    initSearch();
    initSmoothScroll();
  });
})();