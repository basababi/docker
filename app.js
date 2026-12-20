/* Docker Explorer — Interactive diagram engine, playback, i18n, and deep links */
(function (global) {
  'use strict';

  var DATA = global.DOCKER_EXPLORER_DATA;
  if (!DATA) {
    throw new Error('DOCKER_EXPLORER_DATA missing. Ensure lessons.js loads before app.js.');
  }

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var BASE_STEP_DURATION_MS = 4200;
  var BASE_PACKET_TRAVEL_MS = 1450;

  var state = {
    lessonIndex: 0,
    stepIndex: 0,
    detailMode: 'simple', // 'simple' | 'tech'
    lang: 'mn',
    theme: 'auto', // 'auto' | 'dark' | 'light'
    speed: 1,
    isPlaying: false,
    layoutMode: 'wide',
    compactWide: false,
    reducedMotion: false
  };

  var GLOSSARY_ORDER = [
    'port mapping',
    'containerd',
    'namespace',
    'overlay2',
    'registry',
    'dockerd',
    'bridge',
    'cgroup',
    'image',
    'layer',
    'runc'
  ];

  var GLOSSARY_RE = new RegExp('(' + GLOSSARY_ORDER.join('|') + ')', 'gi');
  var WORD_CHAR_RE = /[A-Za-z0-9_]/;
  var activeGlossaryTrigger = null;
  var lastRenderedDetailKey = '';

  var geometry = {
    width: 0,
    height: 0,
    nodes: {},
    linkPaths: {}
  };

  var anim = {
    rafId: 0,
    stepTimerId: 0,
    packetStart: 0,
    packetProgress: 1,
    packetActive: false
  };

  var els = {};

  function cacheDom() {
    els.skipLink = document.getElementById('skip-link');
    els.brandSubtitle = document.getElementById('brand-subtitle');
    els.lessonSelectLabel = document.getElementById('lesson-select-label');
    els.lessonSelect = document.getElementById('lesson-select');
    els.langToggle = document.getElementById('lang-toggle');
    els.langLabel = document.getElementById('lang-label');
    els.themeToggle = document.getElementById('theme-toggle');
    els.themeIcon = document.getElementById('theme-icon');

    els.sidebarHeading = document.getElementById('sidebar-heading');
    els.stepProgressBadge = document.getElementById('step-progress-badge');
    els.lessonNavList = document.getElementById('lesson-nav-list');

    els.commandTag = document.getElementById('command-tag');
    els.lessonTitleInline = document.getElementById('lesson-title-inline');
    els.commandCode = document.getElementById('command-code');

    els.diagramHeading = document.getElementById('diagram-heading');
    els.layoutModeBadge = document.getElementById('layout-mode-badge');
    els.legendApiText = document.getElementById('legend-api-text');
    els.legendPullText = document.getElementById('legend-pull-text');
    els.legendDataText = document.getElementById('legend-data-text');
    els.legendErrorText = document.getElementById('legend-error-text');

    els.diagramWrap = document.getElementById('diagram-wrap');
    els.diagramSvg = document.getElementById('diagram-svg');
    els.diagramLinks = document.getElementById('diagram-links');
    els.diagramNodes = document.getElementById('diagram-nodes');
    els.packetPill = document.getElementById('packet-pill');
    els.packetIcon = document.getElementById('packet-icon');
    els.packetText = document.getElementById('packet-text');

    els.btnPrev = document.getElementById('btn-prev');
    els.btnPlay = document.getElementById('btn-play');
    els.btnNext = document.getElementById('btn-next');
    els.btnReset = document.getElementById('btn-reset');
    els.labelPrev = document.getElementById('label-prev');
    els.labelPlay = document.getElementById('label-play');
    els.labelNext = document.getElementById('label-next');
    els.labelReset = document.getElementById('label-reset');
    els.iconPlay = document.getElementById('icon-play');
    els.speedButtons = Array.prototype.slice.call(document.querySelectorAll('.speed-btn'));

    els.detailsHeading = document.getElementById('details-heading');
    els.stepBadge = document.getElementById('step-badge');
    els.modeToggleGroup = document.getElementById('mode-toggle-group');
    els.modeSimple = document.getElementById('mode-simple');
    els.modeTech = document.getElementById('mode-tech');
    els.detailKindBadge = document.getElementById('detail-kind-badge');
    els.detailRoute = document.getElementById('detail-route');
    els.detailTitle = document.getElementById('detail-title');
    els.detailPrimarySlot = document.getElementById('detail-primary-slot');
    els.detailSecondaryCollapse = document.getElementById('detail-secondary-collapse');
    els.detailSecondaryLabel = document.getElementById('detail-secondary-label');
    els.detailSecondarySlot = document.getElementById('detail-secondary-slot');
    els.analogyNote = document.getElementById('analogy-note');
    els.glossaryPopover = document.getElementById('glossary-popover');
    els.glossaryPopoverTerm = document.getElementById('glossary-popover-term');
    els.glossaryPopoverClose = document.getElementById('glossary-popover-close');
    els.glossaryPopoverBody = document.getElementById('glossary-popover-body');

    els.eventsHeading = document.getElementById('events-heading');
    els.eventsCount = document.getElementById('events-count');
    els.thNo = document.getElementById('th-no');
    els.thTime = document.getElementById('th-time');
    els.thRoute = document.getElementById('th-route');
    els.thSource = document.getElementById('th-source');
    els.thDest = document.getElementById('th-dest');
    els.thComp = document.getElementById('th-comp');
    els.thInfo = document.getElementById('th-info');
    els.thSize = document.getElementById('th-size');
    els.eventsTbody = document.getElementById('events-tbody');
  }

  function t(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    return val[state.lang] || val.mn || val.en || '';
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function currentLesson() {
    return DATA.LESSONS[state.lessonIndex] || DATA.LESSONS[0];
  }

  function currentStep() {
    var lesson = currentLesson();
    return lesson.steps[state.stepIndex] || lesson.steps[0];
  }

  function safeReadStorage(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(key, value);
      }
    } catch (_) {
      // Ignore restricted storage on file://
    }
  }

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function getResolvedTheme() {
    if (state.theme === 'dark' || state.theme === 'light') {
      return state.theme;
    }
    if (global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function applyTheme() {
    var root = document.documentElement;
    if (state.theme === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', state.theme);
    }

    var resolved = getResolvedTheme();
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolved === 'light' ? '#EFF4FA' : '#080E1A');
    }

    if (resolved === 'light') {
      // Moon icon to switch to dark
      els.themeIcon.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    } else {
      // Sun icon to switch to light
      els.themeIcon.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="12" cy="12" r="4"></circle>' +
        '<line x1="12" y1="2" x2="12" y2="4"></line>' +
        '<line x1="12" y1="20" x2="12" y2="22"></line>' +
        '<line x1="4.93" y1="4.93" x2="6.34" y2="6.34"></line>' +
        '<line x1="17.66" y1="17.66" x2="19.07" y2="19.07"></line>' +
        '<line x1="2" y1="12" x2="4" y2="12"></line>' +
        '<line x1="20" y1="12" x2="22" y2="12"></line>' +
        '<line x1="4.93" y1="19.07" x2="6.34" y2="17.66"></line>' +
        '<line x1="17.66" y1="6.34" x2="19.07" y2="4.93"></line></svg>';
    }
  }

  function applyHashFromLocation() {
    var raw = (global.location.hash || '').replace(/^#/, '').trim();
    if (!raw) return;

    var qIdx = raw.indexOf('?');
    var pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
    var queryPart = qIdx >= 0 ? raw.slice(qIdx + 1) : '';

    var parts = pathPart.split('/');
    var lessonId = parts[0];
    var stepNum = parts.length > 1 ? parseInt(parts[1], 10) : 1;

    var parsedMode = 'simple';
    if (queryPart) {
      var pairs = queryPart.split('&');
      for (var p = 0; p < pairs.length; p++) {
        var eqIdx = pairs[p].indexOf('=');
        if (eqIdx === -1) continue;
        var k = pairs[p].slice(0, eqIdx).trim();
        var v = decodeURIComponent(pairs[p].slice(eqIdx + 1).trim()).toLowerCase();
        if (k === 'mode' && (v === 'tech' || v === 'simple')) {
          parsedMode = v;
        }
      }
    }
    state.detailMode = parsedMode;

    var foundIdx = -1;
    for (var i = 0; i < DATA.LESSONS.length; i++) {
      if (DATA.LESSONS[i].id === lessonId) {
        foundIdx = i;
        break;
      }
    }
    if (foundIdx >= 0) {
      state.lessonIndex = foundIdx;
      var maxSteps = DATA.LESSONS[foundIdx].steps.length;
      if (!isNaN(stepNum) && stepNum >= 1) {
        state.stepIndex = clamp(stepNum - 1, 0, maxSteps - 1);
      } else {
        state.stepIndex = 0;
      }
    }
  }

  function syncLocationHash() {
    var lesson = currentLesson();
    var modeSuffix = state.detailMode === 'tech' ? '?mode=tech' : '';
    var targetHash = '#' + lesson.id + '/' + (state.stepIndex + 1) + modeSuffix;
    if (global.location.hash !== targetHash) {
      if (global.history && typeof global.history.replaceState === 'function') {
        try {
          global.history.replaceState(null, '', targetHash);
          return;
        } catch (_) {
          // Fallback below
        }
      }
      global.location.hash = targetHash;
    }
  }

  function renderLessonSelector() {
    els.lessonSelect.innerHTML = '';
    DATA.LESSONS.forEach(function (lesson, idx) {
      var opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = t(lesson.title);
      if (idx === state.lessonIndex) {
        opt.selected = true;
      }
      els.lessonSelect.appendChild(opt);
    });
  }

  function renderSidebar() {
    var lesson = currentLesson();
    els.stepProgressBadge.textContent = (state.stepIndex + 1) + ' / ' + lesson.steps.length;
    els.lessonNavList.innerHTML = '';

    DATA.LESSONS.forEach(function (item, lIdx) {
      var group = document.createElement('div');
      group.className = 'lesson-group';

      var lessonBtn = document.createElement('button');
      lessonBtn.type = 'button';
      lessonBtn.className = 'lesson-group-btn';
      lessonBtn.setAttribute('aria-pressed', String(lIdx === state.lessonIndex));

      var titleSpan = document.createElement('span');
      titleSpan.className = 'lesson-group-title';
      titleSpan.textContent = t(item.title);

      var cmdSpan = document.createElement('span');
      cmdSpan.className = 'lesson-group-cmd';
      cmdSpan.textContent = item.command;

      lessonBtn.appendChild(titleSpan);
      lessonBtn.appendChild(cmdSpan);
      lessonBtn.addEventListener('click', function () {
        selectLesson(lIdx, 0);
      });
      group.appendChild(lessonBtn);

      if (lIdx === state.lessonIndex) {
        var ul = document.createElement('ul');
        ul.className = 'step-nav-list';

        item.steps.forEach(function (step, sIdx) {
          var li = document.createElement('li');
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'step-nav-btn';

          var isDone = sIdx < state.stepIndex;
          var isActive = sIdx === state.stepIndex;
          if (isDone) btn.classList.add('is-done');
          if (isActive) {
            btn.classList.add('is-active');
            btn.setAttribute('aria-current', 'step');
          }

          var indicator = document.createElement('span');
          indicator.className = 'step-nav-indicator';
          indicator.setAttribute('aria-hidden', 'true');
          indicator.textContent = isDone ? '✓' : String(sIdx + 1);

          var name = document.createElement('span');
          name.className = 'step-nav-name';
          name.textContent = (sIdx + 1) + '. ' + t(step.title);

          btn.appendChild(indicator);
          btn.appendChild(name);
          btn.addEventListener('click', function () {
            goToStep(sIdx, { userAction: true });
          });

          li.appendChild(btn);
          ul.appendChild(li);
        });

        group.appendChild(ul);
      }

      els.lessonNavList.appendChild(group);
    });
  }

  function renderChromeText() {
    var ui = DATA.UI[state.lang];
    document.documentElement.lang = state.lang;

    els.skipLink.textContent = ui.skipLink;
    els.brandSubtitle.textContent = ui.brandSubtitle;
    els.lessonSelectLabel.textContent = ui.lessonSelectLabel;
    els.langLabel.textContent = state.lang.toUpperCase();

    els.sidebarHeading.textContent = ui.sidebarHeading;
    els.diagramHeading.textContent = ui.diagramHeading;
    els.detailsHeading.textContent = ui.detailsHeading;
    els.eventsHeading.textContent = ui.eventsHeading;
    els.modeToggleGroup.setAttribute('aria-label', ui.modeGroupLabel);
    els.modeSimple.textContent = ui.modeSimple;
    els.modeTech.textContent = ui.modeTech;
    els.analogyNote.textContent = ui.analogyNote;
    els.glossaryPopoverClose.setAttribute('aria-label', ui.glossaryCloseLabel);

    els.legendApiText.textContent = ui.legendApi;
    els.legendPullText.textContent = ui.legendPull;
    els.legendDataText.textContent = ui.legendData;
    els.legendErrorText.textContent = ui.legendError;

    els.labelPrev.textContent = ui.btnPrev;
    els.labelNext.textContent = ui.btnNext;
    els.labelReset.textContent = ui.btnReset;

    els.thNo.textContent = ui.thNo;
    els.thTime.textContent = ui.thTime;
    els.thRoute.textContent = ui.thRoute;
    els.thSource.textContent = ui.thSource;
    els.thDest.textContent = ui.thDest;
    els.thComp.textContent = ui.thComp;
    els.thInfo.textContent = ui.thInfo;
    els.thSize.textContent = ui.thSize;

    renderPlayState();
  }

  function renderPlayState() {
    var ui = DATA.UI[state.lang];
    els.labelPlay.textContent = state.isPlaying ? ui.btnPause : ui.btnPlay;
    els.btnPlay.setAttribute('aria-pressed', String(state.isPlaying));

    if (state.isPlaying) {
      els.iconPlay.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">' +
        '<rect x="6" y="5" width="4" height="14" rx="1"></rect>' +
        '<rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>';
    } else {
      els.iconPlay.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">' +
        '<polygon points="7,5 19,12 7,19"></polygon></svg>';
    }

    var lesson = currentLesson();
    els.btnPrev.disabled = state.stepIndex <= 0;
    els.btnNext.disabled = state.stepIndex >= lesson.steps.length - 1;

    els.speedButtons.forEach(function (btn) {
      var val = parseFloat(btn.getAttribute('data-speed'));
      var active = Math.abs(val - state.speed) < 0.01;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function kindSymbol(kind) {
    if (kind === 'pull') return '↓';
    if (kind === 'data') return '⇄';
    if (kind === 'error') return '✕';
    if (kind === 'warn') return '!';
    return '→';
  }

  function closeGlossaryPopover(restoreFocus) {
    var prevTrigger = activeGlossaryTrigger;
    activeGlossaryTrigger = null;

    if (els.glossaryPopover) {
      els.glossaryPopover.hidden = true;
    }
    if (prevTrigger) {
      prevTrigger.classList.remove('is-open');
      prevTrigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus && document.body.contains(prevTrigger)) {
        prevTrigger.focus({ preventScroll: true });
      }
    }
  }

  function positionGlossaryPopover() {
    if (!activeGlossaryTrigger || !els.glossaryPopover || els.glossaryPopover.hidden) return;
    if (!document.body.contains(activeGlossaryTrigger)) {
      closeGlossaryPopover(false);
      return;
    }

    var rect = activeGlossaryTrigger.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      closeGlossaryPopover(false);
      return;
    }
    if (rect.bottom < 0 || rect.top > global.innerHeight) {
      closeGlossaryPopover(false);
      return;
    }

    var popW = els.glossaryPopover.offsetWidth || 280;
    var popH = els.glossaryPopover.offsetHeight || 110;
    var margin = 12;
    var gap = 8;

    var left = rect.left + rect.width / 2 - popW / 2;
    left = clamp(left, margin, Math.max(margin, global.innerWidth - popW - margin));

    var top = rect.bottom + gap;
    if (top + popH > global.innerHeight - margin && rect.top - gap - popH >= margin) {
      top = rect.top - gap - popH;
    } else {
      top = clamp(top, margin, Math.max(margin, global.innerHeight - popH - margin));
    }

    els.glossaryPopover.style.left = Math.round(left) + 'px';
    els.glossaryPopover.style.top = Math.round(top) + 'px';
  }

  function openGlossaryPopover(termKey, triggerBtn) {
    if (!DATA.GLOSSARY || !DATA.GLOSSARY[termKey]) return;

    if (activeGlossaryTrigger === triggerBtn && !els.glossaryPopover.hidden) {
      closeGlossaryPopover(true);
      return;
    }

    if (activeGlossaryTrigger) {
      activeGlossaryTrigger.classList.remove('is-open');
      activeGlossaryTrigger.setAttribute('aria-expanded', 'false');
    }

    activeGlossaryTrigger = triggerBtn;
    triggerBtn.classList.add('is-open');
    triggerBtn.setAttribute('aria-expanded', 'true');

    var ui = DATA.UI[state.lang];
    els.glossaryPopoverTerm.textContent = termKey;
    els.glossaryPopoverBody.textContent = t(DATA.GLOSSARY[termKey]);
    els.glossaryPopoverClose.setAttribute('aria-label', ui.glossaryCloseLabel);
    els.glossaryPopover.hidden = false;

    positionGlossaryPopover();
    els.glossaryPopover.focus({ preventScroll: true });
  }

  function appendTextWithGlossary(container, text) {
    if (!text) return;
    if (!DATA.GLOSSARY) {
      container.appendChild(document.createTextNode(text));
      return;
    }

    GLOSSARY_RE.lastIndex = 0;
    var lastIdx = 0;
    var match;
    while ((match = GLOSSARY_RE.exec(text)) !== null) {
      var start = match.index;
      var matchedText = match[0];
      var end = start + matchedText.length;

      var prevCh = start > 0 ? text.charAt(start - 1) : '';
      var nextCh = end < text.length ? text.charAt(end) : '';
      if (WORD_CHAR_RE.test(prevCh) || WORD_CHAR_RE.test(nextCh)) {
        continue;
      }

      if (start > lastIdx) {
        container.appendChild(document.createTextNode(text.slice(lastIdx, start)));
      }

      var termKey = matchedText.toLowerCase();
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'glossary-term';
      btn.setAttribute('data-term', termKey);
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.setAttribute('aria-controls', 'glossary-popover');
      btn.textContent = matchedText;

      var rest = text.slice(end);
      var suffixMatch = rest.match(/^-[A-Za-z0-9\u0400-\u04FF]+/);
      if (suffixMatch) {
        var wrap = document.createElement('span');
        wrap.className = 'glossary-nw';
        wrap.appendChild(btn);
        wrap.appendChild(document.createTextNode(suffixMatch[0]));
        container.appendChild(wrap);
        end += suffixMatch[0].length;
        GLOSSARY_RE.lastIndex = end;
      } else {
        container.appendChild(btn);
      }

      lastIdx = end;
    }

    if (lastIdx < text.length) {
      container.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  function makeFieldLabel(text, className) {
    var div = document.createElement('div');
    div.className = className || 'step-field-label';
    div.textContent = text;
    return div;
  }

  function buildSimpleSections(step, ui) {
    var frag = document.createDocumentFragment();

    // 2. Энгийнээр
    var leadCard = document.createElement('div');
    leadCard.className = 'simple-lead-card';
    leadCard.appendChild(makeFieldLabel(ui.labelSimple));
    var leadP = document.createElement('p');
    leadP.className = 'simple-lead-text';
    appendTextWithGlossary(leadP, t(step.simple));
    leadCard.appendChild(leadP);
    frag.appendChild(leadCard);

    // 3. Зүйрлэл
    var analogyBox = document.createElement('div');
    analogyBox.className = 'analogy-line';
    analogyBox.appendChild(makeFieldLabel(ui.labelAnalogy));
    var analogyP = document.createElement('p');
    analogyP.className = 'analogy-text';
    appendTextWithGlossary(analogyP, t(step.analogy));
    analogyBox.appendChild(analogyP);
    frag.appendChild(analogyBox);

    // 4. Юу болж байна
    var hapBox = document.createElement('div');
    hapBox.className = 'detail-section';
    hapBox.appendChild(makeFieldLabel(ui.labelHappening));
    var hapP = document.createElement('p');
    hapP.className = 'detail-happening';
    appendTextWithGlossary(hapP, t(step.happening));
    hapBox.appendChild(hapP);
    frag.appendChild(hapBox);

    // 5. Яагаад чухал вэ
    var whyCard = document.createElement('div');
    whyCard.className = 'insight-card insight-why';
    var whyLabel = document.createElement('div');
    whyLabel.className = 'insight-label';
    var whyIcon = document.createElement('span');
    whyIcon.className = 'insight-icon';
    whyIcon.setAttribute('aria-hidden', 'true');
    whyIcon.textContent = '!';
    var whyTextLabel = document.createElement('span');
    whyTextLabel.textContent = ui.whyHeading;
    whyLabel.appendChild(whyIcon);
    whyLabel.appendChild(whyTextLabel);
    var whyP = document.createElement('p');
    whyP.className = 'insight-text';
    appendTextWithGlossary(whyP, t(step.simpleWhy));
    whyCard.appendChild(whyLabel);
    whyCard.appendChild(whyP);
    frag.appendChild(whyCard);

    // 6. Хэлэх өгүүлбэр
    var quote = document.createElement('blockquote');
    quote.className = 'speaker-script';
    quote.appendChild(makeFieldLabel(ui.labelSay));
    var sayP = document.createElement('p');
    sayP.className = 'speaker-script-text';
    appendTextWithGlossary(sayP, t(step.say));
    quote.appendChild(sayP);
    frag.appendChild(quote);

    return frag;
  }

  function buildTechSections(step, ui) {
    var frag = document.createDocumentFragment();

    var sumP = document.createElement('p');
    sumP.className = 'step-summary';
    appendTextWithGlossary(sumP, t(step.summary));
    frag.appendChild(sumP);

    var detP = document.createElement('p');
    detP.className = 'step-detail-body';
    appendTextWithGlossary(detP, t(step.detail));
    frag.appendChild(detP);

    var whyCard = document.createElement('div');
    whyCard.className = 'insight-card insight-why';
    var whyLabel = document.createElement('div');
    whyLabel.className = 'insight-label';
    var whyIcon = document.createElement('span');
    whyIcon.className = 'insight-icon';
    whyIcon.setAttribute('aria-hidden', 'true');
    whyIcon.textContent = '!';
    var whyTextLabel = document.createElement('span');
    whyTextLabel.textContent = ui.whyHeading;
    whyLabel.appendChild(whyIcon);
    whyLabel.appendChild(whyTextLabel);
    var whyP = document.createElement('p');
    whyP.className = 'insight-text';
    appendTextWithGlossary(whyP, t(step.whyItMatters));
    whyCard.appendChild(whyLabel);
    whyCard.appendChild(whyP);
    frag.appendChild(whyCard);

    var termCard = document.createElement('div');
    termCard.className = 'terminal-card';
    var termHdr = document.createElement('div');
    termHdr.className = 'terminal-header';
    var dots = document.createElement('span');
    dots.className = 'terminal-dots';
    dots.setAttribute('aria-hidden', 'true');
    dots.appendChild(document.createElement('span'));
    dots.appendChild(document.createElement('span'));
    dots.appendChild(document.createElement('span'));
    var termTitle = document.createElement('span');
    termTitle.className = 'terminal-title';
    termTitle.textContent = ui.terminalHeading;
    termHdr.appendChild(dots);
    termHdr.appendChild(termTitle);

    var pre = document.createElement('pre');
    pre.className = 'terminal-pre';
    var code = document.createElement('code');
    code.textContent = step.terminal || '';
    pre.appendChild(code);

    termCard.appendChild(termHdr);
    termCard.appendChild(pre);
    frag.appendChild(termCard);

    return frag;
  }

  function renderModeButtons() {
    var isSimple = state.detailMode !== 'tech';
    els.modeSimple.classList.toggle('is-active', isSimple);
    els.modeSimple.setAttribute('aria-pressed', String(isSimple));
    els.modeTech.classList.toggle('is-active', !isSimple);
    els.modeTech.setAttribute('aria-pressed', String(!isSimple));
  }

  function setDetailMode(newMode) {
    var normalized = newMode === 'tech' ? 'tech' : 'simple';
    if (state.detailMode === normalized) return;
    state.detailMode = normalized;
    syncLocationHash();
    renderDetails();
  }

  function renderDetails() {
    closeGlossaryPopover(false);

    var ui = DATA.UI[state.lang];
    var lesson = currentLesson();
    var step = currentStep();
    var kind = (step.packet && step.packet.kind) || 'api';
    var hasSimple = Boolean(step.simple && step.analogy && step.happening && step.simpleWhy && step.say);

    renderModeButtons();

    els.lessonTitleInline.textContent = t(lesson.title);
    els.commandCode.textContent = lesson.command;
    els.stepBadge.textContent = (state.stepIndex + 1) + ' / ' + lesson.steps.length;

    els.detailKindBadge.className = 'packet-kind-badge kind-' + kind;
    els.detailKindBadge.textContent = kindSymbol(kind) + ' ' + (ui.kindLabels[kind] || kind.toUpperCase());

    var routeText = step.packet
      ? (step.packet.via
          ? nodeDisplayName(step.packet.from) + ' → ' + nodeDisplayName(step.packet.via) + ' → ' + nodeDisplayName(step.packet.to)
          : nodeDisplayName(step.packet.from) + ' → ' + nodeDisplayName(step.packet.to))
      : '';
    els.detailRoute.textContent = routeText;

    els.detailTitle.textContent = (state.stepIndex + 1) + '. ' + t(step.title);

    var detailKey = lesson.id + ':' + state.stepIndex + ':' + state.detailMode;
    var preserveCollapse = detailKey === lastRenderedDetailKey;
    lastRenderedDetailKey = detailKey;

    els.detailPrimarySlot.innerHTML = '';
    els.detailSecondarySlot.innerHTML = '';

    if (hasSimple) {
      els.detailSecondaryCollapse.hidden = false;
      if (state.detailMode === 'tech') {
        els.detailPrimarySlot.appendChild(buildTechSections(step, ui));
        els.detailSecondaryLabel.textContent = ui.simpleCollapseTitle;
        els.detailSecondarySlot.appendChild(buildSimpleSections(step, ui));
      } else {
        els.detailPrimarySlot.appendChild(buildSimpleSections(step, ui));
        els.detailSecondaryLabel.textContent = ui.techCollapseTitle;
        els.detailSecondarySlot.appendChild(buildTechSections(step, ui));
      }
      if (!preserveCollapse) {
        els.detailSecondaryCollapse.open = false;
      }
    } else {
      els.detailPrimarySlot.appendChild(buildTechSections(step, ui));
      els.detailSecondaryCollapse.hidden = true;
      els.detailSecondaryCollapse.open = false;
    }

    els.analogyNote.hidden = !hasSimple;
    els.analogyNote.textContent = ui.analogyNote;
  }

  function nodeDisplayName(nodeId) {
    for (var i = 0; i < DATA.NODES.length; i++) {
      if (DATA.NODES[i].id === nodeId) {
        return t(DATA.NODES[i].shortLabel);
      }
    }
    return nodeId;
  }

  function renderEvents() {
    var ui = DATA.UI[state.lang];
    var lesson = currentLesson();
    var allVisibleEvents = [];

    for (var s = 0; s <= state.stepIndex; s++) {
      var st = lesson.steps[s];
      if (!st || !st.events) continue;
      st.events.forEach(function (ev) {
        allVisibleEvents.push({
          stepIndex: s,
          event: ev
        });
      });
    }

    els.eventsCount.textContent =
      allVisibleEvents.length + ' ' + (allVisibleEvents.length === 1 ? ui.eventsSingular : ui.eventsSuffix);

    els.eventsTbody.innerHTML = '';

    allVisibleEvents.forEach(function (entry) {
      var ev = entry.event;
      var tr = document.createElement('tr');
      tr.className = 'event-row';
      if (entry.stepIndex === state.stepIndex) {
        tr.classList.add('is-current');
      }
      tr.tabIndex = 0;
      tr.setAttribute('role', 'button');
      tr.setAttribute('aria-label', ev.no + '. ' + ev.source + ' -> ' + ev.destination + ': ' + t(ev.info));

      var tdNo = document.createElement('td');
      tdNo.setAttribute('data-col', 'no');
      tdNo.className = 'cell-mono';
      tdNo.textContent = String(ev.no);

      var tdTime = document.createElement('td');
      tdTime.setAttribute('data-col', 'time');
      tdTime.className = 'cell-mono';
      tdTime.textContent = ev.time;

      var tdRoute = document.createElement('td');
      tdRoute.setAttribute('data-col', 'route');
      tdRoute.textContent = ev.source + ' → ' + ev.destination;

      var tdSource = document.createElement('td');
      tdSource.setAttribute('data-col', 'source');
      tdSource.className = 'cell-mono';
      tdSource.textContent = ev.source;

      var tdDest = document.createElement('td');
      tdDest.setAttribute('data-col', 'dest');
      tdDest.className = 'cell-mono';
      tdDest.textContent = ev.destination;

      var tdComp = document.createElement('td');
      tdComp.setAttribute('data-col', 'comp');
      var compBadge = document.createElement('span');
      compBadge.className = 'event-comp-pill kind-' + (ev.kind || 'api');
      compBadge.textContent = kindSymbol(ev.kind) + ' ' + ev.component;
      tdComp.appendChild(compBadge);

      var tdInfo = document.createElement('td');
      tdInfo.setAttribute('data-col', 'info');
      tdInfo.textContent = t(ev.info);

      var tdSize = document.createElement('td');
      tdSize.setAttribute('data-col', 'size');
      tdSize.className = 'cell-mono';
      tdSize.textContent = ev.size || '—';

      tr.appendChild(tdNo);
      tr.appendChild(tdTime);
      tr.appendChild(tdRoute);
      tr.appendChild(tdSource);
      tr.appendChild(tdDest);
      tr.appendChild(tdComp);
      tr.appendChild(tdInfo);
      tr.appendChild(tdSize);

      tr.addEventListener('click', function () {
        goToStep(entry.stepIndex, { userAction: true });
      });
      tr.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goToStep(entry.stepIndex, { userAction: true });
        }
      });

      els.eventsTbody.appendChild(tr);
    });
  }

  /* =========================================================================
     DIAGRAM LAYOUT & VECTOR GEOMETRY ENGINE
     ========================================================================= */

  function detectLayout(W, H) {
    if (W >= 560) return 'wide';
    if (W > H * 1.15 && W >= 380) return 'wide';
    return 'tall';
  }

  function computeNodeBoxes(W, H, mode) {
    var boxes = {};
    var nodeW;
    var nodeH;

    if (mode === 'wide') {
      var compact = W < 580;
      state.compactWide = compact;

      if (compact) {
        nodeW = clamp(Math.round(W * 0.215), 86, 118);
        nodeH = clamp(Math.round(H * 0.255), 48, 56);
      } else {
        nodeW = clamp(Math.round(W * 0.22), 134, 174);
        nodeH = clamp(Math.round(H * 0.22), 58, 70);
      }

      var cols = [0.125 * W, 0.375 * W, 0.625 * W, 0.875 * W];
      var rows = [0.18 * H, 0.50 * H, 0.82 * H];

      var wideGrid = {
        registry: [cols[1], rows[0]],
        network: [cols[3], rows[0]],
        cli: [cols[0], rows[1]],
        dockerd: [cols[1], rows[1]],
        runtime: [cols[2], rows[1]],
        container: [cols[3], rows[1]],
        volume: [cols[1], rows[2]]
      };

      Object.keys(wideGrid).forEach(function (id) {
        var cx = wideGrid[id][0];
        var cy = wideGrid[id][1];
        boxes[id] = {
          cx: cx,
          cy: cy,
          w: nodeW,
          h: nodeH,
          left: cx - nodeW / 2,
          right: cx + nodeW / 2,
          top: cy - nodeH / 2,
          bottom: cy + nodeH / 2
        };
      });
    } else {
      state.compactWide = false;
      nodeW = clamp(Math.round(W * 0.41), 128, 176);
      nodeH = clamp(Math.round(H * 0.165), 54, 64);

      var leftX = 0.26 * W;
      var rightX = 0.74 * W;
      var centerX = 0.50 * W;
      var tiers = [0.13 * H, 0.375 * H, 0.62 * H, 0.865 * H];

      var tallGrid = {
        cli: [leftX, tiers[0]],
        registry: [rightX, tiers[0]],
        dockerd: [leftX, tiers[1]],
        volume: [rightX, tiers[1]],
        runtime: [leftX, tiers[2]],
        network: [rightX, tiers[2]],
        container: [centerX, tiers[3]]
      };

      Object.keys(tallGrid).forEach(function (id) {
        var cx = tallGrid[id][0];
        var cy = tallGrid[id][1];
        boxes[id] = {
          cx: cx,
          cy: cy,
          w: nodeW,
          h: nodeH,
          left: cx - nodeW / 2,
          right: cx + nodeW / 2,
          top: cy - nodeH / 2,
          bottom: cy + nodeH / 2
        };
      });
    }

    return boxes;
  }

  function buildLinkPathD(aId, bId, boxes, mode, W) {
    var a = boxes[aId];
    var b = boxes[bId];
    if (!a || !b) return '';

    if (mode === 'wide') {
      if (aId === 'cli' && bId === 'dockerd') {
        return 'M ' + a.right + ' ' + a.cy + ' L ' + b.left + ' ' + b.cy;
      }
      if (aId === 'dockerd' && bId === 'registry') {
        return 'M ' + a.cx + ' ' + a.top + ' L ' + b.cx + ' ' + b.bottom;
      }
      if (aId === 'dockerd' && bId === 'volume') {
        return 'M ' + a.cx + ' ' + a.bottom + ' L ' + b.cx + ' ' + b.top;
      }
      if (aId === 'dockerd' && bId === 'runtime') {
        return 'M ' + a.right + ' ' + a.cy + ' L ' + b.left + ' ' + b.cy;
      }
      if (aId === 'runtime' && bId === 'container') {
        return 'M ' + a.right + ' ' + a.cy + ' L ' + b.left + ' ' + b.cy;
      }
      if (aId === 'network' && bId === 'container') {
        return 'M ' + a.cx + ' ' + a.bottom + ' L ' + b.cx + ' ' + b.top;
      }
      if (aId === 'dockerd' && bId === 'network') {
        // Route cleanly through upper-middle corridor between registry & runtime
        var startX = a.cx + a.w * 0.28;
        var startY = a.top;
        var midY = b.cy;
        return 'M ' + startX + ' ' + startY + ' L ' + startX + ' ' + midY + ' L ' + b.left + ' ' + midY;
      }
      if (aId === 'volume' && bId === 'container') {
        return 'M ' + a.right + ' ' + a.cy + ' L ' + b.cx + ' ' + a.cy + ' L ' + b.cx + ' ' + b.bottom;
      }
    } else {
      // TALL layout
      if (aId === 'cli' && bId === 'dockerd') {
        return 'M ' + a.cx + ' ' + a.bottom + ' L ' + b.cx + ' ' + b.top;
      }
      if (aId === 'dockerd' && bId === 'volume') {
        return 'M ' + a.right + ' ' + a.cy + ' L ' + b.left + ' ' + b.cy;
      }
      if (aId === 'dockerd' && bId === 'runtime') {
        return 'M ' + a.cx + ' ' + a.bottom + ' L ' + b.cx + ' ' + b.top;
      }
      if (aId === 'dockerd' && bId === 'registry') {
        var x1 = a.right;
        var y1 = a.cy - a.h * 0.18;
        var x2 = b.left;
        var y2 = b.cy + b.h * 0.15;
        var mx = (x1 + x2) / 2;
        return 'M ' + x1 + ' ' + y1 + ' C ' + mx + ' ' + y1 + ', ' + mx + ' ' + y2 + ', ' + x2 + ' ' + y2;
      }
      if (aId === 'dockerd' && bId === 'network') {
        var nx1 = a.right;
        var ny1 = a.cy + a.h * 0.18;
        var nx2 = b.left;
        var ny2 = b.cy - b.h * 0.15;
        var nmx = (nx1 + nx2) / 2;
        return 'M ' + nx1 + ' ' + ny1 + ' C ' + nmx + ' ' + ny1 + ', ' + nmx + ' ' + ny2 + ', ' + nx2 + ' ' + ny2;
      }
      if (aId === 'runtime' && bId === 'container') {
        return 'M ' + a.cx + ' ' + a.bottom + ' L ' + a.cx + ' ' + b.cy + ' L ' + b.left + ' ' + b.cy;
      }
      if (aId === 'network' && bId === 'container') {
        return 'M ' + a.cx + ' ' + a.bottom + ' L ' + a.cx + ' ' + b.cy + ' L ' + b.right + ' ' + b.cy;
      }
      if (aId === 'volume' && bId === 'container') {
        var gutterX = Math.min(W - 8, a.right + 14);
        var entryY = b.cy + b.h * 0.22;
        return 'M ' + a.right + ' ' + a.cy + ' L ' + gutterX + ' ' + a.cy + ' L ' + gutterX + ' ' + entryY + ' L ' + b.right + ' ' + entryY;
      }
    }

    return 'M ' + a.cx + ' ' + a.cy + ' L ' + b.cx + ' ' + b.cy;
  }

  function appendNodeIcon(parentGroup, iconType, x, y, size) {
    var scale = size / 24;
    var g = svgEl('g', {
      transform: 'translate(' + x + ',' + y + ') scale(' + scale + ')'
    });

    var shapes = [];
    if (iconType === 'cli') {
      shapes.push(svgEl('rect', { x: 2, y: 4, width: 20, height: 16, rx: 3, class: 'node-icon-shape' }));
      shapes.push(svgEl('polyline', { points: '7 9 11 12 7 15', class: 'node-icon-shape' }));
      shapes.push(svgEl('line', { x1: 13, y1: 15, x2: 17, y2: 15, class: 'node-icon-shape' }));
    } else if (iconType === 'daemon') {
      shapes.push(svgEl('polygon', { points: '12 2 20 7 20 17 12 22 4 17 4 7', class: 'node-icon-shape' }));
      shapes.push(svgEl('circle', { cx: 12, cy: 12, r: 3.5, class: 'node-icon-shape' }));
    } else if (iconType === 'registry') {
      shapes.push(svgEl('rect', { x: 3, y: 3, width: 18, height: 5, rx: 1.5, class: 'node-icon-shape' }));
      shapes.push(svgEl('rect', { x: 3, y: 10, width: 18, height: 5, rx: 1.5, class: 'node-icon-shape' }));
      shapes.push(svgEl('rect', { x: 3, y: 17, width: 18, height: 4, rx: 1.5, class: 'node-icon-shape' }));
    } else if (iconType === 'storage') {
      shapes.push(svgEl('ellipse', { cx: 12, cy: 6, rx: 8, ry: 3, class: 'node-icon-shape' }));
      shapes.push(svgEl('path', { d: 'M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6', class: 'node-icon-shape' }));
      shapes.push(svgEl('path', { d: 'M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6', class: 'node-icon-shape' }));
    } else if (iconType === 'runtime') {
      shapes.push(svgEl('rect', { x: 3, y: 3, width: 11, height: 11, rx: 2, class: 'node-icon-shape' }));
      shapes.push(svgEl('rect', { x: 10, y: 10, width: 11, height: 11, rx: 2, class: 'node-icon-shape' }));
    } else if (iconType === 'network') {
      shapes.push(svgEl('circle', { cx: 12, cy: 5, r: 2.5, class: 'node-icon-shape' }));
      shapes.push(svgEl('circle', { cx: 6, cy: 19, r: 2.5, class: 'node-icon-shape' }));
      shapes.push(svgEl('circle', { cx: 18, cy: 19, r: 2.5, class: 'node-icon-shape' }));
      shapes.push(svgEl('path', { d: 'M12 7.5V12M12 12L7.5 17M12 12L16.5 17', class: 'node-icon-shape' }));
    } else {
      // Generic container box (no trademarks)
      shapes.push(svgEl('rect', { x: 3, y: 5, width: 18, height: 14, rx: 2.5, class: 'node-icon-shape' }));
      shapes.push(svgEl('line', { x1: 9, y1: 8, x2: 9, y2: 16, class: 'node-icon-shape' }));
      shapes.push(svgEl('line', { x1: 15, y1: 8, x2: 15, y2: 16, class: 'node-icon-shape' }));
    }

    shapes.forEach(function (s) {
      g.appendChild(s);
    });
    parentGroup.appendChild(g);
  }

  function linkKey(a, b) {
    return a + '__' + b;
  }

  function findLinkPath(fromId, toId) {
    var forward = geometry.linkPaths[linkKey(fromId, toId)];
    if (forward) {
      return { pathEl: forward, reverse: false };
    }
    var backward = geometry.linkPaths[linkKey(toId, fromId)];
    if (backward) {
      return { pathEl: backward, reverse: true };
    }
    return null;
  }

  function renderDiagramGeometry() {
    var rect = els.diagramWrap.getBoundingClientRect();
    var W = Math.max(280, Math.round(rect.width));
    var H = Math.max(180, Math.round(rect.height));

    geometry.width = W;
    geometry.height = H;

    var mode = detectLayout(W, H);
    state.layoutMode = mode;

    var ui = DATA.UI[state.lang];
    els.layoutModeBadge.textContent = ui.layoutLabels[mode];

    els.diagramSvg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    els.diagramSvg.setAttribute('width', String(W));
    els.diagramSvg.setAttribute('height', String(H));

    var boxes = computeNodeBoxes(W, H, mode);
    geometry.nodes = boxes;
    geometry.linkPaths = {};

    els.diagramLinks.innerHTML = '';
    els.diagramNodes.innerHTML = '';

    var step = currentStep();
    var activeSet = {};
    (step.activeNodes || []).forEach(function (n) {
      activeSet[n] = true;
    });

    var packet = step.packet;
    var activeEdges = {};
    if (packet) {
      if (packet.via) {
        activeEdges[linkKey(packet.from, packet.via)] = packet.kind;
        activeEdges[linkKey(packet.via, packet.from)] = packet.kind;
        activeEdges[linkKey(packet.via, packet.to)] = packet.kind;
        activeEdges[linkKey(packet.to, packet.via)] = packet.kind;
      } else {
        activeEdges[linkKey(packet.from, packet.to)] = packet.kind;
        activeEdges[linkKey(packet.to, packet.from)] = packet.kind;
      }
    }

    // 1. Draw schematic connection tracks
    DATA.LINKS.forEach(function (pair) {
      var aId = pair[0];
      var bId = pair[1];
      var d = buildLinkPathD(aId, bId, boxes, mode, W);
      var key = linkKey(aId, bId);

      var pathEl = svgEl('path', {
        d: d,
        class: 'link-path',
        'data-link': key
      });

      var edgeKind = activeEdges[key];
      if (edgeKind) {
        pathEl.classList.add('is-active', 'kind-' + edgeKind);
      }

      els.diagramLinks.appendChild(pathEl);
      geometry.linkPaths[key] = pathEl;
    });

    // 2. Draw flat schematic rounded nodes
    DATA.NODES.forEach(function (node) {
      var box = boxes[node.id];
      if (!box) return;

      var g = svgEl('g', {
        class: 'node-group',
        'data-node': node.id
      });

      var stateClass = step.nodeStates && step.nodeStates[node.id];
      if (activeSet[node.id]) {
        if (stateClass === 'warn') g.classList.add('is-warn');
        else if (stateClass === 'error') g.classList.add('is-error');
        else if (stateClass === 'pull') g.classList.add('is-pull');
        else if (stateClass === 'data') g.classList.add('is-data');
        else g.classList.add('is-active');
      } else {
        g.classList.add('is-dim');
      }

      // Main rounded rectangle
      g.appendChild(
        svgEl('rect', {
          x: box.left,
          y: box.top,
          width: box.w,
          height: box.h,
          rx: 10,
          ry: 10,
          class: 'node-box'
        })
      );

      // Status dot on top-right corner
      g.appendChild(
        svgEl('circle', {
          cx: box.right - 10,
          cy: box.top + 10,
          r: 3.5,
          class: 'node-status-dot'
        })
      );

      var useShort = mode === 'tall' || state.compactWide;
      var labelText = useShort ? t(node.shortLabel) : t(node.label);
      var subText = useShort ? t(node.shortSub) : t(node.sub);

      if (state.compactWide) {
        // Phone landscape compact node: icon stacked above 12px centered label
        appendNodeIcon(g, node.icon, box.cx - 9, box.top + 7, 18);

        var cTitle = svgEl('text', {
          x: box.cx,
          y: box.bottom - 10,
          'text-anchor': 'middle',
          class: 'node-title',
          style: 'font-size: 12px;'
        });
        cTitle.textContent = labelText;
        g.appendChild(cTitle);
      } else {
        // Standard Wide or Tall node: left icon + stacked title (>=13px) & subtitle (>=12px)
        var iconSize = mode === 'tall' ? 19 : 21;
        var padX = mode === 'tall' ? 9 : 11;
        appendNodeIcon(g, node.icon, box.left + padX, box.cy - iconSize / 2, iconSize);

        var textX = box.left + padX + iconSize + (mode === 'tall' ? 7 : 9);
        var titleEl = svgEl('text', {
          x: textX,
          y: box.cy - 3,
          class: 'node-title',
          style: mode === 'tall' ? 'font-size: 12.5px;' : 'font-size: 13px;'
        });
        titleEl.textContent = labelText;
        g.appendChild(titleEl);

        var subEl = svgEl('text', {
          x: textX,
          y: box.cy + 14,
          class: 'node-subtitle',
          style: 'font-size: 12px;'
        });
        subEl.textContent = subText;
        g.appendChild(subEl);
      }

      els.diagramNodes.appendChild(g);
    });

    positionPacketAtProgress(anim.packetProgress);
  }

  function samplePacketPoint(packet, progress) {
    if (!packet) return null;
    var p = clamp(progress, 0, 1);

    if (packet.via) {
      if (p <= 0.5) {
        var seg1 = findLinkPath(packet.from, packet.via);
        if (seg1) {
          var len1 = seg1.pathEl.getTotalLength();
          var local1 = p / 0.5;
          var dist1 = seg1.reverse ? (1 - local1) * len1 : local1 * len1;
          return seg1.pathEl.getPointAtLength(dist1);
        }
      } else {
        var seg2 = findLinkPath(packet.via, packet.to);
        if (seg2) {
          var len2 = seg2.pathEl.getTotalLength();
          var local2 = (p - 0.5) / 0.5;
          var dist2 = seg2.reverse ? (1 - local2) * len2 : local2 * len2;
          return seg2.pathEl.getPointAtLength(dist2);
        }
      }
    } else {
      var seg = findLinkPath(packet.from, packet.to);
      if (seg) {
        var len = seg.pathEl.getTotalLength();
        var dist = seg.reverse ? (1 - p) * len : p * len;
        return seg.pathEl.getPointAtLength(dist);
      }
    }

    var target = geometry.nodes[packet.to];
    return target ? { x: target.cx, y: target.cy } : null;
  }

  function restProgressForPacket(packet) {
    return packet && packet.via ? 0.75 : 0.5;
  }

  function packetClearanceOffset(packet, progress) {
    if (!packet) return 0;
    var activeA = packet.from;
    var activeB = packet.to;
    if (packet.via) {
      if (progress <= 0.5) {
        activeB = packet.via;
      } else {
        activeA = packet.via;
        activeB = packet.to;
      }
    }

    var horizPairs = ['cli__dockerd', 'dockerd__cli', 'dockerd__runtime', 'runtime__dockerd', 'runtime__container', 'container__runtime'];
    var pair = activeA + '__' + activeB;

    if (state.layoutMode === 'wide') {
      if (horizPairs.indexOf(pair) !== -1) {
        if (state.compactWide) {
          return (activeA === 'cli' || activeB === 'cli') ? 32 : -32;
        }
        return -42;
      }
    } else {
      if (pair === 'dockerd__volume' || pair === 'volume__dockerd') {
        return -30;
      }
    }
    return 0;
  }

  function positionPacketAtProgress(progress) {
    var step = currentStep();
    var packet = step.packet;
    if (!packet) {
      els.packetPill.hidden = true;
      return;
    }

    var kind = packet.kind || 'api';
    els.packetPill.hidden = false;
    els.packetPill.className = 'packet-pill kind-' + kind;
    els.packetIcon.textContent = kindSymbol(kind);
    els.packetText.textContent =
      (state.layoutMode === 'tall' || state.compactWide) && packet.shortLabel
        ? packet.shortLabel
        : packet.label;

    var pt = samplePacketPoint(packet, progress);
    if (!pt) return;

    var dy = packetClearanceOffset(packet, progress);
    var pillW = els.packetPill.offsetWidth || 120;
    var pillH = els.packetPill.offsetHeight || 28;
    var margin = 6;

    var x = clamp(pt.x - pillW / 2, margin, Math.max(margin, geometry.width - pillW - margin));
    var y = clamp(pt.y + dy - pillH / 2, margin, Math.max(margin, geometry.height - pillH - margin));

    els.packetPill.style.transform = 'translate3d(' + Math.round(x) + 'px, ' + Math.round(y) + 'px, 0)';
  }

  function stopAnimations() {
    if (anim.rafId) {
      global.cancelAnimationFrame(anim.rafId);
      anim.rafId = 0;
    }
    if (anim.stepTimerId) {
      global.clearTimeout(anim.stepTimerId);
      anim.stepTimerId = 0;
    }
    anim.packetActive = false;
  }

  function startPacketAnimation() {
    if (anim.rafId) {
      global.cancelAnimationFrame(anim.rafId);
      anim.rafId = 0;
    }

    var step = currentStep();
    var targetProgress = restProgressForPacket(step.packet);

    if (state.reducedMotion) {
      anim.packetProgress = targetProgress;
      positionPacketAtProgress(targetProgress);
      return;
    }

    anim.packetActive = true;
    anim.packetStart = performance.now();
    var travelMs = BASE_PACKET_TRAVEL_MS / state.speed;
    var startProgress = 0.06;

    function tick(now) {
      if (!anim.packetActive) return;
      var elapsed = now - anim.packetStart;
      var raw = clamp(elapsed / travelMs, 0, 1);
      // Ease out cubic so packet departs cleanly and settles at clear corridor midpoint
      var eased = 1 - Math.pow(1 - raw, 3);
      anim.packetProgress = startProgress + eased * (targetProgress - startProgress);
      positionPacketAtProgress(anim.packetProgress);

      if (raw < 1) {
        anim.rafId = global.requestAnimationFrame(tick);
      } else {
        anim.packetActive = false;
        anim.rafId = 0;
      }
    }

    anim.packetProgress = startProgress;
    positionPacketAtProgress(anim.packetProgress);
    anim.rafId = global.requestAnimationFrame(tick);
  }

  function scheduleNextAutoStep() {
    if (anim.stepTimerId) {
      global.clearTimeout(anim.stepTimerId);
      anim.stepTimerId = 0;
    }
    if (!state.isPlaying) return;

    var lesson = currentLesson();
    if (state.stepIndex >= lesson.steps.length - 1) {
      // Stop cleanly after final step finishes its animation
      anim.stepTimerId = global.setTimeout(function () {
        state.isPlaying = false;
        renderPlayState();
      }, Math.round((BASE_STEP_DURATION_MS * 0.65) / state.speed));
      return;
    }

    var delay = Math.round(BASE_STEP_DURATION_MS / state.speed);
    anim.stepTimerId = global.setTimeout(function () {
      if (!state.isPlaying) return;
      goToStep(state.stepIndex + 1, { userAction: false });
    }, delay);
  }

  function renderAll(animatePacket) {
    renderLessonSelector();
    renderChromeText();
    renderSidebar();
    renderDetails();
    renderEvents();
    renderDiagramGeometry();

    if (animatePacket) {
      startPacketAnimation();
    } else {
      var rest = restProgressForPacket(currentStep().packet);
      anim.packetProgress = rest;
      positionPacketAtProgress(rest);
    }

    if (state.isPlaying) {
      scheduleNextAutoStep();
    }
  }

  function goToStep(index, opts) {
    var lesson = currentLesson();
    var clamped = clamp(index, 0, lesson.steps.length - 1);
    var userAction = opts && opts.userAction;

    if (userAction && state.isPlaying) {
      state.isPlaying = false;
      stopAnimations();
    }

    state.stepIndex = clamped;
    syncLocationHash();
    renderAll(true);
  }

  function selectLesson(lessonIdx, stepIdx) {
    stopAnimations();
    state.isPlaying = false;
    state.lessonIndex = clamp(lessonIdx, 0, DATA.LESSONS.length - 1);
    state.stepIndex = clamp(stepIdx || 0, 0, currentLesson().steps.length - 1);
    syncLocationHash();
    renderAll(true);
  }

  function togglePlay() {
    var lesson = currentLesson();
    if (state.isPlaying) {
      state.isPlaying = false;
      stopAnimations();
      renderPlayState();
      return;
    }

    if (state.stepIndex >= lesson.steps.length - 1) {
      state.stepIndex = 0;
      syncLocationHash();
    }

    state.isPlaying = true;
    renderAll(true);
  }

  function resetLesson() {
    stopAnimations();
    state.isPlaying = false;
    state.stepIndex = 0;
    syncLocationHash();
    renderAll(true);
  }

  function setSpeed(newSpeed) {
    state.speed = newSpeed;
    renderPlayState();
    if (state.isPlaying) {
      scheduleNextAutoStep();
    }
  }

  function bindEvents() {
    els.lessonSelect.addEventListener('change', function (e) {
      selectLesson(parseInt(e.target.value, 10) || 0, 0);
    });

    els.langToggle.addEventListener('click', function () {
      state.lang = state.lang === 'mn' ? 'en' : 'mn';
      safeWriteStorage('docker-explorer-lang', state.lang);
      renderAll(false);
    });

    els.themeToggle.addEventListener('click', function () {
      var resolved = getResolvedTheme();
      state.theme = resolved === 'dark' ? 'light' : 'dark';
      safeWriteStorage('docker-explorer-theme', state.theme);
      applyTheme();
    });

    els.btnPrev.addEventListener('click', function () {
      goToStep(state.stepIndex - 1, { userAction: true });
    });

    els.btnNext.addEventListener('click', function () {
      goToStep(state.stepIndex + 1, { userAction: true });
    });

    els.btnPlay.addEventListener('click', togglePlay);
    els.btnReset.addEventListener('click', resetLesson);

    els.speedButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var spd = parseFloat(btn.getAttribute('data-speed')) || 1;
        setSpeed(spd);
      });
    });

    els.modeSimple.addEventListener('click', function () {
      setDetailMode('simple');
    });

    els.modeTech.addEventListener('click', function () {
      setDetailMode('tech');
    });

    els.glossaryPopoverClose.addEventListener('click', function () {
      closeGlossaryPopover(true);
    });

    els.detailSecondaryCollapse.addEventListener('toggle', function () {
      if (!els.detailSecondaryCollapse.open && activeGlossaryTrigger && els.detailSecondaryCollapse.contains(activeGlossaryTrigger)) {
        closeGlossaryPopover(false);
      }
    });

    document.addEventListener('click', function (e) {
      var target = e.target;
      var termBtn = target && target.closest ? target.closest('.glossary-term') : null;
      if (termBtn) {
        var termKey = termBtn.getAttribute('data-term');
        if (termKey) {
          openGlossaryPopover(termKey, termBtn);
        }
        return;
      }

      if (!els.glossaryPopover.hidden && !els.glossaryPopover.contains(target)) {
        closeGlossaryPopover(false);
      }
    });

    // Keyboard shortcuts on desktop: Space = play/pause, Left/Right = prev/next, R = reset, Esc = close glossary
    global.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !els.glossaryPopover.hidden) {
        e.preventDefault();
        closeGlossaryPopover(true);
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        if (tag === 'BUTTON' || (e.target && e.target.getAttribute && e.target.getAttribute('role') === 'button')) {
          return;
        }
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToStep(state.stepIndex - 1, { userAction: true });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToStep(state.stepIndex + 1, { userAction: true });
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        resetLesson();
      }
    });

    global.addEventListener('hashchange', function () {
      stopAnimations();
      state.isPlaying = false;
      applyHashFromLocation();
      renderAll(true);
    });

    var relayoutTimer = 0;
    function scheduleRelayout() {
      if (relayoutTimer) global.cancelAnimationFrame(relayoutTimer);
      relayoutTimer = global.requestAnimationFrame(function () {
        relayoutTimer = 0;
        renderDiagramGeometry();
        positionGlossaryPopover();
      });
    }

    if (typeof global.ResizeObserver === 'function') {
      var ro = new global.ResizeObserver(scheduleRelayout);
      ro.observe(els.diagramWrap);
    }
    global.addEventListener('resize', scheduleRelayout);
    global.addEventListener('scroll', positionGlossaryPopover, { passive: true, capture: true });
    global.addEventListener('orientationchange', function () {
      global.setTimeout(function () {
        renderDiagramGeometry();
        positionGlossaryPopover();
      }, 60);
    });

    if (global.matchMedia) {
      var motionMq = global.matchMedia('(prefers-reduced-motion: reduce)');
      state.reducedMotion = motionMq.matches;
      var onMotionChange = function (evt) {
        state.reducedMotion = evt.matches;
        if (state.reducedMotion) {
          stopAnimations();
          var rest = restProgressForPacket(currentStep().packet);
          anim.packetProgress = rest;
          positionPacketAtProgress(rest);
        }
      };
      if (motionMq.addEventListener) motionMq.addEventListener('change', onMotionChange);
      else if (motionMq.addListener) motionMq.addListener(onMotionChange);

      var themeMq = global.matchMedia('(prefers-color-scheme: light)');
      var onThemeChange = function () {
        if (state.theme === 'auto') applyTheme();
      };
      if (themeMq.addEventListener) themeMq.addEventListener('change', onThemeChange);
      else if (themeMq.addListener) themeMq.addListener(onThemeChange);
    }
  }

  function init() {
    cacheDom();

    var savedLang = safeReadStorage('docker-explorer-lang');
    if (savedLang === 'mn' || savedLang === 'en') {
      state.lang = savedLang;
    }

    var savedTheme = safeReadStorage('docker-explorer-theme');
    if (savedTheme === 'dark' || savedTheme === 'light' || savedTheme === 'auto') {
      state.theme = savedTheme;
    }

    if (global.matchMedia) {
      state.reducedMotion = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    applyTheme();
    applyHashFromLocation();
    if (!global.location.hash) {
      syncLocationHash();
    }

    bindEvents();
    renderAll(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
