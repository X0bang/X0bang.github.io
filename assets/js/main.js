/* Site behaviour. No framework, no dependencies.
   Theme toggle, mobile nav, scroll progress, scroll reveal, the cover's
   epigraph face, the expanders, the Projects view switch, the card glow,
   and the pointer: a lit patch of the dot field and the custom cursor. */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Animations stay off until JS is running, so nothing is hidden without it.
  if (!reduced) document.body.classList.add("anim");

  /* ---- Theme -------------------------------------------------------- */

  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function stored() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function store(v) {
    try {
      if (v) localStorage.setItem("theme", v);
      else localStorage.removeItem("theme");
    } catch (e) {}
  }

  /* A stored theme is an *override*, and an override only means anything while
     it disagrees with the system. Once the two coincide, because the system
     changed, or because the toggle was clicked back, drop it and resume
     following the system. Without this, one click on a dark evening pins the
     site to that theme permanently, which is the bug this replaces. */
  function syncTheme() {
    var sys = mq.matches ? "dark" : "light";
    if (stored() === sys) store(null);
    /* Applies the override too, rather than leaving that to the inline script
       in head.html. Same result on load, but this stays correct on its own. */
    root.setAttribute("data-theme", stored() || sys);
  }

  syncTheme();

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store(next === (mq.matches ? "dark" : "light") ? null : next);
    });
  }

  if (mq.addEventListener) mq.addEventListener("change", syncTheme);
  else if (mq.addListener) mq.addListener(syncTheme);

  /* ---- Mobile navigation -------------------------------------------- */

  var navToggle = document.getElementById("nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var nav = navToggle.closest(".site-nav");
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---- Scroll progress + back to top -------------------------------- */

  var bar = document.getElementById("scroll-progress");
  var backToTop = document.querySelector(".back-to-top");
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || root.scrollTop;
    var h = root.scrollHeight - root.clientHeight;
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (backToTop) backToTop.classList.toggle("is-visible", y > 400);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  /* ---- Talk panel -----------------------------------------------------

     Private build only; on every other page the elements are absent and this
     does nothing. head.html has already put the class on the root, so the
     toggle is just the two buttons and remembering the choice. */

  var talk = document.getElementById("talk");
  var talkHide = document.querySelector(".talk-hide");
  var talkShow = document.querySelector(".talk-show");

  if (talkHide && talkShow) {
    var talkSet = function (open) {
      root.classList.toggle("talk-open", open);
      try {
        localStorage.setItem("talk", open ? "on" : "off");
      } catch (e) {}
      (open ? talkHide : talkShow).focus();
    };

    talkHide.addEventListener("click", function () {
      talkSet(false);
    });
    talkShow.addEventListener("click", function () {
      talkSet(true);
    });
  }

  /* ---- Talk panel: follow the page ------------------------------------

     The script and the page it describes are paired by id. talk.zh.md names
     each section after a page (cue-crtw-enzyme) and each beat inside it after
     the heading it answers to on that page (cue-crtw-enzyme-方法); the panel
     namespaces those to talk-*. So the pairing lives in the two documents
     that have to agree, and this code only reads it.

     A heading the script skips inherits the beat before it, and a heading
     whose beat is gone costs the pairing for that one section. Either way the
     panel stays a scrolling script rather than breaking. */

  if (talk) {
    var deck = talk.querySelector(".talk-scroll");
    var where = talk.querySelector(".talk-where");
    var talkKey = talk.getAttribute("data-talk-key") || "";
    var opening = document.getElementById("talk-cue-" + talkKey);

    var pairs = [];
    var carried = opening;
    Array.prototype.forEach.call(
      document.querySelectorAll("#content h2[id]"),
      function (head) {
        var beat = document.getElementById(
          "talk-cue-" + talkKey + "-" + head.id
        );
        if (beat) {
          // The pairing runs both ways: a beat is also the way back to the
          // part of the page it describes. It stays a heading rather than
          // becoming a link, because the panel's outline is what a screen
          // reader needs from it first.
          var jump = function () {
            head.scrollIntoView({
              behavior: reduced ? "auto" : "smooth",
              block: "start"
            });
          };
          beat.classList.add("cue");
          beat.setAttribute("tabindex", "0");
          beat.setAttribute("title", "回到页面的「" + head.textContent.trim() + "」");
          beat.addEventListener("click", jump);
          beat.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              jump();
            }
          });
          carried = beat;
        }
        pairs.push({ head: head, beat: carried });
      }
    );

    var live = null;
    var driving = false;
    var heldUntil = 0;

    // Reading ahead in the script is a reasonable thing to do mid-rehearsal,
    // so a scroll of the panel's own suspends the following for a few seconds
    // instead of being fought.
    deck.addEventListener(
      "scroll",
      function () {
        if (!driving) heldUntil = Date.now() + 5000;
      },
      { passive: true }
    );

    var bring = function (beat, animate) {
      // .talk-scroll is positioned, so offsetTop is already measured from the
      // top of the scrolled content.
      var top = Math.max(0, beat.offsetTop - 14);
      driving = true;
      if (animate && deck.scrollTo) {
        deck.scrollTo({ top: top, behavior: "smooth" });
      } else {
        deck.scrollTop = top;
      }
      window.setTimeout(
        function () {
          driving = false;
        },
        animate ? 700 : 60
      );
    };

    var follow = function () {
      var hit = null;
      pairs.forEach(function (p) {
        if (p.head.getBoundingClientRect().top <= window.innerHeight * 0.3) {
          hit = p;
        }
      });
      var beat = hit ? hit.beat : opening;
      if (!beat || beat === live) return;
      if (live) live.classList.remove("cue-on");
      live = beat;
      live.classList.add("cue-on");
      if (where) where.textContent = live.textContent.trim();
      if (Date.now() > heldUntil) bring(live, !reduced);
    };

    var following = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!following) {
          following = true;
          window.requestAnimationFrame(function () {
            following = false;
            follow();
          });
        }
      },
      { passive: true }
    );

    // On arrival the panel opens at this page's own section rather than at the
    // top of an eighteen-minute script.
    if (opening) {
      live = opening;
      opening.classList.add("cue-on");
      if (where) where.textContent = opening.textContent.trim();
      bring(opening, false);
    }
    follow();
  }

  /* ---- Scroll reveal ------------------------------------------------ */

  var revealables = document.querySelectorAll(".reveal");
  if (!reduced && revealables.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    Array.prototype.forEach.call(revealables, function (el) {
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(revealables, function (el) {
      el.classList.add("in");
    });
  }

  /* ---- Cover: swap the contact face for the epigraph ----------------- */

  var cover = document.getElementById("profile-cover");
  var avatar = document.getElementById("avatar-wrap");
  var desc = document.getElementById("my-desc");

  if (cover && avatar && desc && desc.textContent.trim() !== "") {
    var setDeep = function (on) {
      if (on) {
        // First open: attach the warm artwork. Held back until now so the
        // page does not fetch it for a state most visitors never enter.
        var twin = cover.querySelector(".cover-deep[data-src]");
        if (twin) {
          twin.style.backgroundImage = 'url("' + twin.dataset.src + '")';
          twin.removeAttribute("data-src");
        }
      }
      cover.classList.toggle("deep", on);
      avatar.setAttribute("aria-pressed", on ? "true" : "false");
    };

    // Pointer devices reveal it on hover; everything else toggles on click.
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      avatar.addEventListener("mouseenter", function () {
        setDeep(true);
      });
      cover.addEventListener("mouseleave", function () {
        setDeep(false);
      });
    }

    avatar.addEventListener("click", function () {
      setDeep(!cover.classList.contains("deep"));
    });

    avatar.addEventListener("focus", function () {
      setDeep(true);
    });
    avatar.addEventListener("blur", function () {
      setDeep(false);
    });
    avatar.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setDeep(!cover.classList.contains("deep"));
      }
    });
  }

  /* ---- Expanders ----------------------------------------------------- */

  Array.prototype.forEach.call(
    document.querySelectorAll(".list-toggle"),
    function (btn) {
      var target = document.getElementById(btn.getAttribute("aria-controls"));
      if (!target) return;
      btn.addEventListener("click", function () {
        var open = target.classList.toggle("expanded");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  );

  /* ---- Projects: Selected / By Year / By Topic ------------------------ */

  var segButtons = document.querySelectorAll(".segmented button[data-view]");
  var views = {
    selected: document.getElementById("projects-selected"),
    "by-year": document.getElementById("projects-by-year"),
    "by-topic": document.getElementById("projects-by-topic")
  };

  Array.prototype.forEach.call(segButtons, function (btn) {
    btn.addEventListener("click", function () {
      var view = btn.getAttribute("data-view");

      Array.prototype.forEach.call(segButtons, function (other) {
        var on = other === btn;
        other.classList.toggle("active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });

      Object.keys(views).forEach(function (key) {
        if (views[key]) views[key].classList.toggle("is-active", key === view);
      });

      // Cards in a newly shown view have never intersected, so reveal them.
      if (views[view]) {
        Array.prototype.forEach.call(
          views[view].querySelectorAll(".reveal"),
          function (el) {
            el.classList.add("in");
          }
        );
      }
    });
  });

  /* ---- Animated thumbnails -------------------------------------------
     They start as a still and swap to the animation once the card scrolls
     into view, and from then on they keep running. Scrolling past one no
     longer stops it.

     The observer is still what starts them, and that is deliberate: only the
     active Projects view can intersect, since the other two are display:none,
     so a handful of clips load rather than every copy of every card. Autoplay
     on the element itself would fetch all five copies of both videos at load,
     which is the 7.6MB regression this replaced. */

  function playAnimatedThumb(img) {
    var anim = img.getAttribute("data-anim");
    if (anim && img.getAttribute("src") !== anim) img.src = anim;
  }

  var animThumbs = document.querySelectorAll(
    ".pub-thumb img[data-anim], .pub-thumb video, " +
      ".page-hero img[data-anim], .page-hero video"
  );
  if (!reduced && animThumbs.length && "IntersectionObserver" in window) {
    var animIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          if (el.tagName === "VIDEO") {
            var p = el.play();
            if (p && p.catch) p.catch(function () {});
          } else {
            playAnimatedThumb(el);
          }
          // Started once, left running: stop observing so nothing pauses it.
          animIO.unobserve(el);
        });
      },
      { rootMargin: "150px 0px", threshold: 0.01 }
    );
    Array.prototype.forEach.call(animThumbs, function (el) {
      animIO.observe(el);
    });
  }

  /* ---- Project cards: glow follows the cursor, click to expand -------- */

  Array.prototype.forEach.call(
    document.querySelectorAll(".pub-card"),
    function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });

      // Hovering also starts it, for anything the observer below misses.
      var thumb = card.querySelector(".pub-thumb img[data-anim]");
      if (thumb && !reduced) {
        card.addEventListener("mouseenter", function () {
          playAnimatedThumb(thumb);
        });
      }

    }
  );

  /* ---- Mascots: the colour copy answers the pointer -------------------

     Each plate holds the drawings twice over: greyscale underneath, full
     colour on top behind a circular mask. The mask is positioned in each
     drawing's own box, so one listener on the plate lights whichever figure
     the pointer is over and leaves the rest grey. The radius lives in the
     stylesheet; only the position is passed from here.

     Mouse only: a plate with no pointer to answer shows its colour outright
     (see the hover:none rule), and so does reduced motion. */

  var plates = document.querySelectorAll(".mascot-plate");
  if (
    !reduced &&
    plates.length &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    Array.prototype.forEach.call(plates, function (plate) {
      var lit = plate.querySelectorAll(".mascot-lit");
      plate.addEventListener("mousemove", function (e) {
        Array.prototype.forEach.call(lit, function (el) {
          var r = el.getBoundingClientRect();
          el.style.setProperty("--mx", e.clientX - r.left + "px");
          el.style.setProperty("--my", e.clientY - r.top + "px");
        });
      });
      plate.addEventListener("mouseenter", function () {
        plate.classList.add("is-lit");
      });
      plate.addEventListener("mouseleave", function () {
        plate.classList.remove("is-lit");
      });
    });
  }

  /* ---- The sea: a manta that lights what it swims past ---------------

     The plate is drawn twice, grey and in colour, and the colour copy shows
     only in a pool around the manta (--sx/--sy feed its mask). The manta
     chases a target and eases toward it the way the 2025 wiki's did, with a
     fraction of the gap each frame, plus a slow vertical sway. With a mouse
     over the plate the target is the pointer; otherwise it is a slow figure
     of eight, so the scene works untouched and on a phone.

     It faces where it is going: the drawing faces left, and a turn is a
     squeeze through scaleX 0 rather than a jump to the mirror image. Runs
     only while the plate is on screen, and not at all with reduced motion,
     where CSS shows the colour copy whole and parks the manta. */

  var seas = document.querySelectorAll(".sea");
  if (!reduced && seas.length && "IntersectionObserver" in window) {
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    Array.prototype.forEach.call(seas, function (sea) {
      var stage = sea.querySelector(".sea-stage");
      var lit = sea.querySelector(".sea-lit");
      var fish = sea.querySelector(".sea-swimmer");
      if (!stage || !lit || !fish) return;

      var cur = { x: 0.18, y: 0.34 };
      var prev = { x: 0.18, y: 0.34 };
      var aim = null;
      var face = 1;
      var faceS = 1;
      var tilt = 0;
      var on = false;
      var raf = 0;
      var t0 = performance.now();

      sea.classList.add("is-live");

      if (fine) {
        stage.addEventListener("pointermove", function (e) {
          var r = stage.getBoundingClientRect();
          aim = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
        });
        stage.addEventListener("pointerleave", function () {
          aim = null;
        });
      }

      function frame(now) {
        if (!on) {
          raf = 0;
          return;
        }
        var t = (now - t0) / 1000;
        var W = stage.clientWidth;
        var H = stage.clientHeight;
        var g = aim || {
          x: 0.5 + 0.4 * Math.sin(t * 0.21),
          y: 0.36 + 0.15 * Math.sin(t * 0.42 + 1.1)
        };
        // Keep it in open water: clear of the top edge and above the waves.
        var gx = Math.min(0.94, Math.max(0.06, g.x));
        var gy = Math.min(0.64, Math.max(0.24, g.y));
        var k = aim ? 0.07 : 0.035;
        cur.x += (gx - cur.x) * k;
        cur.y += (gy - cur.y) * k;

        var vx = (cur.x - prev.x) * W;
        var vy = (cur.y - prev.y) * H;
        prev.x = cur.x;
        prev.y = cur.y;
        if (Math.abs(vx) > 0.25) face = vx > 0 ? -1 : 1;
        faceS += (face - faceS) * 0.1;
        var want = Math.atan2(vy, Math.abs(vx) + 0.8) * 57.3;
        want = Math.max(-26, Math.min(26, want));
        tilt += (want - tilt) * 0.08;

        var px = cur.x * W;
        var py = cur.y * H + Math.sin(t * 1.5) * 4;
        var fw = fish.offsetWidth;
        var fh = fish.offsetHeight;
        // scaleX near 0 would vanish the drawing mid-turn; a floor keeps a sliver.
        var sx = Math.abs(faceS) < 0.12 ? (faceS < 0 ? -0.12 : 0.12) : faceS;
        fish.style.transform =
          "translate(" + (px - fw / 2).toFixed(1) + "px," + (py - fh / 2).toFixed(1) + "px)" +
          " scaleX(" + sx.toFixed(3) + ")" +
          " rotate(" + (-tilt + Math.sin(t * 2.1) * 3).toFixed(2) + "deg)";
        lit.style.setProperty("--sx", px.toFixed(1) + "px");
        lit.style.setProperty("--sy", py.toFixed(1) + "px");
        raf = requestAnimationFrame(frame);
      }

      new IntersectionObserver(function (entries) {
        on = entries[0].isIntersecting;
        if (on && !raf) raf = requestAnimationFrame(frame);
      }).observe(sea);
    });
  }

  /* ---- Pointer: a dot field that answers it, and the cursor -----------

     Mouse only: on touch there is no pointer to follow and nothing here is
     created, so the page keeps the plain CSS lattice.

     The field takes over the body's lattice (26px, dots centred in each cell)
     on a fixed canvas, so every dot can move: near the pointer the dots swell
     and darken, a moving pointer pushes them aside and they spring back, and a
     click sends a ring out through them. Only dots that have been disturbed
     carry any state, and the frame loop stops as soon as the field is still.
     With reduced motion the dots only brighten. Nothing moves, nothing rings.

     The cursor is a dot on the pointer and a ring trailing it. Over running
     text it steps aside for the system cursor, so text can still be selected
     with an I-beam.

     `data-no-pointer-fx` on the root turns both off, as the private build
     does. Neither the canvas nor the cursor element is created, so the page
     falls back to the plain CSS lattice and the system cursor, the same as
     on touch. */

  if (
    !root.hasAttribute("data-no-pointer-fx") &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    var GAP = 26;
    var HALF = 13;
    var REACH = 190; // px around the pointer that the field feels
    var K = 110; // spring stiffness, 1/s²
    var C = 11; // damping, 1/s, a little under critical, so one soft overshoot

    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext && canvas.getContext("2d");

    var cur = null;
    var dot = null;
    var ring = null;
    if (!reduced) {
      cur = document.createElement("div");
      cur.className = "cursor";
      cur.setAttribute("aria-hidden", "true");
      cur.innerHTML =
        '<span class="cursor-ring"></span><span class="cursor-dot"></span>';
      document.body.appendChild(cur);
      ring = cur.firstChild;
      dot = cur.lastChild;
      root.classList.add("has-cursor");
    }

    if (ctx) {
      canvas.className = "dot-field";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      root.classList.add("has-field");
    }

    var HOT = "a, button, summary, label, select, [role='button'], .pub-card";
    var TEXT =
      "main p, main li, main dd, main blockquote, main figcaption, main td, main th, main pre";
    var NOT_TEXT = ".pub-card, .cover, button, [role='button'], .segmented";

    var W = 0, H = 0, ratio = 1, sy = 0;
    var px = 0, py = 0, pvx = 0, pvy = 0, lastMove = 0;
    var rx = 0, ry = 0;
    var inside = false, presence = 0, seen = false, native = false;
    var active = new Map(); // cell key -> { x, y, vx, vy }: offset and velocity
    var shocks = [];
    var base = [17, 18, 20, 0.05];
    var lit = [17, 18, 20, 0.55];
    var frame = 0, last = 0;

    var parse = function (v, fallback) {
      var m = /rgba?\(([^)]+)\)/.exec(v || "");
      if (!m) return fallback;
      var p = m[1].split(",").map(parseFloat);
      return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
    };

    var readColours = function () {
      var cs = getComputedStyle(root);
      base = parse(cs.getPropertyValue("--dot"), base);
      lit = parse(cs.getPropertyValue("--dot-lit"), lit);
    };

    var cellOf = function (i, j) {
      return j * 4096 + i;
    };

    // Adds a push to one dot, creating its state the first time it moves.
    var shove = function (i, j, fx, fy) {
      var key = cellOf(i, j);
      var s = active.get(key);
      if (!s) {
        s = { x: 0, y: 0, vx: 0, vy: 0 };
        active.set(key, s);
      }
      s.vx += fx;
      s.vy += fy;
    };

    var field = function (dt) {
      var speed = Math.hypot(pvx, pvy);
      // How hard a moving pointer shoves, saturating for a flung mouse.
      var push = reduced ? 0 : (700 + 2600 * Math.tanh(speed / 900)) * presence;
      var docY = py + sy;
      var i0, i1, j0, j1, i, j, dx, dy, d, f;

      if (push > 0) {
        i0 = Math.max(0, Math.floor((px - REACH - HALF) / GAP));
        i1 = Math.ceil((px + REACH - HALF) / GAP);
        j0 = Math.max(0, Math.floor((docY - REACH - HALF) / GAP));
        j1 = Math.ceil((docY + REACH - HALF) / GAP);
        for (j = j0; j <= j1; j++) {
          for (i = i0; i <= i1; i++) {
            dx = HALF + i * GAP - px;
            dy = HALF + j * GAP - docY;
            d = Math.hypot(dx, dy);
            if (d >= REACH || d < 0.001) continue;
            f = 1 - d / REACH;
            f = f * f * push * dt;
            shove(i, j, (dx / d) * f, (dy / d) * f);
          }
        }
      }

      // Shock rings: a band 70px wide running out at 900px/s, fading as it goes.
      for (var n = shocks.length - 1; n >= 0; n--) {
        var sh = shocks[n];
        sh.age += dt;
        var r = 900 * sh.age;
        if (r > 760) {
          shocks.splice(n, 1);
          continue;
        }
        var band = 70;
        var fade = 1 - r / 760;
        i0 = Math.max(0, Math.floor((sh.x - r - band - HALF) / GAP));
        i1 = Math.ceil((sh.x + r + band - HALF) / GAP);
        j0 = Math.max(0, Math.floor((sh.y - r - band - HALF) / GAP));
        j1 = Math.ceil((sh.y + r + band - HALF) / GAP);
        for (j = j0; j <= j1; j++) {
          for (i = i0; i <= i1; i++) {
            dx = HALF + i * GAP - sh.x;
            dy = HALF + j * GAP - sh.y;
            d = Math.hypot(dx, dy);
            var off = Math.abs(d - r);
            if (off >= band || d < 0.001) continue;
            f = (1 - off / band) * 5200 * fade * dt;
            shove(i, j, (dx / d) * f, (dy / d) * f);
          }
        }
      }

      // Every disturbed dot springs home; still ones are forgotten.
      active.forEach(function (s, k) {
        s.vx += (-K * s.x - C * s.vx) * dt;
        s.vy += (-K * s.y - C * s.vy) * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (
          Math.abs(s.x) + Math.abs(s.y) < 0.05 &&
          Math.abs(s.vx) + Math.abs(s.vy) < 0.5
        ) {
          active.delete(k);
        }
      });
    };

    var draw = function () {
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var j0 = Math.max(0, Math.floor((sy - HALF - 40) / GAP));
      var j1 = Math.ceil((sy + H - HALF + 40) / GAP);
      var i1 = Math.ceil((W - HALF + 40) / GAP);
      var docY = py + sy;
      var lens = REACH * 0.95;
      var lighting = presence > 0.001;
      var i, j, x, y;

      // Pass 1: the resting lattice, one colour, no state.
      ctx.fillStyle =
        "rgba(" + base[0] + "," + base[1] + "," + base[2] + "," + base[3] + ")";
      for (j = j0; j <= j1; j++) {
        y = HALF + j * GAP - sy;
        for (i = 0; i <= i1; i++) {
          x = HALF + i * GAP;
          if (lighting && Math.abs(x - px) < lens && Math.abs(y - py) < lens) continue;
          if (active.has(cellOf(i, j))) continue;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      // Pass 2: dots that are lit or displaced, each with its own size and ink.
      var paint = function (i, j) {
        var s = active.get(cellOf(i, j));
        var x = HALF + i * GAP;
        var y = HALF + j * GAP - sy;
        var d = Math.hypot(x - px, HALF + j * GAP - docY);
        var e = lighting && d < lens ? presence * Math.pow(1 - d / lens, 1.6) : 0;
        if (s) {
          x += s.x;
          y += s.y;
          e = Math.max(e, Math.min(1, Math.hypot(s.x, s.y) / 16));
        }
        ctx.fillStyle =
          "rgba(" + lit[0] + "," + lit[1] + "," + lit[2] + "," +
          (base[3] + (lit[3] - base[3]) * e).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(x, y, 1 + 1.7 * e, 0, 6.2832);
        ctx.fill();
      };

      var done = {};
      if (lighting) {
        var a0 = Math.max(0, Math.floor((px - lens - HALF) / GAP));
        var a1 = Math.ceil((px + lens - HALF) / GAP);
        var b0 = Math.max(0, Math.floor((docY - lens - HALF) / GAP));
        var b1 = Math.ceil((docY + lens - HALF) / GAP);
        for (j = b0; j <= b1; j++) {
          for (i = a0; i <= a1; i++) {
            x = HALF + i * GAP;
            y = HALF + j * GAP - sy;
            if (Math.abs(x - px) >= lens || Math.abs(y - py) >= lens) continue;
            done[cellOf(i, j)] = 1;
            paint(i, j);
          }
        }
      }
      active.forEach(function (_, k) {
        if (done[k]) return;
        var jj = Math.floor(k / 4096);
        if (jj < j0 || jj > j1) return;
        paint(k - jj * 4096, jj);
      });
    };

    var tick = function (now) {
      var dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;

      var target = inside ? 1 : 0;
      presence = reduced
        ? target
        : presence + (target - presence) * (1 - Math.exp(-dt / 0.25));
      if (Math.abs(presence - target) < 0.002) presence = target;

      // The pointer's own speed fades once it stops moving.
      var decay = Math.exp(-dt / 0.12);
      pvx *= decay;
      pvy *= decay;

      if (ctx) {
        field(dt);
        draw();
      }

      if (cur) {
        var kr = 1 - Math.exp(-dt / 0.08);
        rx += (px - rx) * kr;
        ry += (py - ry) * kr;
        dot.style.translate = px + "px " + py + "px";
        ring.style.translate = rx.toFixed(1) + "px " + ry.toFixed(1) + "px";
      }

      var busy =
        presence !== target ||
        active.size > 0 ||
        shocks.length > 0 ||
        Math.abs(pvx) + Math.abs(pvy) > 5 ||
        (cur && Math.abs(px - rx) + Math.abs(py - ry) > 0.2);
      if (busy) {
        frame = window.requestAnimationFrame(tick);
      } else {
        frame = 0;
        last = 0;
        rx = px;
        ry = py;
      }
    };

    var kick = function () {
      if (!frame) frame = window.requestAnimationFrame(tick);
    };

    var resize = function () {
      W = window.innerWidth;
      H = window.innerHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (ctx) {
        canvas.width = Math.round(W * ratio);
        canvas.height = Math.round(H * ratio);
      }
      kick();
    };

    var show = function (on) {
      inside = on;
      if (cur) cur.classList.toggle("is-on", on);
      kick();
    };

    document.addEventListener(
      "pointermove",
      function (e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        var now = e.timeStamp || performance.now();
        if (seen && now > lastMove) {
          var span = Math.min(1, (now - lastMove) / 1000);
          // Smoothed, so one jittery event does not fling the field.
          pvx = pvx * 0.6 + ((e.clientX - px) / span) * 0.4;
          pvy = pvy * 0.6 + ((e.clientY - py) / span) * 0.4;
        }
        lastMove = now;
        px = e.clientX;
        py = e.clientY;
        // The first move places everything at once, so nothing flies in
        // from the corner.
        if (!seen) {
          seen = true;
          rx = px;
          ry = py;
        }
        if (!inside) show(true);

        if (cur && e.target.closest) {
          var t = e.target;
          cur.classList.toggle("is-hot", !!t.closest(HOT));
          var text = !!t.closest(TEXT) && !t.closest(NOT_TEXT);
          if (text !== native) {
            native = text;
            root.classList.toggle("cursor-native", text);
          }
        }
        kick();
      },
      { passive: true }
    );

    document.addEventListener("pointerdown", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (cur) cur.classList.add("is-down");
      if (!reduced && ctx) {
        shocks.push({ x: e.clientX, y: e.clientY + sy, age: 0 });
        if (shocks.length > 4) shocks.shift();
        kick();
      }
    });
    document.addEventListener("pointerup", function () {
      if (cur) cur.classList.remove("is-down");
    });

    // Leaving the window takes the light and the cursor away.
    document.addEventListener("mouseout", function (e) {
      if (!e.relatedTarget) show(false);
    });
    window.addEventListener("blur", function () {
      show(false);
    });

    window.addEventListener(
      "scroll",
      function () {
        sy = window.pageYOffset || root.scrollTop;
        kick();
      },
      { passive: true }
    );
    window.addEventListener("resize", resize);

    // The theme toggle rewrites the tokens; read the inks again.
    if (window.MutationObserver) {
      new MutationObserver(function () {
        readColours();
        kick();
      }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    }

    sy = window.pageYOffset || root.scrollTop;
    readColours();
    resize();
  }

  /* ---- Project cards: tilt toward the pointer -------------------------

     The card leans a few degrees toward wherever the pointer is on it, and
     lifts. Mouse only, and not with reduced motion. Each card eases its own
     angles in a short loop that ends once it is level again, and while the
     loop runs the card's CSS transform transition is off (.is-tilting). Cards
     are wide and short, so they lean further about the long axis. */

  if (!reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var TILT_X = 6; // deg, top/bottom edge toward the viewer
    var TILT_Y = 2.5; // deg, left/right edge

    Array.prototype.forEach.call(document.querySelectorAll(".pub-card"), function (card) {
      var st = { rx: 0, ry: 0, lift: 0, trx: 0, try_: 0, tlift: 0 };
      var frame = 0;
      var last = 0;

      var step = function (now) {
        var dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
        last = now;
        var k = 1 - Math.exp(-dt / 0.14);
        st.rx += (st.trx - st.rx) * k;
        st.ry += (st.try_ - st.ry) * k;
        st.lift += (st.tlift - st.lift) * k;
        var settled =
          Math.abs(st.trx - st.rx) + Math.abs(st.try_ - st.ry) < 0.01 &&
          Math.abs(st.tlift - st.lift) < 0.01;
        if (settled) {
          st.rx = st.trx;
          st.ry = st.try_;
          st.lift = st.tlift;
        }
        card.style.setProperty("--rx", st.rx.toFixed(2) + "deg");
        card.style.setProperty("--ry", st.ry.toFixed(2) + "deg");
        card.style.setProperty("--lift", st.lift.toFixed(2) + "px");
        if (settled) {
          frame = 0;
          last = 0;
          // Level and at rest: hand the transform back to CSS.
          if (!st.tlift) {
            card.classList.remove("is-tilting");
            card.style.removeProperty("--rx");
            card.style.removeProperty("--ry");
            card.style.removeProperty("--lift");
          }
        } else {
          frame = window.requestAnimationFrame(step);
        }
      };

      var go = function () {
        card.classList.add("is-tilting");
        if (!frame) frame = window.requestAnimationFrame(step);
      };

      card.addEventListener("pointermove", function (e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        var r = card.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        var ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        st.try_ = nx * TILT_Y;
        st.trx = -ny * TILT_X;
        st.tlift = -2;
        go();
      });

      card.addEventListener("pointerleave", function () {
        st.trx = 0;
        st.try_ = 0;
        st.tlift = 0;
        go();
      });
    });
  }

  /* ---- Buttons: a ripple from where they were pressed ------------------

     A disc of the button's own text colour grows from the press point and
     fades. A key press (Enter or Space) ripples from the centre. Each ripple
     sits in a clipping box inside the button, so the button keeps its own
     overflow and layout. Not with reduced motion. */

  if (!reduced) {
    var RIPPLE =
      "button, .tag-btn, .link-btn, .cv-link, .back-to-top";

    var ripple = function (el, x, y) {
      if (getComputedStyle(el).position === "static") {
        el.style.position = "relative";
      }
      var box = el.querySelector(":scope > .ripple-box");
      if (!box) {
        box = document.createElement("span");
        box.className = "ripple-box";
        box.setAttribute("aria-hidden", "true");
        el.appendChild(box);
      }
      var r = el.getBoundingClientRect();
      var lx = x - r.left;
      var ly = y - r.top;
      // Big enough to reach the farthest corner from the press point.
      var size =
        2 *
        Math.hypot(Math.max(lx, r.width - lx), Math.max(ly, r.height - ly));
      var drop = document.createElement("span");
      drop.className = "ripple";
      drop.style.width = drop.style.height = size + "px";
      drop.style.left = lx - size / 2 + "px";
      drop.style.top = ly - size / 2 + "px";
      box.appendChild(drop);
      drop.addEventListener("animationend", function () {
        drop.remove();
      });
    };

    document.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      var el = e.target.closest && e.target.closest(RIPPLE);
      if (el && !el.disabled) ripple(el, e.clientX, e.clientY);
    });

    // detail 0: a click that came from the keyboard, not a pointer.
    document.addEventListener("click", function (e) {
      if (e.detail !== 0) return;
      var el = e.target.closest && e.target.closest(RIPPLE);
      if (!el) return;
      var r = el.getBoundingClientRect();
      ripple(el, r.left + r.width / 2, r.top + r.height / 2);
    });
  }

  /* ---- Where readers came from ---------------------------------------

     Only on /visitors/. stats.json is written by the server from its own
     access log. No analytics service, no cookie, no beacon, and nothing
     about a visitor reaches this page beyond a country and a count. */

  var visitors = document.getElementById("visitors");
  if (visitors && window.fetch) {
    // Two regional indicator letters make the flag; no image, no font.
    function flag(cc) {
      if (!/^[A-Z]{2}$/.test(cc)) return "";
      return String.fromCodePoint(
        0x1f1e6 + cc.charCodeAt(0) - 65,
        0x1f1e6 + cc.charCodeAt(1) - 65
      );
    }

    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined) n.textContent = text;
      return n;
    }

    // The mirror keeps no log of its own, so read the totals from the host that
    // does. Cross-origin there, which is why that response carries an
    // Access-Control-Allow-Origin header.
    var local =
      location.hostname === "boyuezhang.com" ||
      location.hostname === "www.boyuezhang.com" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1";

    fetch(local ? "/stats.json" : "https://boyuezhang.com/stats.json", {
      cache: "no-cache",
    })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (d) {
        if (!d || !d.visits) throw new Error("empty");

        var empty = visitors.querySelector(".visitors-empty");
        if (empty) empty.remove();

        // Shade against the busiest country: with one of them at a third of
        // all traffic, sharing a scale with the total leaves the rest flat.
        // The square root keeps the small ones visible without pretending
        // they are close to the top.
        var top = d.countries[0].n;
        d.countries.forEach(function (c) {
          var t = Math.sqrt(c.n / top);
          var land = document.getElementById("c" + c.cc);
          var dot = document.getElementById("d" + c.cc);
          [land, dot].forEach(function (n) {
            if (!n) return;
            n.classList.add("is-hit");
            n.style.setProperty("--t", t.toFixed(3));
            var t2 = n.querySelector("title") || el("title");
            t2.textContent = c.name + " · " + c.n;
            n.appendChild(t2);
          });
        });

        var figures = el("div", "visitors-figures");
        [
          [d.visits, d.visits === 1 ? "visit" : "visits"],
          [d.views, d.views === 1 ? "page view" : "page views"],
          [d.countries.length, d.countries.length === 1 ? "country" : "countries"],
        ].forEach(function (pair) {
          var f = el("div", "visitors-figure");
          f.appendChild(el("span", "visitors-figure-n", String(pair[0])));
          f.appendChild(el("span", "visitors-figure-label", pair[1]));
          figures.appendChild(f);
        });
        visitors.insertBefore(figures, visitors.firstChild);

        var since = new Date(d.since * 1000).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

        var list = el("ul", "visitors-chips");
        d.countries.forEach(function (c) {
          var li = el("li");
          li.appendChild(el("span", "visitors-flag", flag(c.cc)));
          li.appendChild(el("span", "visitors-name", c.name));
          li.appendChild(el("span", "visitors-n", String(c.n)));
          list.appendChild(li);
        });
        visitors.appendChild(list);
        visitors.appendChild(el("p", "visitors-since", "since " + since));
      })
      .catch(function () {
        var empty = visitors.querySelector(".visitors-empty");
        if (empty) empty.textContent = "The count is not reachable from here.";
      });
  }
})();
