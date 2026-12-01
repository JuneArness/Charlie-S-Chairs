/* ==========================================================================
   CHARLIE'S CHAIRS | events.js : the Events page and the home-page banner.
   Everything comes from the "events" list in data.js; you shouldn't need to
   edit this file. Events move to "Past events" the day after their date.
   Website by SAP Development Solutions, LLC.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.CC || {};
  var EVENTS = (C.events || []).filter(function (e) { return e && e.title && /^\d{4}-\d{2}-\d{2}$/.test(e.date || ""); });
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function safeFile(f) { return /^[a-z0-9._-]+\.(jpg|jpeg|png|webp)$/i.test(f || "") ? f : ""; }
  function small(f) { return f.replace(/\.(jpg|jpeg|png|webp)$/i, "-sm.$1"); }
  function safeUrl(u) { return /^https:\/\/[^\s"'<>]+$/.test(u || "") ? u : ""; }
  function day(e) { var p = e.date.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function upcoming(e) { return day(e) >= today; }
  function longDate(e) { return day(e).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }); }
  function badge(e) { var d = day(e); return '<span class="ev-date" aria-hidden="true"><b>' + d.toLocaleDateString("en-US", { month: "short" }) + "</b><i>" + d.getDate() + "</i></span>"; }
  var NEWTAB = '<span class="sr-only"> (opens in a new tab)</span>';
  function ticketLinks(e, cls) {
    return (e.tickets || []).filter(function (t) { return safeUrl(t.url); }).map(function (t, i) {
      return '<a class="btn ' + (i === 0 ? "btn-gold" : "btn-line") + (cls || "") + '" href="' + esc(t.url) + '" target="_blank" rel="noopener">' + (i === 0 ? "Get tickets: " : "") + esc(t.label) + NEWTAB + "</a>";
    }).join("");
  }
  function viewer(urls, i) { if (window.CCLightbox) window.CCLightbox(urls, i); else window.open(urls[i], "_blank", "noopener"); }

  /* ---------- home page banner: the next upcoming event ---------- */
  var banner = document.querySelector("[data-event-banner]");
  if (banner) {
    var next = EVENTS.filter(upcoming).sort(function (a, b) { return day(a) - day(b); })[0];
    if (next) {
      var cover = safeFile(next.photos && next.photos[0] && next.photos[0].src);
      banner.hidden = false;
      banner.innerHTML = '<div class="wrap ev-banner">' +
        (cover ? '<a class="ev-banner-pic" href="events.html" aria-label="See photos from ' + esc(next.title) + '"><img src="' + esc(small(cover)) + '" alt="" decoding="async"></a>' : "") +
        '<div><p class="eyebrow">Upcoming event</p><h2>' + esc(next.title) + "</h2>" +
        '<p class="ev-when">' + esc(longDate(next)) + (next.time ? " · " + esc(next.time) : "") + "</p>" +
        (next.role ? "<p>" + esc(next.role) + "</p>" : (next.summary ? "<p>" + esc(next.summary) + "</p>" : "")) +
        '<div class="btn-row"><a class="btn btn-gold" href="events.html">See the event &amp; photos</a></div></div></div>';
    }
  }

  /* ---------- events page ---------- */
  var box = document.querySelector("[data-events]");
  if (!box) return;
  var up = EVENTS.filter(upcoming).sort(function (a, b) { return day(a) - day(b); });
  var past = EVENTS.filter(function (e) { return !upcoming(e); }).sort(function (a, b) { return day(b) - day(a); });
  var ALL = [];   // photo lists, one per event, for the viewer

  function eventHtml(e, isPast) {
    var n = ALL.length, photos = (e.photos || []).filter(function (p) { return safeFile(p.src); });
    ALL.push(photos.map(function (p) { return p.src; }));
    var flyer = e.flyer && safeFile(e.flyer.src);
    return '<article class="ev' + (isPast ? " ev-past" : "") + '" aria-labelledby="ev-' + n + '">' +
      '<div class="ev-head">' + badge(e) + '<div><p class="eyebrow">' + (isPast ? "Past event" : "Upcoming event") + '</p><h2 id="ev-' + n + '">' + esc(e.title) + "</h2>" +
      '<p class="ev-when">' + esc(longDate(e)) + (e.time ? " · " + esc(e.time) : "") + "</p></div></div>" +
      '<div class="ev-body">' +
        "<div>" + (e.role ? '<p class="ev-role">' + esc(e.role) + "</p>" : "") + (e.summary ? '<p class="lead">' + esc(e.summary) + "</p>" : "") +
        (!isPast && (e.tickets || []).length ? '<p class="muted">Tickets are sold by the event organizer.</p><div class="btn-row">' + ticketLinks(e) + "</div>" : "") + "</div>" +
        (flyer ? '<figure class="ev-flyer"><button type="button" data-flyer="' + esc(flyer) + '" aria-label="Open the event flyer"><img src="' + esc(small(flyer)) + '" alt="' + esc(e.flyer.alt || "Event flyer") + '" loading="lazy" decoding="async"></button><figcaption>Event flyer</figcaption></figure>' : "") +
      "</div>" +
      (photos.length ? '<div class="ev-photos"><h3>' + esc(e.photosTitle || "Photos") + "</h3>" + (e.photosIntro ? '<p class="muted">' + esc(e.photosIntro) + "</p>" : "") +
        '<ul class="ev-grid">' + photos.map(function (p, i) {
          return '<li' + (i === 0 ? ' class="ev-wide"' : "") + '><button type="button" data-set="' + n + '" data-i="' + i + '" aria-label="Open photo ' + (i + 1) + " of " + photos.length + '"><img src="' + esc(i === 0 ? p.src : small(p.src)) + '" alt="' + esc(p.alt || "") + '" loading="lazy" decoding="async"></button></li>';
        }).join("") + "</ul></div>" : "") +
      "</article>";
  }

  box.innerHTML = (up.length ? up.map(function (e) { return eventHtml(e, false); }).join("")
    : '<div class="empty"><h3>No upcoming events right now</h3><p>Check back soon, or <a href="contact.html">get in touch</a> to hear about the next one.</p></div>') +
    (past.length ? '<h2 class="ev-past-h">Past events</h2>' + past.map(function (e) { return eventHtml(e, true); }).join("") : "");

  box.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-set]");
    if (b) return viewer(ALL[+b.getAttribute("data-set")], +b.getAttribute("data-i"));
    var f = ev.target.closest("[data-flyer]");
    if (f) viewer([f.getAttribute("data-flyer")], 0);
  });
})();
