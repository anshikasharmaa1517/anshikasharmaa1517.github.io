/* Shared behaviour for every page. Content comes from data.js. */
(function () {
  var S = window.SITE, root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var ICON = {
    sun: '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };
  var html = function (id, s) { var el = $(id); if (el) el.innerHTML = s; return el; };

  /* ---------- nav ---------- */
  var page = document.body.dataset.page;
  var tabs = [["home", "Home", "index.html"], ["projects", "Projects", "projects.html"], ["updates", "Updates", "updates.html"]];
  html("nav",
    '<a class="brand" href="index.html"><span class="wave">👋</span><span class="brand-full">Hey, ' + esc(S.name.split(" ")[0]) + ' this side</span><span class="brand-short">Hey!</span></a>' +
    '<div class="tabs">' + tabs.map(function (t) {
      var on = t[0] === page;
      return '<a class="tab' + (on ? ' active' : '') + '" href="' + t[2] + '"' + (on ? ' aria-current="page"' : '') + '>' + (on ? '<span class="ind"></span>' : '') + t[1] + '</a>';
    }).join("") + '</div>' +
    '<button class="iconbtn" data-theme-toggle aria-label="Toggle theme">' + ICON.sun + ICON.moon + '</button>');

  /* ---------- simple fills ---------- */
  document.querySelectorAll("[data-name]").forEach(function (el) { el.textContent = S.name; });
  document.querySelectorAll("[data-s]").forEach(function (el) {
    var v = el.dataset.s.split(".").reduce(function (o, k) { return o && o[k]; }, S);
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var u = S.links[el.dataset.link];
    if (u) el.href = u; else el.remove();
  });
  var yr = $("yr"); if (yr) yr.textContent = new Date().getFullYear();

  // organisation logos come from each site's own icon
  var logo = function (domain) {
    return domain ? '<img class="logo" src="https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=128" alt="" loading="lazy" onerror="this.remove()">' : "";
  };
  var chips = function (list) { return list.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join(""); };
  html("tools", chips(S.tools));

  /* ---------- experience (home) ---------- */
  html("timeline", '<div class="label">Experience</div>' + S.work.map(function (w) {
    var inner = '<span class="logos">' + logo(w.logo) + '</span>' +
      '<div class="tl-body"><b>' + esc(w.company) + '</b><div class="role">' + esc(w.role) + '</div>' +
      '<time>' + w.start + ' — ' + w.end + '</time><p>' + esc(w.desc) + '</p></div>' +
      (w.url ? '<span class="go">↗</span>' : '');
    return w.url ? '<a class="tl" href="' + w.url + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="tl">' + inner + '</div>';
  }).join(""));
  html("college", gradHTML());

  function gradHTML() {
    var g = S.graduation; if (!g) return "";
    var start = new Date(g.start), end = new Date(g.end), now = new Date();
    var pct = Math.max(0, Math.min(100, (now - start) / (end - start) * 100));
    var months = Math.max(0, Math.round((end - now) / (1000 * 60 * 60 * 24 * 30.44)));
    var where = g.college ? " at " + esc(g.college) : " in college";
    var left = months === 0 ? "Graduated" + (g.college ? " from " + esc(g.college) : "") + " 🎓"
      : (months >= 12 && months < 14 ? "1 year" : months >= 14 ? Math.round(months / 12) + " years"
      : months + " month" + (months > 1 ? "s" : "")) + " left" + where;
    var when = Math.round(pct) + "%";
    return '<div class="grad-top"><b>' + left + '</b><span>' + when + '</span></div>' +
      '<div class="bar"><i style="--p:' + pct.toFixed(1) + '%"></i></div>';
  }

  /* ---------- projects page ---------- */
  var n = 0;
  var pitem = function (p, i) {
    return '<a class="pitem" href="' + p.url + '" target="_blank" rel="noopener" style="animation-delay:' + (80 + n++ * 70) + 'ms">' +
      '<span class="pnum">' + String(i + 1).padStart(2, "0") + '</span>' +
      '<div class="pbody"><h3>' + logo(p.logo) + esc(p.name) + '</h3><p>' + esc(p.desc) + '</p>' +
      '<div class="chips">' + chips(p.tags) + '</div></div>' +
      '<span class="go">↗</span></a>';
  };
  var built = S.projects.filter(function (p) { return p.type !== "oss"; });
  var oss = S.projects.filter(function (p) { return p.type === "oss"; });
  html("projectGrid",
    (built.length ? '<h2 class="psec">Built</h2>' + built.map(pitem).join("") : "") +
    (oss.length ? '<h2 class="psec">Open-source contributions</h2>' + oss.map(pitem).join("") : ""));

  /* ---------- updates page ---------- */
  // latest.json is refreshed automatically by the "Update latest video" GitHub Action
  var screen = $("ytScreen");
  var renderYT = function () {
    var yt = S.youtube;
    document.querySelectorAll('[data-s^="youtube."]').forEach(function (el) {
      var v = yt[el.dataset.s.split(".")[1]]; if (v != null) el.textContent = v;
    });
    $("ytLink").href = yt.videoId ? "https://www.youtube.com/watch?v=" + yt.videoId : S.links.youtube;
    var old = screen.querySelector("img"); if (old) old.remove();
    if (yt.videoId) {
      var img = new Image(); img.alt = yt.title;
      img.src = "https://i.ytimg.com/vi/" + yt.videoId + "/maxresdefault.jpg";
      img.onerror = function () { img.onerror = null; img.src = "https://i.ytimg.com/vi/" + yt.videoId + "/hqdefault.jpg"; };
      screen.prepend(img);
    }
  };
  if (screen) {
    renderYT();
    fetch("latest.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.youtube) { Object.assign(S.youtube, d.youtube); renderYT(); } })
      .catch(function () {});
    var play = function () {
      var yt = S.youtube;
      var src = yt.videoId ? "https://www.youtube-nocookie.com/embed/" + yt.videoId + "?autoplay=1&rel=0"
        : yt.channelId ? "https://www.youtube-nocookie.com/embed/videoseries?list=UU" + yt.channelId.slice(2) + "&autoplay=1" : null;
      if (!src) { window.open(S.links.youtube, "_blank", "noopener"); return; }
      screen.innerHTML = '<iframe src="' + src + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="YouTube video"></iframe>';
      screen.onclick = null; screen.style.cursor = "default";
    };
    screen.onclick = play;
    screen.onkeydown = function (e) { if (e.key === "Enter") play(); };
  }

  /* ---------- behaviours ---------- */
  document.querySelectorAll(".card").forEach(function (c, i) { c.style.animationDelay = (60 + i * 50) + "ms"; });

  document.addEventListener("pointermove", function (e) {
    document.querySelectorAll(".card").forEach(function (c) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--x", (e.clientX - r.left) + "px");
      c.style.setProperty("--y", (e.clientY - r.top) + "px");
    });
  });

  /* theme switch: the new theme grows out of the toggle button as a circle */
  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      var apply = function () { root.dataset.theme = next; localStorage.setItem("theme", next); };
      b.classList.remove("spin"); void b.offsetWidth; b.classList.add("spin");

      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduce) { apply(); return; }

      var r = b.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty("--cx", x + "px");
      root.style.setProperty("--cy", y + "px");
      root.style.setProperty("--cr", radius + "px");
      root.classList.add("theming");
      var t = document.startViewTransition(apply);
      t.ready.catch(function () {});  // skipped (e.g. tab hidden): theme still changes, just without animation
      t.finished.catch(function () {}).then(function () { root.classList.remove("theming"); });
    });
  });

  var t = $("time");
  if (t) {
    var tick = function () { t.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: S.timezone, hour: "2-digit", minute: "2-digit" }); };
    tick(); setInterval(tick, 1000);
  }

  var contact = $("contact"), mail = $("mail");
  if (contact) {
    var idle = S.email + " — click to copy";
    mail.textContent = idle;
    var copy = function () {
      navigator.clipboard.writeText(S.email).then(function () {
        mail.textContent = "Copied to clipboard ✓";
        setTimeout(function () { mail.textContent = idle; }, 1500);
      });
    };
    contact.onclick = function (e) { if (!e.target.closest("a")) copy(); };
    contact.onkeydown = function (e) { if (e.key === "Enter") copy(); };
  }
})();
