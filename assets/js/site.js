/* Amrita Surendran: portfolio. Small, dependency-free script. */
(function () {
  "use strict";

  /* ---------- Phone menu ---------- */
  var menuButton = document.querySelector(".menu-button");
  var nav = document.getElementById("site-nav");

  if (menuButton && nav) {
    var setOpen = function (open) {
      menuButton.setAttribute("aria-expanded", String(open));
      nav.setAttribute("data-open", String(open));
    };
    setOpen(false);

    menuButton.addEventListener("click", function () {
      setOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });

    // Escape closes the menu and returns focus to the button
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        menuButton.focus();
      }
    });

    // Close after choosing a link (useful for links within the same page)
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    // Reset when the window grows past the phone layout
    window.matchMedia("(min-width: 761px)").addEventListener("change", function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* ---------- Highlight the item in view (home work list, case study contents) ---------- */
  function highlightInView(links) {
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (link) {
      var id = link.getAttribute("href").split("#")[1];
      var target = id && document.getElementById(id);
      if (target) map[id] = { link: link, target: target };
    });

    var setActive = function (id) {
      links.forEach(function (l) {
        var on = l.getAttribute("href").split("#")[1] === id;
        l.classList.toggle("is-active", on);
        if (on) l.setAttribute("aria-current", "true");
        else l.removeAttribute("aria-current");
      });
    };

    // Remember which targets are in the reading band, so jumping between sections works too
    var ids = Object.keys(map);
    var inView = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { inView[e.target.id] = e.isIntersecting; });
      var visible = ids.filter(function (id) { return inView[id]; });
      if (visible.length) setActive(visible[visible.length - 1]);
      // Back above the first section: highlight the first item again
      else if (map[ids[0]].target.getBoundingClientRect().top > window.innerHeight * 0.3) setActive(ids[0]);
    }, { rootMargin: "-30% 0px -55% 0px" });

    ids.forEach(function (id) { observer.observe(map[id].target); });
    setActive(ids[0]);
  }

  highlightInView(Array.prototype.slice.call(document.querySelectorAll(".work-index a")));
  highlightInView(Array.prototype.slice.call(document.querySelectorAll(".cs-toc a")));

  /* ---------- Case study: keep the active chip visible on phones ---------- */
  var chipRow = document.querySelector(".cs-toc ol");
  if (chipRow && "MutationObserver" in window) {
    new MutationObserver(function () {
      var active = chipRow.querySelector("a.is-active");
      if (!active || chipRow.scrollWidth <= chipRow.clientWidth) return;
      var li = active.parentElement;
      var target = li.offsetLeft - (chipRow.clientWidth - li.offsetWidth) / 2;
      chipRow.scrollLeft = Math.max(0, target);
    }).observe(chipRow, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  /* ---------- Case study: reading progress ---------- */
  var progress = document.querySelector(".cs-progress");
  var article = document.querySelector(".cs-main");
  if (progress && article) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      progress.style.setProperty("--progress", done.toFixed(3));
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- Before/after toggle (desktop; phones show both screens) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".concept"), function (figure) {
    var buttons = figure.querySelectorAll(".concept-btn");
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        figure.setAttribute("data-active", btn.getAttribute("data-show"));
        Array.prototype.forEach.call(buttons, function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });
  });
})();
