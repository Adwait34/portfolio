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
          '  <span class="t-accent">whoami</span>     the one-line version\n' +
          '  <span class="t-accent">skills</span>     tech I work with\n' +
          '  <span class="t-accent">projects</span>   things I\'ve built\n' +
          '  <span class="t-accent">contact</span>    how to reach me\n' +
          '  <span class="t-accent">email</span>      copy my email to clipboard\n' +
          '  <span class="t-accent">resume</span>     open my résumé (PDF)\n' +
          '  <span class="t-accent">github</span>     open my GitHub profile\n' +
          '  <span class="t-accent">social</span>     all my links\n' +
          '  <span class="t-accent">neofetch</span>   system-style summary\n' +
          '  <span class="t-accent">ls</span>         list files\n' +
          '  <span class="t-accent">clear</span>      clear the screen\n' +
          '  <span class="t-accent">help</span>       show this list\n\n' +
          'Tip: <span class="t-key">↑ ↓</span> browse history · <span class="t-key">Tab</span> autocomplete · <span class="t-key">Ctrl+L</span> clear'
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
      skills() {
        append(
          '<span class="t-key">Languages </span>  Python · JavaScript · Java · Solidity · C# · Shell\n' +
          '<span class="t-key">Frameworks</span>  React · Node.js · Web3.js · Unity · Flask\n' +
          '<span class="t-key">Tools     </span>  Git · GitHub · Ganache · Metamask · Truffle\n' +
          '<span class="t-key">Interests </span>  AI/ML · Blockchain · Game Dev · Full-stack'
        );
      },
      projects() {
        append(
          '<span class="t-head">Academic Credential Verifier</span>  blockchain credential verification (Solidity/React)\n' +
          '<span class="t-head">MentalWellness</span>                AI web app for mental &amp; physical wellness (Python)\n' +
          '<span class="t-head">AssetPulse</span>                    financial asset / FD manager (Python)\n' +
          '<span class="t-head">Enemy At The Gates</span>            2D Unity game (C#)\n' +
          '<span class="t-head">Electricity Bill Management</span>   Java desktop billing app\n\n' +
          '→ browse all: <a href="' + GH + '?tab=repositories" target="_blank" rel="noopener">github.com/Adwait34</a>'
        );
      },
      contact() {
        append(
          'Email :  <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>\n' +
          'GitHub:  <a href="' + GH + '" target="_blank" rel="noopener">' + GH + '</a>\n' +
          'Résumé:  <a href="' + RESUME + '" target="_blank" rel="noopener">' + RESUME + '</a>\n\n' +
          "Type <span class=\"t-accent\">email</span> to copy my address to your clipboard."
        );
      },
      resume() {
        append('Opening <a href="' + RESUME + '" target="_blank" rel="noopener">' + RESUME + '</a> …');
        window.open(RESUME, '_blank', 'noopener');
      },
      email() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(EMAIL).then(
            () => append('✓ copied <span class="t-accent">' + EMAIL + '</span> to clipboard.'),
            () => append('Email: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>')
          );
        } else {
          append('Email: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>');
        }
      },
      github() {
        append('Opening <a href="' + GH + '" target="_blank" rel="noopener">' + GH + '</a> …');
        window.open(GH, '_blank', 'noopener');
      },
      social() {
        append(
          '<span class="t-key">GitHub</span>  <a href="' + GH + '" target="_blank" rel="noopener">' + GH + '</a>\n' +
          '<span class="t-key">Email </span>  <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>'
        );
      },
      neofetch() {
        append(
          "        <span class=\"t-accent\">_    _</span>          adwait@dev\n" +
          "   __ _| |____      __      -----------\n" +
          "  / _` | '_ \\ \\ /\\ / /      OS      Portfolio OS\n" +
          " | (_| | | | \\ V  V /       Shell   zsh\n" +
          "  \\__,_|_| |_|\\_/\\_/        Role    Full-stack Developer\n" +
          "                            Focus   Web · AI · Blockchain\n" +
          "                            Repos   8 public\n" +
          '                            Email   ' + EMAIL,
          'term-ascii'
        );
      },
      ls() {
        append('about.txt   skills.txt   projects/   contact.txt   resume.pdf   <span class="t-key">paddock.sys</span>');
      },
      cat(args) {
        const f = (args[0] || '').toLowerCase();
        if (f === 'about.txt') return commands.about();
        if (f === 'skills.txt') return commands.skills();
        if (f === 'contact.txt') return commands.contact();
        if (f === 'resume.pdf') return commands.resume();
        if (f === 'paddock.sys')
          return append(
            'SYS//PADDOCK_09: sealed. override → <span class="t-accent">access &lt;passcode&gt;</span>\n' +
            'last log — R. Muldoon: "She had them all along. Clever..."'
          );
        if (!f) return append('usage: cat &lt;file&gt;   (try: cat about.txt)');
        append('<span class="t-err">cat: ' + esc(f) + ': No such file or directory</span>');
      },
      echo(args) { append(esc(args.join(' ')) || ''); },
      date() { append(new Date().toString()); },
      sudo() { append('<span class="t-err">Permission denied.</span> Nice try 😏'); },
      access(args) {
        const code = args.join(' ').trim().toLowerCase();
        if (!code) {
          append(
            'usage: access &lt;passcode&gt;\n' +
            '<span class="t-hint">// paddock 09 is behind a live fence for a reason.</span>'
          );
          return;
        }
        if (code === 'clever girl') {
          append(
            '<span class="t-accent">ACCESS GRANTED</span>\n' +
            'Muldoon: "Clever girl..."\n' +
            'Disengaging paddock 09 electric fence ........ <span class="t-err">OFFLINE</span>\n' +
            'Perimeter gate ........ <span class="t-err">UNLOCKED</span>\n' +
            "<span class=\"t-err\">⚠ They're loose. Scroll down — Paddock 09.</span>"
          );
          window.dispatchEvent(new CustomEvent('raptor:release'));
          const pad = document.getElementById('paddock');
          if (pad) {
            setTimeout(
              () => pad.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' }),
              450
            );
          }
        } else {
          append(
            '<span class="t-err">ACCESS DENIED</span>\n' +
            "ah ah ah — you didn't say the magic word!\n" +
            "ah ah ah — you didn't say the magic word!\n" +
            "ah ah ah — you didn't say the magic word!"
          );
        }
      },
      contain() {
        append('Re-engaging fence ........ <span class="t-accent">ONLINE</span>. Paddock secure.');
        window.dispatchEvent(new CustomEvent('raptor:contain'));
      },
      clear() { clearScreen(); },
    };
    // aliases
    commands.mail = commands.email;
    commands.projects2 = commands.projects;
    commands.info = commands.about;
    commands.cv = commands.resume;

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
          .filter((c) => c.startsWith(cur) && !['mail', 'projects2', 'info'].includes(c));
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

  /* ---------- Raptor Paddock (Jurassic easter egg) ---------- */
  initPaddock();

  function initPaddock() {
    const paddock = document.getElementById('paddock');
    const yard = document.getElementById('yard');
    const field = document.getElementById('penField');
    const hexSvg = document.getElementById('hexSvg');
    if (!paddock || !yard || !field || !hexSvg) return;

    const stateWord = paddock.querySelector('.paddock__state');
    const fenceWord = paddock.querySelector('.paddock__fence-word');
    const hint = document.getElementById('paddockHint');
    const reSecure = document.getElementById('reSecure');

    const COUNT = 4;
    const SIZE = 12;
    const RAD = SIZE / 2 + 9;        // containment radius: dot radius + the ~7px tie band + clearance
    const T_COUNT = 5;               // tourists at the viewing gallery
    const rand = (a, b) => a + Math.random() * (b - a);
    const raptors = [];
    const tourists = [];
    let deckHomes = [];
    let deckMaxX = 40;               // right limit of the gallery strip (stays outside the fence)
    let tightYard = false;           // margins too narrow for gallery/helipad (small screens)
    let breached = false;
    let rafId = null;

    /* --- octagon geometry (viewBox coords → yard pixels) --- */
    const VB = [
      [52, 6], [288, 6], [334, 52], [334, 128],
      [288, 174], [52, 174], [6, 128], [6, 52],
    ];
    const GATE_EDGE = 0;             // top edge (vertex 0 → vertex 1) — the sliding gate
    let verts = [];
    let edges = [];
    let hexC = { x: 0, y: 0 };
    let gateMid = { x: 0, y: 0 };

    function rebuildHex() {
      const yr = yard.getBoundingClientRect();
      const sr = hexSvg.getBoundingClientRect();
      if (!sr.width || !yr.width) return;
      const ox = sr.left - yr.left;
      const oy = sr.top - yr.top;
      const sx = sr.width / 340;
      const sy = sr.height / 180;
      verts = VB.map(([x, y]) => ({ x: ox + x * sx, y: oy + y * sy }));
      hexC = {
        x: verts.reduce((s, v) => s + v.x, 0) / verts.length,
        y: verts.reduce((s, v) => s + v.y, 0) / verts.length,
      };
      gateMid = {
        x: (verts[GATE_EDGE].x + verts[(GATE_EDGE + 1) % verts.length].x) / 2,
        y: (verts[GATE_EDGE].y + verts[(GATE_EDGE + 1) % verts.length].y) / 2,
      };
      // gallery strip: the left margin between yard edge and fence
      deckMaxX = Math.max(24, ox - 12);
      deckHomes = [];
      for (let i = 0; i < T_COUNT; i++) {
        deckHomes.push({
          x: 14 + (i % 2) * 9,
          y: yr.height / 2 + (i - (T_COUNT - 1) / 2) * 15,
        });
      }
      tightYard = ox < 48;
      yard.classList.toggle('yard--tight', tightYard);
      edges = verts.map((A, i) => {
        const B = verts[(i + 1) % verts.length];
        let nx = -(B.y - A.y);
        let ny = B.x - A.x;
        const L = Math.hypot(nx, ny) || 1;
        nx /= L; ny /= L;
        // orient inward (toward centroid)
        if ((hexC.x - A.x) * nx + (hexC.y - A.y) * ny < 0) { nx = -nx; ny = -ny; }
        return { A, nx, ny, gate: i === GATE_EDGE };
      });
    }

    const insideHex = (p) =>
      edges.length > 0 && edges.every((e) => (p.x - e.A.x) * e.nx + (p.y - e.A.y) * e.ny >= 0);

    // Reflect + push a raptor back inside the hex (optionally ignoring the open gate)
    function containHex(r, includeGate) {
      for (const e of edges) {
        if (!includeGate && e.gate) continue;
        const d = (r.x - e.A.x) * e.nx + (r.y - e.A.y) * e.ny;
        if (d < RAD) {
          const vn = r.vx * e.nx + r.vy * e.ny;
          if (vn < 0) { r.vx -= 2 * vn * e.nx; r.vy -= 2 * vn * e.ny; }
          const push = Math.min(RAD - d, 8); // clamp so re-entry is gradual, not a teleport
          r.x += e.nx * push; r.y += e.ny * push;
        }
      }
    }

    // Keep an escaped raptor OUTSIDE the hex (treat it as a solid obstacle; gate stays open)
    function keepOutsideHex(r) {
      if (!insideHex(r)) return;
      let min = Infinity, me = null;
      for (const e of edges) {
        if (e.gate) continue;
        const d = (r.x - e.A.x) * e.nx + (r.y - e.A.y) * e.ny;
        if (d < min) { min = d; me = e; }
      }
      if (me) {
        const push = Math.min(min + RAD, 10); // clamp: a resize can strand a dot deep inside — walk it out, don't teleport
        r.x -= me.nx * push; r.y -= me.ny * push;
        const vn = r.vx * me.nx + r.vy * me.ny;
        if (vn > 0) { r.vx -= 2 * vn * me.nx; r.vy -= 2 * vn * me.ny; }
      }
    }

    function containYard(r, Wy, Hy) {
      if (r.x < RAD) { r.x = RAD; if (r.vx < 0) r.vx *= -1; }
      if (r.x > Wy - RAD) { r.x = Wy - RAD; if (r.vx > 0) r.vx *= -1; }
      if (r.y < RAD) { r.y = RAD; if (r.vy < 0) r.vy *= -1; }
      if (r.y > Hy - RAD) { r.y = Hy - RAD; if (r.vy > 0) r.vy *= -1; }
    }

    const draw = (r) => {
      const facing = r.vx < 0 ? -1 : 1;
      r.el.style.transform =
        'translate(' + r.x.toFixed(1) + 'px,' + r.y.toFixed(1) + 'px) scaleX(' + facing + ')';
    };

    const step = () => {
      const Wy = yard.clientWidth, Hy = yard.clientHeight;
      for (const r of raptors) {
        const jit = breached ? 0.14 : 0.03;
        r.vx += rand(-jit, jit);
        r.vy += rand(-jit, jit);
        const sp = Math.hypot(r.vx, r.vy) || 1;
        const max = breached ? 2.6 : (r.escaped ? 1.4 : 0.55);
        if (sp > max) { r.vx = (r.vx / sp) * max; r.vy = (r.vy / sp) * max; }

        r.x += r.vx; r.y += r.vy;

        if (!breached) {
          if (r.escaped) {
            // re-secured while outside: home in on the gate and re-enter through it,
            // never through solid fence panels
            if (insideHex(r)) {
              r.escaped = false;
            } else {
              const dx = gateMid.x - r.x, dy = gateMid.y - r.y;
              const L = Math.hypot(dx, dy) || 1;
              r.vx = (dx / L) * 1.4; r.vy = (dy / L) * 1.4;
            }
          }
          if (!r.escaped) containHex(r, true); // fully contained inside the hex
        } else if (!r.escaped && insideHex(r)) {
          containHex(r, false);                // still inside — bounce, but the gate is a gap
        } else {
          r.escaped = true;                    // out in the yard now
          keepOutsideHex(r);
        }
        containYard(r, Wy, Hy);
        draw(r);
      }

      for (let i = 0; i < tourists.length; i++) {
        const t = tourists[i];
        if (breached) {
          if (t.gone) continue;
          // panic: dodge nearby raptors while bolting down the left path to the exit
          let ax = 0, ay = 0;
          for (const r of raptors) {
            const dx = t.x - r.x, dy = t.y - r.y, d = Math.hypot(dx, dy);
            if (d < 55 && d > 0.001) { ax += (dx / d) * 0.5; ay += (dy / d) * 0.5; }
          }
          const ex = 12 - t.x, ey = Hy + 24 - t.y, L = Math.hypot(ex, ey) || 1;
          t.vx = (ex / L) * 1.5 + ax + rand(-0.2, 0.2);
          t.vy = (ey / L) * 1.5 + ay + rand(-0.2, 0.2);
          t.x += t.vx; t.y += t.vy;
          if (t.y > Hy - 6) { t.gone = true; t.el.style.opacity = '0'; }
        } else {
          const h = deckHomes[i] || { x: 14, y: Hy / 2 };
          if (t.gone) { t.gone = false; t.x = 12; t.y = Hy + 16; t.el.style.opacity = '1'; }
          t.vx += (h.x - t.x) * 0.004 + rand(-0.02, 0.02);
          t.vy += (h.y - t.y) * 0.004 + rand(-0.02, 0.02);
          const sp = Math.hypot(t.vx, t.vy) || 1;
          if (sp > 0.4) { t.vx = (t.vx / sp) * 0.4; t.vy = (t.vy / sp) * 0.4; }
          t.x += t.vx; t.y += t.vy;
          t.x = Math.max(8, Math.min(deckMaxX, t.x));
          t.y = Math.max(14, Math.min(Hy + 20, t.y));
          if (Math.random() < 0.0025) snap(t);
        }
        t.el.style.transform = 'translate(' + t.x.toFixed(1) + 'px,' + t.y.toFixed(1) + 'px)';
      }

      heliStep(Wy, Hy);
      rafId = requestAnimationFrame(step);
    };

    // a tourist takes a photo: brief white camera flash
    const snap = (t) => {
      if (t.el.classList.contains('snap')) return;
      t.el.classList.add('snap');
      setTimeout(() => t.el.classList.remove('snap'), 260);
    };

    /* ---------- InGen patrol helicopter ---------- */
    const heliEl = document.getElementById('heli');
    const heliShadowEl = document.getElementById('heliShadow');
    let hState = 'parked';           // parked | spin | takeoff | patrol | descend
    let hTimer = 0;
    let hAngle = 0;                  // position on the patrol ellipse
    let hLaps = 0;                   // radians flown this patrol
    let hAlt = 0;                    // 0 = on the pad, 1 = cruise altitude
    let hx = 0, hy = 0, hHead = -35;
    let nextFlight = 240;            // ~4s until the first patrol

    const padPos = (Wy, Hy) => ({ x: Wy - 37, y: Hy - 44 });
    const easeSm = (p) => p * p * (3 - 2 * p);

    const drawHeli = () => {
      if (!heliEl) return;
      heliEl.style.transform =
        'translate(' + hx.toFixed(1) + 'px,' + hy.toFixed(1) + 'px) rotate(' +
        hHead.toFixed(1) + 'deg) scale(' + (1 + hAlt * 0.18).toFixed(3) + ')';
      if (heliShadowEl) {
        // the shadow drifts away and fades as the craft climbs
        heliShadowEl.style.transform =
          'translate(' + (hx + 3 + hAlt * 10).toFixed(1) + 'px,' +
          (hy + 5 + hAlt * 13).toFixed(1) + 'px) scale(' + (1 + hAlt * 0.3).toFixed(3) + ')';
        heliShadowEl.style.opacity = (0.35 - hAlt * 0.13).toFixed(2);
      }
    };

    const faceTowards = (nx, ny) => {
      if (Math.hypot(nx - hx, ny - hy) > 0.4) {
        hHead = (Math.atan2(ny - hy, nx - hx) * 180) / Math.PI + 90; // nose points up at 0°
      }
    };

    const heliStep = (Wy, Hy) => {
      if (!heliEl || tightYard) return;
      const pad = padPos(Wy, Hy);
      const cx = Wy / 2, cy = Hy / 2;
      const rx = Wy * 0.36, ry = Hy * 0.30;
      const padAngle = Math.atan2((pad.y - cy) / ry, (pad.x - cx) / rx);
      const onEllipse = (a) => ({ x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) });

      if (hState === 'parked') {
        hx = pad.x; hy = pad.y; hAlt = 0;
        if (breached || --nextFlight <= 0) {
          hState = 'spin'; hTimer = 0;
          heliEl.classList.add('heli--on');
        }
      } else if (hState === 'spin') {
        if (++hTimer > 90) {
          hState = 'takeoff'; hAngle = padAngle; hAlt = 0;
          heliEl.classList.add('heli--fly');
        }
      } else if (hState === 'takeoff') {
        hAlt = Math.min(1, hAlt + 0.012);
        const t = onEllipse(hAngle), p = easeSm(hAlt);
        const nx = pad.x + (t.x - pad.x) * p, ny = pad.y + (t.y - pad.y) * p;
        faceTowards(nx, ny); hx = nx; hy = ny;
        if (hAlt >= 1) { hState = 'patrol'; hLaps = 0; }
      } else if (hState === 'patrol') {
        const sp = breached ? 0.022 : 0.011;   // scramble speed during a breach
        hAngle += sp; hLaps += sp;
        const px = hx, py = hy;
        const t = onEllipse(hAngle);
        hx = t.x; hy = t.y;
        faceTowards(hx + (hx - px), hy + (hy - py));
        const d = Math.atan2(Math.sin(hAngle - padAngle), Math.cos(hAngle - padAngle));
        // land after ~1.5 laps, but never while the paddock is breached
        if (!breached && hLaps > Math.PI * 3 && Math.abs(d) < 0.12) hState = 'descend';
      } else if (hState === 'descend') {
        hAlt = Math.max(0, hAlt - 0.01);
        const t = onEllipse(hAngle), p = easeSm(hAlt);
        const nx = pad.x + (t.x - pad.x) * p, ny = pad.y + (t.y - pad.y) * p;
        faceTowards(nx, ny); hx = nx; hy = ny;
        if (hAlt <= 0) {
          hState = 'parked';
          heliEl.classList.remove('heli--on', 'heli--fly');
          nextFlight = 700 + Math.floor(Math.random() * 700); // next patrol in ~12–23s
        }
      }
      drawHeli();
    };

    const startLoop = () => {
      if (!prefersReduced && rafId === null) rafId = requestAnimationFrame(step);
    };
    const stopLoop = () => {
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    };

    const release = () => {
      if (breached) return;
      breached = true;
      yard.classList.add('breached');
      paddock.classList.add('is-breached');
      if (stateWord) stateWord.textContent = 'BREACH';
      if (fenceWord) fenceWord.textContent = 'OFFLINE';
      if (hint) hint.textContent = '// ⚠ containment failure · assets at large · visitors evacuating';
      if (reSecure) reSecure.hidden = false;
      // aim each raptor at the open gate so they funnel out
      raptors.forEach((r) => {
        const dx = gateMid.x - r.x, dy = gateMid.y - r.y, L = Math.hypot(dx, dy) || 1;
        const s = rand(1.8, 2.6);
        r.vx = (dx / L) * s; r.vy = (dy / L) * s;
      });
      if (prefersReduced) placeStatic(true);
    };

    const contain = () => {
      if (!breached) return;
      breached = false;
      yard.classList.remove('breached');
      paddock.classList.remove('is-breached');
      if (stateWord) stateWord.textContent = 'SECURE';
      if (fenceWord) fenceWord.textContent = 'ONLINE';
      if (hint) hint.textContent = '// ' + COUNT + ' assets contained · perimeter fence live';
      if (reSecure) reSecure.hidden = true;
      // escaped raptors keep their flag: step() routes them home through the gate
      raptors.forEach((r) => {
        const t = r.escaped ? gateMid : hexC;
        const dx = t.x - r.x, dy = t.y - r.y, L = Math.hypot(dx, dy) || 1;
        r.vx = (dx / L) * 1.2; r.vy = (dy / L) * 1.2;
      });
      if (prefersReduced) placeStatic(false);
    };

    function placeStatic(spread) {
      raptors.forEach((r, i) => {
        if (spread) {
          // escaped: line them up in the yard's top strip, outside the pen near the open gate
          r.escaped = true;
          r.x = (yard.clientWidth / (COUNT + 1)) * (i + 1);
          r.y = 14;
        } else {
          r.escaped = false;
          const ang = (i / COUNT) * Math.PI * 2;
          r.x = hexC.x + Math.cos(ang) * 24;
          r.y = hexC.y + Math.sin(ang) * 16;
        }
        r.el.style.transform = 'translate(' + r.x.toFixed(1) + 'px,' + r.y.toFixed(1) + 'px)';
      });
      tourists.forEach((t, i) => {
        const h = deckHomes[i] || { x: 14, y: yard.clientHeight / 2 };
        t.x = h.x; t.y = h.y;
        t.gone = spread;
        t.el.style.opacity = spread ? '0' : '1'; // breach: gallery evacuated
        t.el.style.transform = 'translate(' + t.x.toFixed(1) + 'px,' + t.y.toFixed(1) + 'px)';
      });
    }

    /* ---------- wire up + boot ---------- */
    rebuildHex();
    for (let i = 0; i < COUNT; i++) {
      const el = document.createElement('div');
      el.className = 'raptor';
      field.appendChild(el);
      const ang = (i / COUNT) * Math.PI * 2;
      raptors.push({
        el,
        escaped: false,
        x: hexC.x + Math.cos(ang) * 22,
        y: hexC.y + Math.sin(ang) * 14,
        vx: (Math.random() < 0.5 ? -1 : 1) * rand(0.3, 0.5),
        vy: rand(-0.2, 0.2),
      });
    }
    for (let i = 0; i < T_COUNT; i++) {
      const el = document.createElement('div');
      el.className = 'tourist';
      field.appendChild(el);
      const h = deckHomes[i] || { x: 14, y: 60 };
      tourists.push({
        el,
        gone: false,
        x: h.x + rand(-4, 4),
        y: h.y + rand(-4, 4),
        vx: 0, vy: 0,
      });
    }

    // park the helicopter on the pad (also the static reduced-motion pose)
    {
      const p = padPos(yard.clientWidth, yard.clientHeight);
      hx = p.x; hy = p.y;
      drawHeli();
    }

    window.addEventListener('raptor:release', release);
    window.addEventListener('raptor:contain', contain);
    if (reSecure) reSecure.addEventListener('click', contain);

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        rebuildHex();
        if (prefersReduced) placeStatic(breached); // re-anchor static dots to the moved pen
      }, 150);
    }, { passive: true });

    if (prefersReduced) {
      placeStatic(false);
      return;
    }

    if ('IntersectionObserver' in window) {
      const po = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) { rebuildHex(); startLoop(); }
            else stopLoop();
          });
        },
        { threshold: 0.08 }
      );
      po.observe(yard);
    } else {
      startLoop();
    }
  }
})();
