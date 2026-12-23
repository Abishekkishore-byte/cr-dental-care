(function () {
  "use strict";
  var d = document, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WA = "919087625553";

  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }

  /* nav: scrolled state, progress bar, mobile bar */
  var nav = $("#nav"), bar = $("#scrollProgress"), mbar = $("#mobileBar");
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, h = root.scrollHeight - window.innerHeight;
      if (nav) nav.classList.toggle("scrolled", y > 8);
      if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      if (mbar) mbar.classList.toggle("show", y > 360);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* mobile menu */
  var burger = $("#hamburger"), menu = $("#mobileMenu");
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
  }
  if (burger) {
    burger.addEventListener("click", function () { setMenu(burger.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) setMenu(false); });
  }

  /* reveal on scroll */
  var rev = $$(".reveal");
  if (!("IntersectionObserver" in window) || reduce) { rev.forEach(function (el) { el.classList.add("in"); }); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    rev.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(el); });
  }

  /* active nav link by section */
  var links = $$(".nav-links a[href^='/#']");
  if (links.length && "IntersectionObserver" in window && $("#services")) {
    var map = {}; links.forEach(function (a) { map[a.getAttribute("href").slice(2)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) { links.forEach(function (l) { l.classList.remove("active"); }); map[e.target.id].classList.add("active"); }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) { var s = d.getElementById(id); if (s) so.observe(s); });
  }

  /* open-now chip (India Standard Time) */
  var chip = $("#openChip"), txt = $("#openText");
  if (chip && txt) {
    var ist = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    var day = ist.getDay(), mins = ist.getHours() * 60 + ist.getMinutes();
    var open = day >= 1 && day <= 6 && mins >= 570 && mins < 1260;
    chip.dataset.state = open ? "open" : "closed";
    if (open) txt.textContent = mins >= 1170 ? "Open now · closes 9:00 PM" : "Open now · until 9:00 PM";
    else if (day === 0) txt.textContent = "Closed today · Sunday by appointment";
    else txt.textContent = (mins < 570 ? "Opens today at 9:30 AM" : (day === 6 ? "Closed · opens Monday 9:30 AM" : "Closed · opens tomorrow 9:30 AM"));
  }

  /* clinics: tabs + lazy maps */
  var tabs = $$("[role=tab][data-branch]");
  function showBranch(id, focus) {
    tabs.forEach(function (t) {
      var on = t.dataset.branch === id;
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      var p = d.getElementById("panel-" + t.dataset.branch); if (p) p.hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { showBranch(t.dataset.branch); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (n) { e.preventDefault(); showBranch(n.dataset.branch, true); }
    });
  });
  $$("[data-goto]").forEach(function (a) { a.addEventListener("click", function () { showBranch(a.dataset.goto); }); });
  $$(".branch-map").forEach(function (m) {
    var b = $(".map-load", m); if (!b) return;
    b.addEventListener("click", function () {
      var f = d.createElement("iframe");
      f.src = m.dataset.map; f.title = m.dataset.title; f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
      m.innerHTML = ""; m.appendChild(f);
    });
  });

  /* booking form → WhatsApp */
  var form = $("#bookForm");
  if (form) {
    var dateEl = $("#bf-date");
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var now = new Date();
    dateEl.min = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name"; },
      phone: function (v) { var n = v.replace(/\D/g, ""); return n.length >= 10 && n.length <= 13 ? "" : "Enter a valid 10-digit mobile number"; },
      service: function (v) { return v ? "" : "Please choose a treatment"; },
      date: function (v) { return v && v >= dateEl.min ? "" : "Choose today or a future date"; },
      time: function (v) { return v ? "" : "Pick a time of day"; }
    };
    function check(name) {
      var el = form.elements[name], msg = rules[name](el.value || ""), f = el.closest(".field"), e = $('.err[data-for="' + name + '"]', form);
      f.classList.toggle("invalid", !!msg); el.setAttribute("aria-invalid", !!msg); if (e) e.textContent = msg;
      return !msg;
    }
    Object.keys(rules).forEach(function (n) {
      form.elements[n].addEventListener("blur", function () { check(n); });
      form.elements[n].addEventListener("input", function () { if (form.elements[n].closest(".field").classList.contains("invalid")) check(n); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(rules).forEach(function (n) { if (!check(n) && !firstBad) firstBad = form.elements[n]; });
      if (firstBad) { firstBad.focus(); toast("Please fix the highlighted fields"); return; }
      var v = function (n) { return form.elements[n].value.trim(); };
      var dt = new Date(v("date") + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
      var msg = "Hello CR Dental Care, I'd like to book an appointment.\n\n" +
        "Name: " + v("name") + "\nPhone: " + v("phone") + "\nTreatment: " + v("service") +
        "\nPreferred: " + dt + ", " + v("time") + (v("note") ? "\nNote: " + v("note") : "");
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      toast("Opening WhatsApp — press Send to confirm your request");
    });
  }

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
