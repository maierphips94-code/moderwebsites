// ── Intersection Observer – Fade-in beim Scrollen ─────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-in-up").forEach((el) => {
  observer.observe(el);
});


// ── Count-Up Animation für Kennzahlen ──────────────────
(function () {
  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function runCountUp(el) {
    var target   = parseInt(el.dataset.countUp, 10);
    var suffix   = el.dataset.suffix || '';
    var duration = target >= 100 ? 1400 : 900;
    var start    = null;

    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased    = easeOutExpo(progress);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        runCountUp(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('[data-count-up]').forEach(function (el) {
    countObserver.observe(el);
  });
}());


// ── Prozess – Karussell (sk-studio Feature-Carousel style) ────
(function () {
  var STEPS = [
    {
      num: '01', label: 'Analyse',
      sub: 'Sichtbarkeit verstehen.',
      body: 'Wir durchleuchten Ihre Sichtbarkeit — und zeigen, wo Potenzial liegen bleibt.',
      tags: ['Website-Audit', 'Keyword-Analyse', 'GEO-Check'],
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=75',
    },
    {
      num: '02', label: 'Strategie',
      sub: 'Klar und maßgeschneidert.',
      body: 'Wir entwickeln einen Plan, der zu Ihrer Branche passt — kein Template, kein Einheitsbrei.',
      tags: ['Content-Plan', 'SEO-Roadmap', 'GEO-Strategie'],
      img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=75',
    },
    {
      num: '03', label: 'Umsetzung',
      sub: 'Schnell und sauber bauen.',
      body: 'Wir bauen schnell und sauber — Sie sehen Ergebnisse, bevor das Projekt abgeschlossen ist.',
      tags: ['Design & Dev', 'On-Page-SEO', 'Schema-Markup'],
      img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=75',
    },
    {
      num: '04', label: 'Wachstum',
      sub: 'Gemeinsam skalieren.',
      body: 'Wir bleiben als Partner an Ihrer Seite — mit messbaren Ergebnissen und laufender Optimierung.',
      tags: ['Monitoring', 'Optimierung', 'Reporting'],
      img: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=75',
    },
  ];

  var ITEM_H = 65;
  var N      = STEPS.length;

  var prozessSection = document.getElementById('prozess');
  var labelTrack     = document.getElementById('prozess-label-track');
  var cardWrap       = document.getElementById('prozess-card-wrap');
  var stepNumberEl   = document.getElementById('prozess-step-number');

  if (!prozessSection || !labelTrack || !cardWrap) return;

  var step         = 0;
  var prevStep     = 0;
  var ignoreScroll = false;

  function curIdx() { return ((step % N) + N) % N; }

  function wdist(i, cur) {
    var d = i - cur;
    if (d >  N / 2) d -= N;
    if (d < -N / 2) d += N;
    return d;
  }

  function goToStep(targetStep) {
    if (targetStep === curIdx()) return;
    step = targetStep;
    render();
    if (window.innerWidth >= 768) {
      var sectionTop = prozessSection.offsetTop;
      var scrollable = prozessSection.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        ignoreScroll = true;
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, sectionTop + ((targetStep + 0.5) / N) * scrollable);
        document.documentElement.style.scrollBehavior = '';
        setTimeout(function () { ignoreScroll = false; }, 120);
      }
    }
  }

  // ── Label-Buttons aufbauen ──
  var labelEls = STEPS.map(function (s, i) {
    var btn = document.createElement('button');
    btn.className = 'prozess-label';
    btn.type = 'button';
    btn.innerHTML =
      '<span class="prozess-label-num">' + s.num + '</span>' +
      '<span>' + s.label + '</span>';
    btn.addEventListener('click', function () {
      if (i !== curIdx()) goToStep(i);
    });
    labelTrack.appendChild(btn);
    return btn;
  });

  // ── Tag-Chips HTML ──
  function buildTags(tags) {
    return '<ul style="display:flex;flex-wrap:wrap;gap:0.375rem;margin-top:1rem;">' +
      tags.map(function (t) {
        return '<li class="font-body" style="font-size:0.75rem;letter-spacing:0.05em;' +
          'color:rgba(250,250,248,0.7);background:rgba(250,250,248,0.1);padding:0.25rem 0.75rem;">' +
          t + '</li>';
      }).join('') +
      '</ul>';
  }

  // ── Karten aufbauen ──
  var cardEls = STEPS.map(function (s, i) {
    var div = document.createElement('div');
    div.className = 'prozess-card';
    div.innerHTML =
      '<div class="prozess-card-inner">' +
        (s.img
          ? '<img src="' + s.img + '" alt="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.7;" />'
          : '') +
        '<div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(10,10,10,0.97) 35%,rgba(10,10,10,0.5) 100%);"></div>' +
        '<div class="prozess-card-info">' +
          '<p class="font-body" style="font-size:0.6875rem;letter-spacing:0.2em;text-transform:uppercase;' +
            'color:rgba(250,250,248,0.5);margin-bottom:0.35rem;">' + s.num + ' · ' + s.label + '</p>' +
          '<p class="font-display font-bold" style="font-size:1.45rem;color:#FAFAF8;' +
            'line-height:1.2;margin-bottom:0.75rem;">' + s.sub + '</p>' +
          '<p class="font-body" style="font-size:1rem;color:rgba(250,250,248,0.75);line-height:1.625;">' +
            s.body + '</p>' +
          buildTags(s.tags) +
        '</div>' +
      '</div>';
    div.addEventListener('click', function () {
      if (i !== curIdx()) goToStep(i);
    });
    cardWrap.appendChild(div);
    return div;
  });

  // ── Render ──
  function render() {
    var cur  = curIdx();
    var prev = prevStep;

    // Labels scrollen
    labelEls.forEach(function (btn, i) {
      var d      = wdist(i, cur);
      var active = i === cur;
      btn.style.transform  = 'translateY(' + (d * ITEM_H) + 'px)';
      btn.style.opacity    = String(Math.max(0, 1 - Math.abs(d) * 0.28));
      btn.style.color      = active ? '#0A0A0A' : 'rgba(10,10,10,0.38)';
      btn.style.fontWeight = active ? '700'     : '400';
      btn.style.fontSize   = active ? '1rem'    : '0.8rem';
    });

    // Karten animieren
    cardEls.forEach(function (card, i) {
      var d     = wdist(i, cur);
      var active = d === 0;
      var near   = Math.abs(d) === 1;
      var tx     = active ? 0 : (d < 0 ? -110 : 110);
      var sc     = active ? 1 : (near ? 0.86 : 0.72);
      var op     = active ? 1 : (near ? 0.35 : 0);

      // Crossing-Fix: Karte wechselt Seite ohne sichtbaren Querflug
      var prevD      = wdist(i, prev);
      var isCrossing = prev !== cur &&
                       Math.abs(prevD) === 1 && Math.abs(d) === 1 &&
                       prevD !== d;

      if (isCrossing) {
        card.style.transition = 'opacity 0s, transform 0s';
        card.style.opacity    = '0';
        card.style.transform  = 'translateX(' + tx + 'px) scale(' + sc + ')';
        card.style.zIndex     = '10';
        card.style.pointerEvents = 'auto';
        void card.offsetHeight; // reflow
        card.style.transition = '';
        requestAnimationFrame(function () { card.style.opacity = String(op); });
        return;
      }

      card.style.transform     = 'translateX(' + tx + 'px) scale(' + sc + ')';
      card.style.opacity       = String(op);
      card.style.zIndex        = active ? '20' : (near ? '10' : '0');
      card.style.pointerEvents = (active || near) ? 'auto' : 'none';
      card.style.cursor        = near ? 'pointer' : 'default';

      var info = card.querySelector('.prozess-card-info');
      if (info) {
        info.style.opacity   = active ? '1' : '0';
        info.style.transform = active ? 'translateY(0)' : 'translateY(8px)';
      }
    });

    // Große Hintergrundnummer animiert wechseln
    if (stepNumberEl && prev !== cur) {
      stepNumberEl.style.opacity   = '0';
      stepNumberEl.style.transform = 'translateY(-10px) scale(0.97)';
      stepNumberEl.style.filter    = 'blur(4px)';
      setTimeout(function () {
        stepNumberEl.textContent     = STEPS[cur].num;
        stepNumberEl.style.opacity   = '';
        stepNumberEl.style.transform = '';
        stepNumberEl.style.filter    = '';
      }, 180);
    } else if (stepNumberEl) {
      stepNumberEl.textContent = STEPS[cur].num;
    }

    // Dots + Counter
    document.querySelectorAll('.prozess-dot').forEach(function (dot, i) {
      dot.style.width   = i === cur ? '24px' : '8px';
      dot.style.opacity = i === cur ? '1'    : '0.2';
    });
    var counter = document.getElementById('prozess-counter');
    if (counter) counter.textContent = '0' + (cur + 1) + ' / 0' + N;

    prevStep = cur;
  }

  // ── Scroll-getriebene Steuerung (nur Desktop) ──
  function updateScroll() {
    if (ignoreScroll || window.innerWidth < 768) return;
    var sectionTop = prozessSection.offsetTop;
    var scrollable = prozessSection.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    var progress = Math.max(0, Math.min(1, (window.scrollY - sectionTop) / scrollable));
    var newStep  = Math.min(Math.floor(progress * N), N - 1);

    if (newStep !== step) {
      var dir = newStep > step ? 1 : -1;
      step = ((step + dir) % N + N) % N;
      render();
    }
  }

  var rafPending = false;
  window.addEventListener('scroll', function () {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(function () { updateScroll(); rafPending = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', updateScroll, { passive: true });

  render();
  updateScroll();
}());


