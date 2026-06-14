/**
 * App.js
 * Core application logic for Guidely frontend.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // Theme Management (Light / Dark Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById('themeToggle');
    const rootElement = document.documentElement;

    // Check system preference and localStorage
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Initialize Theme
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        rootElement.setAttribute('data-theme', 'dark');
        updateThemeToggleButton(true);
    } else {
        rootElement.removeAttribute('data-theme');
        updateThemeToggleButton(false);
    }

    // Toggle Theme Handler
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = rootElement.getAttribute('data-theme') === 'dark';
            if (isDark) {
                rootElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                updateThemeToggleButton(false);
            } else {
                rootElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                updateThemeToggleButton(true);
            }
        });
    }

    function updateThemeToggleButton(isDark) {
        if (!themeToggleBtn) return;
        // Swap icon content safely using Lucide icons
        if (isDark) {
            themeToggleBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                <span>Light Mode</span>
            `;
        } else {
            themeToggleBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                <span>Dark Mode</span>
            `;
        }
    }

    // ==========================================
    // Initialize AI Assistant
    // ==========================================
    if (typeof window.initAIAssistant === 'function') {
        window.initAIAssistant();
    }

    // Bind any placeholder AI buttons
    const aiWidgetButtons = document.querySelectorAll('.btn-ai-chat');
    aiWidgetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (typeof window.toggleAIChat === 'function') {
                window.toggleAIChat();
            }
        });
    });
    // ==========================================
    // Mobile Sidebar Drawer Logic
    // ==========================================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const dashboardSidebar = document.querySelector('.dashboard-sidebar');
    
    if (mobileMenuToggle && dashboardSidebar) {
        // Create and append overlay
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);

        function toggleSidebar() {
            dashboardSidebar.classList.toggle('sidebar-open');
            overlay.classList.toggle('active');
        }

        mobileMenuToggle.addEventListener('click', toggleSidebar);
        overlay.addEventListener('click', toggleSidebar);
    }

});
