/* LumaManta project page: the wiki's landing-page behaviour, rebuilt.
   Loaded only on that page. Every part degrades to a still: with reduced
   motion nothing here runs and the stylesheet lays each piece out flat. */

(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The wiki's two helpers, unchanged.
  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }
  function lerp(a, b, k) {
    return (1 - k) * a + k * b;
  }
  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }
  // How far through a tall section the window is: 0 when its top reaches the
  // top of the window, 1 when its bottom reaches the bottom.
  function progressThrough(el) {
    var r = el.getBoundingClientRect();
    var span = r.height - window.innerHeight;
    return span > 0 ? clamp01(-r.top / span) : 0;
  }

  /* ---- The dive ---------------------------------------------------------

     Scroll sets a target; a frame loop eases the manta a twelfth of the way
     to it each frame, which is what makes it swim rather than snap to the
     scrollbar. Before the first quarter it idles, bobbing a vh up and down;
     after it, it travels out along the wiki's path — eight widths to the
     right, a shallow rise, and a rotation keyed in three phases. */

  var dive = document.querySelector(".lm-dive");
  if (dive && !reduced) {
    var maps = dive.querySelectorAll(".lm-map");
    var rail = dive.querySelectorAll(".lm-dive-rail span");
    var manta = dive.querySelector(".lm-dive-manta");
    var stage = dive.querySelector(".lm-dive-stage");
    var prompt = dive.querySelector(".lm-dive-prompt");
    var layers = maps.length;
    var cur = { x: -50, y: 0, rot: 180, scale: 1, opacity: 0 };
    var tgt = { x: -50, y: 0, rot: 180, scale: 1, opacity: 0 };
    var active = 0;
    var running = false;
    var visible = false;

    setTimeout(function () {
      tgt.opacity = 1;
    }, 1600);

    var onScroll = function () {
      var p = progressThrough(dive);
      var idx = Math.min(layers - 1, Math.floor(p * layers));
      if (idx !== active) {
        maps[active].classList.remove("is-active");
        maps[idx].classList.add("is-active");
        if (rail[active]) rail[active].classList.remove("is-active");
        if (rail[idx]) rail[idx].classList.add("is-active");
        active = idx;
      }
      dive.classList.toggle("is-shrunk", idx >= 1);

      var start = 1 / layers;
      if (p >= start) {
        var e = easeInOutQuad(Math.min(1, (p - start) / (1 - start)));
        tgt.x = -50 + e * 800;
        tgt.y = Math.sin(e * Math.PI) * -10 - e * 15;
        tgt.scale = 1 + e;
        if (e < 0.33) tgt.rot = lerp(180, 270, e / 0.33);
        else if (e < 0.66) tgt.rot = lerp(270, 320, (e - 0.33) / 0.33);
        else tgt.rot = lerp(320, 270, (e - 0.66) / 0.34);
      } else {
        tgt.x = -50;
        tgt.y = 0;
        tgt.rot = 180;
        tgt.scale = 1;
      }
    };

    var frame = function () {
      if (!visible) {
        running = false;
        return;
      }
      var k = 0.08;
      cur.x = lerp(cur.x, tgt.x, k);
      cur.y = lerp(cur.y, tgt.y, k);
      cur.rot = lerp(cur.rot, tgt.rot, k);
      cur.scale = lerp(cur.scale, tgt.scale, k);
      cur.opacity = lerp(cur.opacity, tgt.opacity, k);
      // The wiki's vertical numbers are in vh of a full-screen stage; here
      // the stage is the column's height, so one unit is a hundredth of it.
      var unit = stage.clientHeight / 100;
      var y = cur.y;
      if (Math.abs(tgt.x + 50) < 0.01) y += Math.sin(Date.now() / 1000 * 1.5);
      manta.style.transform =
        "translateX(" + cur.x.toFixed(2) + "%) translateY(" + (y * unit).toFixed(1) + "px)" +
        " scale(" + cur.scale.toFixed(3) + ") rotate(" + cur.rot.toFixed(2) + "deg)";
      manta.style.opacity = cur.opacity.toFixed(3);
      // The prompt fades in with the manta and goes once the dive is under way.
      var gone = clamp01((tgt.x + 50) / 120);
      prompt.style.opacity = (cur.opacity * (1 - gone)).toFixed(3);
      requestAnimationFrame(frame);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !running) {
        running = true;
        requestAnimationFrame(frame);
      }
    }).observe(dive);
  }

  /* ---- The three aims ---------------------------------------------------- */

  var aims = document.querySelector(".lm-aims");
  if (aims && !reduced) {
    var slides = aims.querySelectorAll(".lm-aim");
    var dots = aims.querySelectorAll(".lm-aims-dot");
    var count = aims.querySelector(".lm-aims-count b");
    var shown = 0;
    var show = function (i) {
      if (i === shown) return;
      slides[shown].classList.remove("is-active");
      dots[shown].classList.remove("is-active");
      slides[i].classList.add("is-active");
      dots[i].classList.add("is-active");
      count.textContent = "0" + (i + 1);
      shown = i;
    };
    window.addEventListener(
      "scroll",
      function () {
        var p = progressThrough(aims);
        show(Math.min(slides.length - 1, Math.floor(p * slides.length)));
      },
      { passive: true }
    );
    // A dot scrolls to the middle of its third of the section.
    Array.prototype.forEach.call(dots, function (dot) {
      dot.addEventListener("click", function () {
        var i = +dot.getAttribute("data-go");
        var r = aims.getBoundingClientRect();
        var span = r.height - window.innerHeight;
        var y = window.scrollY + r.top + span * ((i + 0.5) / slides.length);
        window.scrollTo({ top: y, behavior: "smooth" });
      });
    });
  }

  /* ---- Before and after: a tap or a key does what a hover does ---------- */

  Array.prototype.forEach.call(document.querySelectorAll(".lm-flip-box"), function (b) {
    b.addEventListener("click", function () {
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
    });
  });

  /* ---- The device -------------------------------------------------------

     The first time the figure is seen, the banner swaps its still for the
     loop of the housing opening up, and each bay pulses once in turn. A
     module lifts out and plays while pointed at or focused; a tap toggles
     it. Its loop is fetched the first time it is wanted and kept, so a
     second hover starts at once. */

  var device = document.querySelector(".lm-device");
  if (device) {
    var base = device.querySelector(".lm-device-base");
    var wake = function () {
      device.classList.add("is-in");
      if (!reduced && base && base.getAttribute("data-anim")) base.src = base.getAttribute("data-anim");
    };
    if (!("IntersectionObserver" in window)) {
      wake();
    } else {
      var seen = new IntersectionObserver(
        function (entries) {
          if (entries[0].isIntersecting) {
            wake();
            seen.disconnect();
          }
        },
        { threshold: 0.35 }
      );
      seen.observe(device);
    }

    Array.prototype.forEach.call(device.querySelectorAll(".lm-module"), function (m) {
      var img = m.querySelector("img");
      var still = img.getAttribute("src");
      var anim = m.getAttribute("data-anim");
      var play = function () {
        if (reduced) return;
        img.src = anim;
        m.classList.add("is-playing");
      };
      var stop = function () {
        img.src = still;
        m.classList.remove("is-playing");
      };
      m.addEventListener("mouseenter", play);
      m.addEventListener("mouseleave", stop);
      m.addEventListener("focus", play);
      m.addEventListener("blur", stop);
      m.addEventListener("click", function (e) {
        // A mouse has already played it on enter; a tap toggles.
        if (e.pointerType === "mouse") return;
        m.classList.contains("is-playing") ? stop() : play();
      });
    });
  }

  /* ---- The promotion video: the player only once it is asked for ------- */

  Array.prototype.forEach.call(document.querySelectorAll(".lm-video-poster"), function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // a new tab was wanted
      e.preventDefault();
      var frame = document.createElement("div");
      frame.className = "lm-video-frame";
      var f = document.createElement("iframe");
      f.src = a.getAttribute("data-embed");
      f.title = "ZJU-China 2025: LumaManta — project promotion video";
      f.allow = "autoplay; fullscreen; picture-in-picture";
      f.allowFullscreen = true;
      f.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups");
      f.referrerPolicy = "strict-origin-when-cross-origin";
      frame.appendChild(f);
      a.replaceWith(frame);
      f.focus();
    });
  });

  /* ---- Numbers that count up, once, when half of them is in view -------- */

  var counts = document.querySelectorAll(".lm-count");
  if (counts.length && !reduced && "IntersectionObserver" in window) {
    var fmt = new Intl.NumberFormat("en-US");
    var run = function (el) {
      var to = parseFloat(el.getAttribute("data-to"));
      var t0 = null;
      var step = function (ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / 2000, 1);
        el.textContent = fmt.format(p < 1 ? Math.floor(easeInOutQuad(p) * to) : to);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            io.unobserve(en.target);
            run(en.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    Array.prototype.forEach.call(counts, function (el) {
      el.textContent = "0";
      io.observe(el);
    });
  }
})();
