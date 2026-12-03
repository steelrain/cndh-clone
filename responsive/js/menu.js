(function () {
  var toggle = document.querySelector(".nav_toggle");
  var wide = window.matchMedia("(min-width: 1024px)");
  var familyBtn = document.getElementById("family_site_open");
  var familyMenu = document.getElementById("famliy_site_menu");
  var sitemapBtn = document.querySelector(".btn-sitemap");
  var allmenu = document.getElementById("allmenu");
  var allmenuClose = document.querySelector(".allmenu-close");
  var asideToggle = document.querySelector(".aside-toggle");
  var gotop = document.querySelector(".gotop");
  var header = document.querySelector(".site-header");

  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function setAllmenu(open) {
    if (!allmenu) return;
    if (open) allmenu.removeAttribute("hidden");
    else allmenu.setAttribute("hidden", "");
    document.body.classList.toggle("allmenu-open", open);
    if (sitemapBtn) sitemapBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setAllmenu(false);
      setNav(!document.body.classList.contains("nav-open"));
    });
  }

  if (sitemapBtn) {
    sitemapBtn.addEventListener("click", function () {
      setNav(false);
      setAllmenu(allmenu && allmenu.hasAttribute("hidden"));
    });
  }
  if (allmenuClose) {
    allmenuClose.addEventListener("click", function () {
      setAllmenu(false);
    });
  }
  if (allmenu) {
    allmenu.addEventListener("click", function (event) {
      if (event.target === allmenu) setAllmenu(false);
    });
  }

  if (asideToggle) {
    asideToggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("aside-open");
      document.body.classList.toggle("aside-open", open);
      asideToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (gotop) {
    gotop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
    document.body.classList.toggle("scr_on", window.scrollY > 80);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function onWidthChange() {
    if (wide.matches) {
      setNav(false);
      document.body.classList.remove("aside-open");
      if (asideToggle) asideToggle.setAttribute("aria-expanded", "false");
    }
  }
  if (wide.addEventListener) wide.addEventListener("change", onWidthChange);
  else if (wide.addListener) wide.addListener(onWidthChange);

  if (familyBtn && familyMenu) {
    familyBtn.addEventListener("click", function () {
      var open = familyMenu.hasAttribute("hidden");
      if (open) familyMenu.removeAttribute("hidden");
      else familyMenu.setAttribute("hidden", "");
      familyBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* MEDIA tabs on home */
  var tabRoot = document.querySelector("[data-media-tabs]");
  if (tabRoot) {
    var tabs = tabRoot.querySelectorAll('[role="tab"]');
    var panels = tabRoot.querySelectorAll('[role="tabpanel"]');
    function activate(id) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute("aria-controls") === id;
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
      panels.forEach(function (panel) {
        var on = panel.id === id;
        panel.classList.toggle("is-active", on);
        if (on) panel.removeAttribute("hidden");
        else panel.setAttribute("hidden", "");
      });
    }
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activate(tab.getAttribute("aria-controls"));
      });
    });
  }

  document.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a") : null;
    if (!link) return;
    var href = link.getAttribute("href");
    if (href === "#" || href === "#none" || href === "") event.preventDefault();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setAllmenu(false);
      setNav(false);
    }
  });

  window.callCategory = function () { return false; };
  window.callWrite = function () { return false; };
  window.callList = function () {
    window.location.href = "/cndh-clone/responsive/customer/noticeList.html";
    return false;
  };

  var revealNodes = document.querySelectorAll(".reveal");
  if (revealNodes.length) {
    document.documentElement.classList.add("js-reveal");
    if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
      revealNodes.forEach(function (node, index) {
        node.style.transitionDelay = (index % 4) * 80 + "ms";
        revealObserver.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) { node.classList.add("is-in"); });
    }
  }
})();
