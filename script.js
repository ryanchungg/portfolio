  (function () {
    var pageIds = ['page-home', 'page-projects', 'page-experience', 'page-about', 'page-links', 'page-sift', 'page-receipts', 'page-travel-planner', 'page-lockedin', 'page-internship-pipeline', 'page-trace'];
    var routes = {
      '#home': 'page-home',
      '#trace': 'page-trace',
      '#projects': 'page-projects',
      '#experience': 'page-experience',
      '#about': 'page-about',
      '#links': 'page-links',
      '#sift': 'page-sift',
      '#receipts': 'page-receipts',
      '#travel-planner': 'page-travel-planner',
      '#lockedin': 'page-lockedin',
      '#internship-pipeline': 'page-internship-pipeline'
    };
    var titles = {
      'page-home': 'Ryan Chung',
      'page-trace': 'Trace — Ryan Chung',
      'page-projects': 'projects — Ryan Chung',
      'page-experience': 'experience — Ryan Chung',
      'page-about': 'about — Ryan Chung',
      'page-links': 'links — Ryan Chung',
      'page-sift': 'Sift — Ryan Chung',
      'page-receipts': 'Receipts — Ryan Chung',
      'page-travel-planner': 'AI Itinerary & Travel Planner — Ryan Chung',
      'page-lockedin': 'LockedIn — Ryan Chung',
      'page-internship-pipeline': 'Internship Pipeline — Ryan Chung'
    };

    function showPage(hash) {
      var id = routes[hash] || 'page-home';
      pageIds.forEach(function (pid) {
        document.getElementById(pid).hidden = pid !== id;
      });
      document.title = titles[id];
      window.scrollTo(0, 0);
    }

    function navigate(hash) {
      showPage(hash);
      /* Keep the URL in sync for deep links, but never let URL writing
         (which some embedded frames restrict) block the navigation. */
      try {
        if (window.location.hash !== hash) {
          window.history.pushState(null, '', hash);
        }
      } catch (e) {
        try { window.location.hash = hash; } catch (e2) { /* page already shown */ }
      }
    }

    /* Click-driven navigation: the click itself switches pages, instead of
       relying on a hashchange round-trip. In-page links have no matching
       element ids, so without this handler (or if a script loads slowly)
       they are dead anchors. */
    var navLinks = document.querySelectorAll('a[href^="#"]');
    Array.prototype.forEach.call(navLinks, function (link) {
      link.addEventListener('click', function (event) {
        var hash = link.getAttribute('href');
        if (routes[hash]) {
          event.preventDefault();
          navigate(hash);
        }
      });
    });

    /* Back/forward buttons and hand-typed hashes still work. */
    window.addEventListener('hashchange', function () { showPage(window.location.hash); });
    window.addEventListener('popstate', function () { showPage(window.location.hash); });

    showPage(window.location.hash);

    /* Theme toggle — light/dark, persisted. */
    var root = document.documentElement;
    var toggle = document.getElementById('theme-toggle');

    function currentTheme() {
      return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function syncToggle(theme) {
      if (!toggle) return;
      var next = theme === 'dark' ? 'light' : 'dark';
      toggle.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      toggle.setAttribute('title', 'Switch to ' + next + ' mode');
    }

    function setTheme(theme) {
      root.setAttribute('data-theme', theme);
      try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
      syncToggle(theme);
    }

    syncToggle(currentTheme());

    if (toggle) {
      toggle.addEventListener('click', function () {
        setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
      });
    }

    /* Follow OS only when the visitor hasn't chosen manually. */
    try {
      var media = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (event) {
        if (localStorage.getItem('theme')) return;
        setTheme(event.matches ? 'dark' : 'light');
      };
      if (media.addEventListener) media.addEventListener('change', onChange);
      else if (media.addListener) media.addListener(onChange);
    } catch (e) { /* ignore */ }

  })();
