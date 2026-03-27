// ═══════════════════════════════════════════════════════════════════════
// A2Z Cloud — Knowledge Base Application
// Navigation, search, copy-to-clipboard
// ═══════════════════════════════════════════════════════════════════════

(function() {
    'use strict';

    const contentEl = document.getElementById('content');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const searchInput = document.getElementById('searchInput');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchResults = document.getElementById('searchResults');

    let currentPage = 'overview';

    // ─── Navigation ─────────────────────────────────────────────────
    function navigateTo(pageId) {
        if (!PAGES[pageId]) return;

        currentPage = pageId;
        const page = PAGES[pageId];

        // Build badge
        const badgeClass = `article__badge--${page.category}`;
        const categoryLabel = page.category.replace(/-/g, ' ');

        contentEl.innerHTML = `
            <article class="article">
                <span class="article__badge ${badgeClass}">${categoryLabel}</span>
                <h1>${page.title}</h1>
                <div class="article__meta">
                    <span class="article__meta-item">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.2"/><path d="M7 4v3.5l2.5 1.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
                        ${page.readTime}
                    </span>
                    <span class="article__meta-item">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="1" width="10" height="12" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M5 4h4M5 7h4M5 10h2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
                        ${page.tokens} tokens
                    </span>
                </div>
                ${page.html}
            </article>
        `;

        // Update sidebar active state
        document.querySelectorAll('.sidebar__link').forEach(link => {
            link.classList.toggle('active', link.dataset.page === pageId);
        });

        // Close mobile sidebar
        sidebar.classList.remove('open');

        // Update URL hash
        history.pushState(null, '', `#${pageId}`);

        // Scroll to top
        window.scrollTo(0, 0);

        // Close search
        closeSearch();
    }

    // Make navigateTo globally accessible (used in onclick handlers in content)
    window.navigateTo = navigateTo;

    // ─── Sidebar links ──────────────────────────────────────────────
    document.querySelectorAll('.sidebar__link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo(this.dataset.page);
        });
    });

    // ─── Mobile toggle ──────────────────────────────────────────────
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // ─── Copy code ──────────────────────────────────────────────────
    window.copyCode = function(btn) {
        const pre = btn.closest('.code-block').querySelector('pre code');
        const text = pre.textContent;
        navigator.clipboard.writeText(text).then(() => {
            btn.textContent = 'Copied!';
            btn.classList.add('copied');
            setTimeout(() => {
                btn.textContent = 'Copy';
                btn.classList.remove('copied');
            }, 2000);
        });
    };

    // ─── Search ─────────────────────────────────────────────────────
    function openSearch() {
        searchOverlay.classList.add('active');
        searchInput.focus();
    }

    function closeSearch() {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    }

    function performSearch(query) {
        if (!query || query.length < 2) {
            searchResults.innerHTML = '';
            searchOverlay.classList.remove('active');
            return;
        }

        searchOverlay.classList.add('active');
        const terms = query.toLowerCase().split(/\s+/);
        const results = [];

        for (const [id, page] of Object.entries(PAGES)) {
            const searchable = (page.title + ' ' + page.searchText + ' ' + page.category).toLowerCase();
            const score = terms.reduce((s, term) => s + (searchable.includes(term) ? 1 : 0), 0);
            if (score > 0) {
                results.push({ id, page, score });
            }
        }

        results.sort((a, b) => b.score - a.score);

        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-empty">No results found.</div>';
            return;
        }

        searchResults.innerHTML = results.map(r => {
            const categoryLabel = r.page.category.replace(/-/g, ' ');
            // Find a snippet containing the search term
            let snippet = '';
            const text = r.page.searchText;
            const idx = text.toLowerCase().indexOf(terms[0]);
            if (idx >= 0) {
                const start = Math.max(0, idx - 30);
                const end = Math.min(text.length, idx + terms[0].length + 40);
                snippet = (start > 0 ? '...' : '') + text.substring(start, end) + (end < text.length ? '...' : '');
                // Highlight term
                terms.forEach(term => {
                    const re = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
                    snippet = snippet.replace(re, '<mark>$1</mark>');
                });
            }

            return `
                <div class="search-result" data-page="${r.id}">
                    <div class="search-result__category">${categoryLabel}</div>
                    <div class="search-result__title">${r.page.title}</div>
                    ${snippet ? `<div class="search-result__snippet">${snippet}</div>` : ''}
                </div>
            `;
        }).join('');

        // Click handlers for results
        searchResults.querySelectorAll('.search-result').forEach(el => {
            el.addEventListener('click', () => {
                navigateTo(el.dataset.page);
            });
        });
    }

    searchInput.addEventListener('input', (e) => performSearch(e.target.value));
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.length >= 2) performSearch(searchInput.value);
    });

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) closeSearch();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // "/" to focus search
        if (e.key === '/' && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
        }
        // Escape to close search
        if (e.key === 'Escape') {
            closeSearch();
            searchInput.blur();
        }
    });

    // ─── Hash routing ───────────────────────────────────────────────
    function loadFromHash() {
        const hash = window.location.hash.replace('#', '');
        if (hash && PAGES[hash]) {
            navigateTo(hash);
        } else {
            navigateTo('overview');
        }
    }

    window.addEventListener('hashchange', loadFromHash);

    // ─── Init ───────────────────────────────────────────────────────
    loadFromHash();

})();
