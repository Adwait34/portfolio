/* ============================================================
   Adwait — Portfolio interactions
   ============================================================ */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky nav shadow on scroll ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById('navToggle');
  const mobile = document.getElementById('navMobile');
  const closeMenu = () => {
    toggle.classList.remove('open');
    mobile.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.classList.toggle('open');
    mobile.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  mobile.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  /* ---------- Terminal: typing intro + interactive shell ---------- */
  const typeTarget = document.getElementById('typeTarget');
  const introText = 'Adwait — full-stack developer';
  if (typeTarget) {
    if (prefersReduced) {
      typeTarget.textContent = introText;
      typeTarget.classList.add('done');
      initTerminal();
    } else {
      let i = 0;
      const tick = () => {
        if (i <= introText.length) {
          typeTarget.textContent = introText.slice(0, i);
          i++;
          setTimeout(tick, 55 + Math.random() * 40);
        } else {
          typeTarget.classList.add('done');
          setTimeout(initTerminal, 350);
        }
      };
      setTimeout(tick, 700);
    }
  }

  function initTerminal() {
    const terminal = document.getElementById('terminal');
    const body = document.getElementById('termBody');
    const history = document.getElementById('termHistory');
    const inputLine = document.getElementById('termInputLine');
    const input = document.getElementById('termInput');
    if (!terminal || !body || !history || !input || terminal.dataset.ready) return;
    terminal.dataset.ready = '1';

    const EMAIL = 'adwait.aag@gmail.com';
    const GH = 'https://github.com/Adwait34';
    const RESUME = 'Adwait_Gondhalekar.pdf';

    const cmdHistory = [];
    let histIdx = 0;

    const esc = (s) =>
      String(s).replace(/[&<>"']/g, (c) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
      );

    const append = (html, cls) => {
      const div = document.createElement('div');
      div.className = 'term-block' + (cls ? ' ' + cls : '');
      div.innerHTML = html;
      history.appendChild(div);
    };
    const echoCmd = (raw) => {
      const p = document.createElement('p');
      p.className = 'term-line term-cmd';
      p.innerHTML = '<span class="term-prompt">$</span> <span class="typed">' + esc(raw) + '</span>';
      history.appendChild(p);
    };
    const scrollDown = () => { body.scrollTop = body.scrollHeight; };
    const clearScreen = () => { history.innerHTML = ''; };

    const commands = {
      help() {
        append(
          'Available commands:\n\n' +
          '  <span class="t-accent">about</span>      who I am\n' +
          '  <span class="t-accent">contact</span>    how to reach me\n' +
          '  <span class="t-accent">resume</span>     open my résumé (PDF)\n' +
          '  <span class="t-accent">github</span>     open my GitHub profile\n' +
          '  <span class="t-accent">help</span>       show this list\n\n' +
          'Tip: <span class="t-key">↑ ↓</span> browse history · <span class="t-key">Tab</span> autocomplete'
        );
      },
      about() {
        append(
          "Hi, I'm <span class=\"t-head\">Adwait</span> — a full-stack developer who likes\n" +
          'building across the stack: AI web apps, blockchain proofs-of-concept,\n' +
          'games, and desktop tools. Always learning, always shipping.'
        );
      },
      whoami() {
        append('adwait — full-stack developer · AI &amp; blockchain tinkerer');
      },
      contact() {
        append(
          'Email :  <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>\n' +
          'GitHub:  <a href="' + GH + '" target="_blank" rel="noopener">' + GH + '</a>\n' +
          'Résumé:  <a href="' + RESUME + '" target="_blank" rel="noopener">' + RESUME + '</a>'
        );
      },
      resume() {
        append('Opening <a href="' + RESUME + '" target="_blank" rel="noopener">' + RESUME + '</a> …');
        window.open(RESUME, '_blank', 'noopener');
      },
      github() {
        append('Opening <a href="' + GH + '" target="_blank" rel="noopener">' + GH + '</a> …');
        window.open(GH, '_blank', 'noopener');
      },
      clear() { clearScreen(); },
    };
    const run = (raw) => {
      const trimmed = raw.trim();
      echoCmd(trimmed);
      if (trimmed) {
        cmdHistory.push(trimmed);
        const parts = trimmed.split(/\s+/);
        const name = parts[0].toLowerCase();
        const fn = commands[name];
        if (typeof fn === 'function') fn(parts.slice(1));
        else
          append(
            '<span class="t-err">command not found: ' + esc(name) + '</span>\n' +
            'Type <span class="t-accent">help</span> to see what I can do.'
          );
      }
      histIdx = cmdHistory.length;
      scrollDown();
    };

    // Reveal the prompt + greeting
    inputLine.hidden = false;
    append("Welcome. Type <span class=\"t-accent\">help</span> to explore, or just poke around.", 'term-hint');
    scrollDown();

    // Keep focus on the input when the terminal is clicked (but allow text selection)
    terminal.addEventListener('click', () => {
      if (String(window.getSelection())) return;
      input.focus();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = input.value;
        input.value = '';
        run(val);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (cmdHistory.length) {
          histIdx = Math.max(0, histIdx - 1);
          input.value = cmdHistory[histIdx] || '';
          setTimeout(() => input.setSelectionRange(input.value.length, input.value.length), 0);
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIdx < cmdHistory.length) {
          histIdx++;
          input.value = cmdHistory[histIdx] || '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const cur = input.value.trim().toLowerCase();
        if (!cur) return;
        const matches = Object.keys(commands)
          .filter((c) => c.startsWith(cur) && !['clear', 'whoami'].includes(c));
        if (matches.length === 1) {
          input.value = matches[0];
        } else if (matches.length > 1) {
          echoCmd(input.value);
          append(matches.join('   '));
          scrollDown();
        }
      } else if (e.key.toLowerCase() === 'l' && e.ctrlKey) {
        e.preventDefault();
        clearScreen();
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    '.section__title, .about, .skill-card, .project, .contact__title, .contact__lead'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealTargets.forEach((el, idx) => {
      // slight stagger for cards within a row
      el.style.transitionDelay = (idx % 3) * 70 + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Animated stat counters ---------- */
  const counters = document.querySelectorAll('.stat__num');
  const runCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (prefersReduced) { el.textContent = target; return; }
    const duration = 1100;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount(entry.target);
            co.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => co.observe(el));
  } else {
    counters.forEach((el) => (el.textContent = el.dataset.count));
  }

  /* ---------- Active nav link highlight ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__links .nav__link');
  if ('IntersectionObserver' in window && navLinks.length) {
    const so = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((l) =>
              l.classList.toggle('active', l.getAttribute('href') === '#' + id)
            );
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((s) => so.observe(s));
  }

})();
