/* Shared behaviour for every page. Content comes from data.js. */
(function () {
  var S = window.SITE, root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var initials = S.name.split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();

  var ICON = {
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    li: '<svg class="ic-li" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    yt: '<svg viewBox="0 0 24 24"><rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#ff0033"/><path d="M10 9v6l5.2-3z" fill="#fff"/></svg>',
    sun: '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };
  var html = function (id, s) { var el = $(id); if (el) el.innerHTML = s; return el; };

  /* ---------- nav ---------- */
  var page = document.body.dataset.page;
  var tabs = [["home", "Home", "index.html"], ["projects", "Projects", "projects.html"], ["updates", "Updates", "updates.html"]];
  html("nav",
    '<a class="brand" href="index.html"><span class="av">' + initials + '</span><span>' + esc(S.name) + '</span></a>' +
    '<div class="tabs">' + tabs.map(function (t) {
      var on = t[0] === page;
      return '<a class="tab' + (on ? ' active' : '') + '" href="' + t[2] + '"' + (on ? ' aria-current="page"' : '') + '>' + (on ? '<span class="ind"></span>' : '') + t[1] + '</a>';
    }).join("") + '</div>' +
    '<button class="iconbtn" data-theme-toggle aria-label="Toggle theme">' + ICON.sun + ICON.moon + '</button>');

  /* ---------- simple fills ---------- */
  document.querySelectorAll("[data-name]").forEach(function (el) { el.textContent = S.name; });
  document.querySelectorAll("[data-initials]").forEach(function (el) { el.textContent = initials; });
  document.querySelectorAll("[data-s]").forEach(function (el) {
    var v = el.dataset.s.split(".").reduce(function (o, k) { return o && o[k]; }, S);
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var u = S.links[el.dataset.link];
    if (u) el.href = u; else el.remove();
  });
  var yr = $("yr"); if (yr) yr.textContent = new Date().getFullYear();

  var chips = function (list) { return list.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join(""); };
  html("tools", chips(S.tools));

  /* ---------- home previews ---------- */
  var feat = S.projects.filter(function (p) { return p.featured; })[0] || S.projects[0];
  var fp = $("featured");
  if (fp) {
    fp.style.setProperty("--c", feat.color);
    fp.innerHTML = '<div class="feat-thumb"></div><h3>' + esc(feat.name) + '</h3><p>' + esc(feat.long) + '</p>';
  }


  /* ---------- experience (home) ---------- */
  html("timeline", '<div class="label">Experience</div>' + S.work.map(function (w) {
    var inner = '<time>' + w.start + ' — ' + w.end + '</time>' +
      '<div><b>' + esc(w.company) + '</b><div class="role">' + esc(w.role) + '</div></div>' +
      (w.url ? '<span class="go">↗</span>' : '') + '<p>' + esc(w.desc) + '</p>';
    return w.url ? '<a class="tl" href="' + w.url + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="tl">' + inner + '</div>';
  }).join("") + gradHTML());

  function gradHTML() {
    var g = S.graduation; if (!g) return "";
    var start = new Date(g.start), end = new Date(g.end), now = new Date();
    var pct = Math.max(0, Math.min(100, (now - start) / (end - start) * 100));
    var months = Math.max(0, Math.round((end - now) / (1000 * 60 * 60 * 24 * 30.44)));
    var left = months === 0 ? "College done 🎓" : (months >= 12 && months < 14 ? "1 year"
      : months >= 14 ? Math.round(months / 12) + " years" : months + " month" + (months > 1 ? "s" : "")) + " left in college";
    var when = Math.round(pct) + "%";
    return '<div class="grad"><div class="grad-top"><b>' + left + '</b><span>' + when + '</span></div>' +
      '<div class="bar"><i style="--p:' + pct.toFixed(1) + '%"></i></div></div>';
  }

  /* ---------- projects page ---------- */
  var n = 0;
  var pitem = function (p, i) {
    return '<a class="pitem" href="' + p.url + '" target="_blank" rel="noopener" style="--c:' + p.color + ';animation-delay:' + (80 + n++ * 70) + 'ms">' +
      '<span class="pnum">' + String(i + 1).padStart(2, "0") + '</span>' +
      '<div class="pbody"><h3>' + esc(p.name) + '<i class="pdot"></i></h3><p>' + esc(p.long) + '</p>' +
      '<div class="chips">' + chips(p.tags) + '</div></div>' +
      '<span class="go">↗</span></a>';
  };
  var built = S.projects.filter(function (p) { return p.type !== "oss"; });
  var oss = S.projects.filter(function (p) { return p.type === "oss"; });
  html("projectGrid",
    (built.length ? '<h2 class="psec">Built</h2>' + built.map(pitem).join("") : "") +
    (oss.length ? '<h2 class="psec">Open-source contributions</h2>' + oss.map(pitem).join("") : ""));

  /* ---------- updates page ---------- */
  var xc = $("xCard"), lc = $("liCard");

  // Real post embeds: paste a post link into data.js (x.postUrl / linkedin.postUrl)
  var embedCard = function (card, labelHTML, inner) {
    var sec = document.createElement("section");
    sec.className = card.className + " embed";
    sec.innerHTML = '<div class="label top">' + labelHTML + '</div><div class="embed-body">' + inner + '</div>';
    card.replaceWith(sec);
    return sec;
  };
  var liId = (S.linkedin.postUrl || "").match(/(activity|ugcPost|share)[-:](\d{10,})/);

  if (xc && S.x.postUrl) {
    embedCard(xc, xc.querySelector(".label .src").outerHTML,
      '<blockquote class="twitter-tweet" data-dnt="true" data-theme="' + root.dataset.theme + '"><a href="' + esc(S.x.postUrl) + '"></a></blockquote>');
    var w = document.createElement("script"); w.async = true; w.src = "https://platform.twitter.com/widgets.js";
    document.body.appendChild(w);
    xc = null;
  } else if (xc && !S.x.text) { xc.remove(); xc = null; if (lc) lc.classList.add("s2"); }
  if (xc) {
    xc.href = S.x.url;
    $("xHandle").textContent = "@" + S.x.handle;
    $("xText").textContent = S.x.text;
    $("xDate").textContent = S.x.date;
    $("xStats").innerHTML = "<span>♡ " + S.x.likes + "</span><span>↻ " + S.x.reposts + "</span><span>💬 " + S.x.replies + "</span>";
  }

  if (lc && liId) {
    embedCard(lc, lc.querySelector(".label .src").outerHTML,
      '<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:' + (liId[1] === "ugcPost" ? "ugcPost" : liId[1] === "share" ? "share" : "activity") + ':' + liId[2] + '" title="LinkedIn post" loading="lazy" allowfullscreen></iframe>');
  } else if (lc) {
    lc.href = S.linkedin.url || S.links.linkedin;
    if (S.linkedin.text) {
      $("liText").textContent = S.linkedin.text;
      $("liDate").textContent = S.linkedin.date;
      $("liStats").textContent = S.linkedin.reactions + " reactions";
    } else {
      $("liText").textContent = "I write about what I'm building, open-source work, and lessons from internships. Come say hi and connect.";
      $("liDate").textContent = "Connect on LinkedIn →";
    }
  }

  // YouTube: latest.json is refreshed automatically by a GitHub Action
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

  document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", root.dataset.theme);
    });
  });

  var t = $("time");
  if (t) {
    var tick = function () { t.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: S.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit" }); };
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
