/* Science club – page behaviour: translations, language switch, mobile menu, photo mosaic. */
(function () {
    var DEFAULT_LANG = 'sv';
    var LANGS = Object.keys(window.I18N || {});
    var root = document.documentElement;
    var all = function (sel) {
        return Array.prototype.slice.call(document.querySelectorAll(sel));
    };

    // Read "a.b.0.c" from the translation object.
    function lookup(obj, path) {
        return path.split('.').reduce(function (o, key) {
            return o == null ? undefined : o[key];
        }, obj);
    }

    /* ---------- Translations ---------- */
    function setLanguage(lang) {
        if (LANGS.indexOf(lang) < 0) lang = DEFAULT_LANG;
        var t = window.I18N[lang];

        all('[data-i18n]').forEach(function (el) {
            var v = lookup(t, el.getAttribute('data-i18n'));
            if (v != null) el.textContent = v;
        });
        all('[data-i18n-html]').forEach(function (el) {
            var v = lookup(t, el.getAttribute('data-i18n-html'));
            if (v != null) el.innerHTML = v;
        });
        all('[data-i18n-aria]').forEach(function (el) {
            var v = lookup(t, el.getAttribute('data-i18n-aria'));
            if (v != null) el.setAttribute('aria-label', v);
        });
        all('[data-i18n-alt]').forEach(function (el) {
            var v = lookup(t, el.getAttribute('data-i18n-alt'));
            if (v != null) el.setAttribute('alt', v);
        });

        root.lang = lang;
        document.title = t.meta.title;
        document.querySelector('meta[name="description"]').setAttribute('content', t.meta.description);

        // "Apply by email" gets a translated subject line
        var apply = document.getElementById('apply-link');
        var mail = apply.getAttribute('href').split('?')[0];
        all('.steps-box a[href^="mailto:"]').forEach(function (a) {
            a.setAttribute('href', mail + '?subject=' + encodeURIComponent(t.membership.emailSubject));
        });

        all('.lang-switch button').forEach(function (b) {
            b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
        });
        updateMenuLabel();

        try {
            localStorage.setItem('lang', lang);
        } catch (e) { /* storage blocked – ignore */
        }
    }

    all('.lang-switch button').forEach(function (b) {
        b.addEventListener('click', function () {
            setLanguage(b.getAttribute('data-lang'));
        });
    });

    /* ---------- Mobile / tablet menu ---------- */
    var hdr = document.querySelector('.hdr');
    var menuBtn = document.querySelector('.menu-btn');

    function updateMenuLabel() {
        var t = window.I18N[root.lang] || window.I18N[DEFAULT_LANG];
        menuBtn.setAttribute('aria-label', hdr.classList.contains('open') ? t.nav.close : t.nav.menu);
    }

    function setMenu(open) {
        hdr.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        updateMenuLabel();
    }

    menuBtn.addEventListener('click', function () {
        setMenu(!hdr.classList.contains('open'));
    });
    // Close the menu when a link is chosen, when clicking outside it, or with Escape
    document.addEventListener('click', function (e) {
        if (!hdr.classList.contains('open')) return;
        if (!hdr.contains(e.target) || e.target.closest('.panel a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && hdr.classList.contains('open')) {
            setMenu(false);
            menuBtn.focus();
        }
    });

    /* ---------- Photo mosaic: duplicate the cells so the scrolling loop is seamless ---------- */
    all('.mosaic .col').forEach(function (col) {
        Array.prototype.slice.call(col.children).forEach(function (cell) {
            col.appendChild(cell.cloneNode(true));
        });
    });

    /* ---------- Start ---------- */
    document.getElementById('year').textContent = new Date().getFullYear();

    // Language priority: ?lang=en in the address → last choice → Swedish
    var fromUrl = new URLSearchParams(location.search).get('lang');
    var saved = null;
    try {
        saved = localStorage.getItem('lang');
    } catch (e) { /* ignore */
    }
    setLanguage(fromUrl || saved || DEFAULT_LANG);
})();
