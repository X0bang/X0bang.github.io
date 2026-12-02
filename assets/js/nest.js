/* NEST project page: the guide bird, the one-shot figure, and the film.
   Loaded only on that page. Every part degrades to a still: with reduced
   motion the bird stops flying and the props hold, and without the script at
   all the page is the page — the bird is decoration and the film's poster is
   a plain link to iGEM. */

(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mkImg(src, cls) {
    var img = document.createElement("img");
    img.src = src;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.draggable = false;
    if (cls) img.className = cls;
    return img;
  }

  /* ---- 1. The guide bird --------------------------------------------------

     A perch at the end of every heading; the bird occupies one of them and
     flies down to the next as the reader reaches it, wings going, folding
     them when it lands. The last heading has a nest. */

  var src = document.querySelector("[data-nest-bird]");
  var page = document.querySelector(".page");
  var heads = page ? Array.prototype.slice.call(page.querySelectorAll("h2")) : [];

  if (src && page && heads.length) {
    document.body.classList.add("has-nest-bird");

    var art = {
      perch: src.getAttribute("data-perch"),
      fly1: src.getAttribute("data-fly1"),
      fly2: src.getAttribute("data-fly2"),
      nest: src.getAttribute("data-nest"),
      top: src.getAttribute("data-top")
    };
    if (art.top) {
      document.documentElement.style.setProperty(
        "--nest-top-bird",
        'url("' + art.top + '")'
      );
    }
    var credit = src.getAttribute("data-credit") || "";

    var slots = heads.map(function (h, i) {
      var slot = document.createElement("span");
      slot.className = "nest-perch";
      if (i === heads.length - 1 && art.nest) {
        slot.className += " nest-perch--nest";
        slot.appendChild(mkImg(art.nest, "nest-nest-art"));
      }
      slot.appendChild(mkImg(art.perch));
      if (credit) slot.title = credit;
      h.appendChild(slot);
      return slot;
    });

    var flier = document.createElement("div");
    flier.className = "nest-flier";
    var framePerch = mkImg(art.perch, "is-on");
    var frameUp = mkImg(art.fly1);
    var frameDown = mkImg(art.fly2);
    flier.appendChild(framePerch);
    flier.appendChild(frameUp);
    flier.appendChild(frameDown);
    document.body.appendChild(flier);

    var at = -1;
    var moving = false;
    var raf = 0;
    var flapTimer = 0;

    var show = function (which) {
      framePerch.classList.toggle("is-on", which === 0);
      frameUp.classList.toggle("is-on", which === 1);
      frameDown.classList.toggle("is-on", which === 2);
    };

    var light = function (i) {
      slots.forEach(function (s, k) {
        s.classList.toggle("is-landed", k === i);
      });
    };

    /* The box of the still bird inside a perch, so the flier arrives exactly
       where the still one will appear. */
    var boxOf = function (i) {
      var img = slots[i].querySelector("img:not(.nest-nest-art)");
      var r = img.getBoundingClientRect();
      return r.width ? { x: r.left, y: r.top } : null;
    };

    var flyTo = function (from, toIndex) {
      var to = boxOf(toIndex);
      if (!to || !from) {
        light(toIndex);
        return;
      }
      window.cancelAnimationFrame(raf);
      window.clearInterval(flapTimer);
      moving = true;
      light(-1);
      flier.style.visibility = "visible";
      var up = true;
      show(1);
      flapTimer = window.setInterval(function () {
        show(up ? 1 : 2);
        up = !up;
      }, 110);

      var began = 0;
      var drop = Math.abs(to.y - from.y);
      /* A longer drop takes a little longer, but never so long that the bird
         is still in the air two sections later. */
      var dur = Math.max(620, Math.min(1150, 420 + drop * 0.55));
      var tick = function (now) {
        if (!began) began = now;
        var p = Math.min(1, (now - began) / dur);
        var eased = p * p * (3 - 2 * p);
        var dest = boxOf(toIndex) || to; // it moves if the page is still scrolling
        var arc = Math.sin(Math.PI * p) * 26;
        flier.style.transform =
          "translate3d(" +
          (from.x + (dest.x - from.x) * eased) +
          "px," +
          (from.y + (dest.y - from.y) * eased - arc) +
          "px,0)";
        if (p < 1) {
          raf = window.requestAnimationFrame(tick);
          return;
        }
        window.clearInterval(flapTimer);
        show(0);
        flier.style.visibility = "hidden";
        moving = false;
        light(toIndex);
      };
      raf = window.requestAnimationFrame(tick);
    };

    /* Whichever heading was last crossed on the way down. At the foot of the
       document the last one wins: it can sit too low ever to reach the line,
       and then the bird would never arrive at the nest. */
    var pick = function () {
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 80) {
        return heads.length - 1;
      }
      var line = window.innerHeight * 0.55;
      var found = 0;
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top <= line) found = i;
      }
      return found;
    };

    var review = function () {
      var next = pick();
      if (next === at || moving) return;
      var from = at < 0 ? null : boxOf(at);
      var was = at;
      at = next;
      if (was < 0 || !from) {
        light(at);
        return;
      }
      flyTo(from, at);
    };

    var queued = false;
    var onScroll = function () {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(function () {
        queued = false;
        review();
      });
    };

    at = pick();
    light(at);
    if (reduced) {
      flier.remove();
      window.addEventListener(
        "scroll",
        function () {
          var n = pick();
          if (n !== at) {
            at = n;
            light(at);
          }
        },
        { passive: true }
      );
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      /* The figures and the film settle only once their images decode, and
         every heading moves under the bird when they do. */
      window.addEventListener("load", onScroll);
    }
  }

  /* ---- 2. Figures that play once ------------------------------------------

     Held back until the figure is scrolled to, run for one pass, then
     replaced by the poster — which is the animation's last frame, so the
     picture settles on the state it just arrived at rather than snapping
     back to the start. */

  var oneShots = document.querySelectorAll(".nest-anim img[data-anim]");
  if (oneShots.length && !reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var img = entry.target;
          io.unobserve(img);
          var anim = img.getAttribute("data-anim");
          var poster = img.getAttribute("data-anim-poster");
          var ms = parseInt(img.getAttribute("data-anim-ms"), 10) || 4000;
          if (!anim) return;
          /* Decode before swapping, so the run starts at the first frame
             rather than part way through it. */
          var pre = new Image();
          pre.onload = function () {
            img.src = anim;
            window.setTimeout(function () {
              if (poster) img.src = poster;
            }, ms);
          };
          pre.src = anim;
        });
      },
      { rootMargin: "80px 0px", threshold: 0.25 }
    );
    Array.prototype.forEach.call(oneShots, function (img) {
      io.observe(img);
    });
  }

  /* ---- 3. The film: the player only once it is asked for ------------------ */

  Array.prototype.forEach.call(
    document.querySelectorAll(".nest-film-poster"),
    function (a) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // a new tab was wanted
        e.preventDefault();
        var frame = document.createElement("div");
        frame.className = "nest-film-frame";
        var f = document.createElement("iframe");
        f.src = a.getAttribute("data-embed");
        f.title = a.getAttribute("data-title") || "Project promotion video";
        f.allow = "autoplay; fullscreen; picture-in-picture";
        f.allowFullscreen = true;
        f.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups");
        f.referrerPolicy = "strict-origin-when-cross-origin";
        frame.appendChild(f);
        a.replaceWith(frame);
        f.focus();
      });
    }
  );

  /* ---- 4. A clip that starts itself when it is reached --------------------

     {{< video autoplay="true" >}} leaves `preload="none"` on the element and
     marks it instead, so the file is still not fetched until the reader is
     at it — and then it is fetched and played rather than waiting for a
     click. Muted, so no autoplay policy stands in the way; `controls` stay,
     so it can be replayed or scrubbed. If play() is refused the poster is
     simply still there with its button, which is where this started. */

  var autoClips = document.querySelectorAll("video[data-autoplay]");
  if (autoClips.length && !reduced && "IntersectionObserver" in window) {
    var vio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          vio.unobserve(en.target);
          var v = en.target;
          v.preload = "auto";
          v.muted = true; // belt and braces: an unmuted play() is refused
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        });
      },
      { rootMargin: "60px 0px", threshold: 0.35 }
    );
    Array.prototype.forEach.call(autoClips, function (v) {
      vio.observe(v);
    });
  }

  /* ---- 5. Numbers that count up, once, when half of them is in view ------

     As LumaManta's do, with one difference: these carry decimals — 0.51% is
     the headline number on this page — so the count is run and formatted at
     the precision the markup already states, rather than floored to an
     integer on the way up. */

  var counts = document.querySelectorAll(".nest-count");
  if (counts.length && !reduced && "IntersectionObserver" in window) {
    var run = function (el) {
      var raw = el.getAttribute("data-to") || "";
      var to = parseFloat(raw);
      if (isNaN(to)) return;
      var dot = raw.indexOf(".");
      var dp = dot === -1 ? 0 : raw.length - dot - 1;
      var t0 = null;
      var step = function (ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / 1600, 1);
        var e = p * p * (3 - 2 * p);
        el.textContent = p < 1 ? (e * to).toFixed(dp) : to.toFixed(dp);
        if (p < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          cio.unobserve(en.target);
          run(en.target);
        });
      },
      { threshold: 0.5 }
    );
    Array.prototype.forEach.call(counts, function (el) {
      var raw = el.getAttribute("data-to") || "";
      var dot = raw.indexOf(".");
      el.textContent = (0).toFixed(dot === -1 ? 0 : raw.length - dot - 1);
      cio.observe(el);
    });
  }
})();
