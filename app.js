'use strict';

(function () {
  const DEFAULT_VERSION = '3.7.8';
  const DEFAULT_DOWNLOAD_PATH = 'downloads/PlanetTweaks_Setup_v3.7.8_Latest.exe';
  let currentSha256 = '';
  let currentDownloadHref = DEFAULT_DOWNLOAD_PATH;

  // 1. Hydrate live release metadata from version.json
  async function hydrateManifest() {
    try {
      const resp = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      const ver = typeof data.version === 'string' && data.version.trim() ? data.version.trim() : DEFAULT_VERSION;
      const dlPath = 'downloads/PlanetTweaks_Setup_v' + ver + '_Latest.exe';
      currentDownloadHref = dlPath;

      document.querySelectorAll('[data-version-text]').forEach(function (el) {
        el.textContent = 'v' + ver;
      });
      document.querySelectorAll('[data-version-badge]').forEach(function (el) {
        el.textContent = 'v' + ver;
      });
      const sizeStr = data.installerSizeMb || data.sizeMb;
      if (typeof sizeStr === 'string' && sizeStr.trim()) {
        document.querySelectorAll('[data-size-text]').forEach(function (el) {
          el.textContent = sizeStr.trim();
        });
      }
      document.querySelectorAll('[data-download-trigger], #modalDirectDownloadBtn').forEach(function (el) {
        el.setAttribute('href', dlPath);
        el.setAttribute('download', 'PlanetTweaks_Setup_v' + ver + '_Latest.exe');
      });

      const dateEl = document.getElementById('releaseDateText');
      if (dateEl && data.releaseDate) dateEl.textContent = data.releaseDate;

      const shaBox = document.getElementById('sha256Box');
      if (shaBox && typeof data.sha256 === 'string' && data.sha256.trim()) {
        currentSha256 = data.sha256.trim();
        shaBox.textContent = 'SHA-256: ' + currentSha256;
      }
    } catch (_) {
      // Keep clean static v3.7.8 defaults if offline
    }
  }

  // 2. Hero Studio Preview Tabs + Interactive Keyboard & Stick Radar
  function initHeroPreview() {
    const tabs = document.querySelectorAll('[data-preview-tab]');
    const panels = document.querySelectorAll('.preview-panel');
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-preview-tab');
        tabs.forEach(function (t) {
          const on = t === btn;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('active', p.id === 'preview-' + target);
        });
      });
    });

    // Interactive Keyboard Input master power preview
    const powerBtn = document.getElementById('previewPowerBtn');
    const powerDesc = document.getElementById('previewPowerDesc');
    const enginePill = document.getElementById('previewEnginePill');
    let previewPowerOn = true;

    if (powerBtn) {
      powerBtn.addEventListener('click', function () {
        previewPowerOn = !previewPowerOn;
        powerBtn.classList.toggle('off', !previewPowerOn);
        if (powerDesc) {
          powerDesc.textContent = previewPowerOn
            ? 'Native C++20 KeyEngine orchestrated • Clean OFF teardown.'
            : 'ENGINE OFF • Your keyboard stays 100% stock untouched.';
        }
        if (enginePill) {
          enginePill.textContent = previewPowerOn ? 'ENGINE READY' : 'ENGINE OFF';
          enginePill.style.color = previewPowerOn ? '#5BE0AC' : '#9EADC4';
        }
      });
    }

    // Clickable preview keyboard keys with real browser performance.now() interval readout
    const miniKb = document.getElementById('interactiveMiniKb');
    const lastKeyEl = document.getElementById('previewLastKey');
    const keyMsEl = document.getElementById('previewKeyMs');
    let lastPressTime = 0;

    if (miniKb) {
      miniKb.addEventListener('click', function (e) {
        const keyEl = e.target.closest('.mini-key');
        if (!keyEl) return;
        miniKb.querySelectorAll('.mini-key.lit').forEach(function (k) { k.classList.remove('lit'); });
        keyEl.classList.add('lit');

        const now = performance.now();
        const label = keyEl.getAttribute('data-k') || keyEl.textContent;
        if (lastKeyEl) lastKeyEl.textContent = label;
        if (keyMsEl) {
          keyMsEl.textContent = lastPressTime > 0 ? (now - lastPressTime).toFixed(1) + ' ms' : 'First click';
        }
        lastPressTime = now;
      });
    }

    // Subtle stick radar orbit animation when Controller tab is open
    const stickDot = document.getElementById('previewStickDot');
    if (stickDot) {
      let angle = 0;
      window.setInterval(function () {
        const ctrlPanel = document.getElementById('preview-controller');
        if (!ctrlPanel || !ctrlPanel.classList.contains('active')) return;
        angle += 0.35;
        const x = Math.cos(angle) * 34;
        const y = Math.sin(angle) * 34;
        stickDot.style.transform = 'translate(calc(-50% + ' + x.toFixed(1) + 'px), calc(-50% + ' + y.toFixed(1) + 'px))';
      }, 120);
    }
  }

  // 3. Section 03 Product Showcase Tabs
  function initShowcaseTabs() {
    const btns = document.querySelectorAll('[data-showcase]');
    const panels = document.querySelectorAll('.showcase-panel');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-showcase');
        btns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        panels.forEach(function (p) { p.classList.toggle('active', p.id === 'showcase-' + id); });
      });
    });
  }

  // 4. Section 04 Interactive Input Low-Latency Pipeline Inspector
  function initInputPipelineSandbox() {
    const controls = document.getElementById('inputPipelineControls');
    const output = document.getElementById('inputPipelineOutput');
    const countEl = document.getElementById('pipelineChangeCount');
    if (!controls || !output) return;

    function renderPipeline() {
      const checked = {};
      controls.querySelectorAll('input[data-pipe-key]').forEach(function (inp) {
        checked[inp.getAttribute('data-pipe-key')] = inp.checked;
      });

      const lines = [
        { ln: '01', sec: '[Browser Preview Only — Planet Tweaks Desktop App Stack (No Web PC Changes)]' }
      ];
      let active = 0;

      if (checked.engine) {
        active++;
        lines.push({ ln: 'C++', key: 'KeyEngine.exe (v5 / Schema v4) -> ', next: 'Single-Hook Native C++20 Engine + 12 Macros (incl. Mouse vs Scan-Code Drag Edit Test) + Universal HID Controllers', prev: 'Off (stock keyboard/controller)', changed: true });
      }
      if (checked.timer) {
        active++;
        lines.push({ ln: 'TMR', key: 'NtSetTimerResolution + Win11 Opt-Out -> ', next: '0.500ms Background-Safe (IGNORE_TIMER_RESOLUTION=0)', prev: 'Release app request & restore throttling', changed: true });
      }
      if (checked.usb) {
        active++;
        lines.push({ ln: 'USB', key: 'USB Selective Suspend & HID Power -> ', next: 'AC=0 / DC=0 + EnhancedPowerManagement=0', prev: 'Exact scheme & registry snapshot restore', changed: true });
      }
      if (checked.sched) {
        active++;
        lines.push({ ln: 'OS ', key: 'Core Esports OS Scheduling -> ', next: 'Win32PrioritySeparation=0x26, SystemResponsiveness=10, NetworkThrottlingIndex=70', prev: 'Exact 3-value HKLM snapshot restore', changed: true });
      }
      if (checked.repeat) {
        active++;
        lines.push({ ln: 'KBD', key: 'Windows Repeat / Opt-In FilterKeys Pro -> ', next: 'Native 0/31 (FilterKeys Flags=122 stock) or strictly opt-in Repeat Pro', prev: 'Exact SPI + 5-value snapshot restore', changed: true });
      }
      if (checked.static) {
        active++;
        lines.push({ ln: 'GPU', key: 'DirectComposition Crosshair / Static Mode -> ', next: 'Hardware WS_EX_NOREDIRECTIONBITMAP + 0% float ticks', prev: 'GDI fallback / smooth float', changed: true });
      }

      if (countEl) {
        countEl.textContent = active === 0
          ? '0 preview items selected'
          : active + ' preview item' + (active === 1 ? '' : 's') + ' (browser preview only)';
      }

      output.innerHTML = '';
      if (active === 0) {
        const empty = document.createElement('div');
        empty.className = 'diff-line';
        empty.textContent = 'Toggle one or more preview items on the left to inspect its exact desktop app OS target (does not modify your PC).';
        output.appendChild(empty);
        return;
      }

      lines.forEach(function (item) {
        const row = document.createElement('div');
        row.className = 'diff-line' + (item.changed ? ' changed' : '');
        const ln = document.createElement('span');
        ln.className = 'diff-ln';
        ln.textContent = item.ln;
        row.appendChild(ln);

        if (item.sec) {
          const sec = document.createElement('span');
          sec.className = 'diff-sec';
          sec.textContent = item.sec;
          row.appendChild(sec);
        } else {
          const wrap = document.createElement('span');
          const k = document.createElement('span');
          k.className = 'diff-key';
          k.textContent = item.key;
          const n = document.createElement('span');
          n.className = 'diff-new';
          n.textContent = item.next;
          const o = document.createElement('span');
          o.className = 'diff-old';
          o.textContent = '   (rollback: ' + item.prev + ')';
          wrap.appendChild(k);
          wrap.appendChild(n);
          wrap.appendChild(o);
          row.appendChild(wrap);
        }
        output.appendChild(row);
      });
    }

    controls.addEventListener('change', renderPipeline);
    renderPipeline();
  }

  // 5. Download Modal & Copy SHA-256
  function initDownloadAndCopy() {
    const modal = document.getElementById('downloadModal');
    const closeBtn = document.getElementById('closeModalBtn');
    const copyBtn = document.getElementById('copyShaBtn');

    function openModal() {
      if (modal) modal.classList.add('open');
    }
    function closeModal() {
      if (modal) modal.classList.remove('open');
    }

    document.querySelectorAll('[data-download-trigger]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
        const a = document.createElement('a');
        a.href = link.getAttribute('href') || currentDownloadHref;
        a.setAttribute('download', link.getAttribute('download') || ('PlanetTweaks_Setup_v' + DEFAULT_VERSION + '_Latest.exe'));
        document.body.appendChild(a);
        a.click();
        a.remove();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async function () {
        if (!currentSha256) return;
        try {
          await navigator.clipboard.writeText(currentSha256);
          copyBtn.textContent = '✓ SHA-256 Copied to Clipboard';
          window.setTimeout(function () {
            copyBtn.textContent = 'Copy SHA-256 Checksum';
          }, 2200);
        } catch (_) {
          copyBtn.textContent = 'Select & copy hash above';
        }
      });
    }
  }

  // 6. Mobile Hamburger Navigation Drawer
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileNav');
    if (!btn || !drawer) return;

    btn.addEventListener('click', function () {
      const next = !drawer.classList.contains('open');
      drawer.classList.toggle('open', next);
      btn.setAttribute('aria-expanded', next ? 'true' : 'false');
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 7. Live Supabase Cloud Session in Header & Mobile Nav
  function initCloudAuthSession() {
    const slot = document.getElementById('navAuthSlot');
    const mobileSlot = document.getElementById('mobileAuthSlot');
    if (!slot || !window.supabase) return;

    const PT_SUPABASE_URL = 'https://lnpuoxttjixagtitksck.supabase.co';
    const PT_SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxucHVveHR0aml4YWd0aXRrc2NrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0NjQwNzUsImV4cCI6MjExMTA0MDA3NX0.CX37Vk7Q5zeJT2fgSvzUgLSdRMkjpui7Txu58yOuedA';
    const ptClient = window.supabase.createClient(PT_SUPABASE_URL, PT_SUPABASE_ANON, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true }
    });

    function esc(s) {
      return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderAuthState(session) {
      if (!session || !session.user) {
        slot.innerHTML = '<a href="login.html" class="btn btn-ghost" id="navSignInLink">Sign In</a>';
        if (mobileSlot) mobileSlot.innerHTML = '<a href="login.html">Sign In</a>';
        return;
      }

      const user = session.user;
      const tag = user.user_metadata?.gamer_tag || user.user_metadata?.full_name || user.user_metadata?.name || (user.email ? user.email.split('@')[0] : 'Account');
      const initial = (tag[0] || 'P').toUpperCase();

      slot.innerHTML =
        '<div class="nav-account-wrap">' +
          '<button type="button" class="nav-account-pill" id="navAccountBtn" aria-expanded="false">' +
            '<span class="nav-account-avatar">' + esc(initial) + '</span>' +
            '<span class="nav-account-name">' + esc(tag) + '</span>' +
            '<span class="nav-account-caret" aria-hidden="true">&#9662;</span>' +
          '</button>' +
          '<div class="nav-account-menu" id="navAccountMenu">' +
            '<div class="nav-account-head">' +
              '<strong>' + esc(tag) + '</strong>' +
              '<span>' + esc(user.email || '') + '</span>' +
              '<small>&#9679; Cloud Session Active</small>' +
            '</div>' +
            '<a href="login.html" class="nav-account-item">Account &amp; Desktop Sync</a>' +
            '<button type="button" class="nav-account-item danger" id="navSignOutBtn">Sign Out</button>' +
          '</div>' +
        '</div>';

      if (mobileSlot) {
        mobileSlot.innerHTML =
          '<a href="login.html">Account (' + esc(tag) + ')</a>' +
          '<a href="#" id="mobileSignOutLink" style="color:#F87171;">Sign Out</a>';
      }

      const btn = document.getElementById('navAccountBtn');
      const menu = document.getElementById('navAccountMenu');
      const signOutBtn = document.getElementById('navSignOutBtn');
      const mobileSignOut = document.getElementById('mobileSignOutLink');

      if (btn && menu) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          const open = !menu.classList.contains('open');
          menu.classList.toggle('open', open);
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        document.addEventListener('click', function (e) {
          if (!slot.contains(e.target)) {
            menu.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      async function doSignOut(e) {
        if (e) e.preventDefault();
        try { await ptClient.auth.signOut(); } catch (_) {}
        renderAuthState(null);
      }
      if (signOutBtn) signOutBtn.addEventListener('click', doSignOut);
      if (mobileSignOut) mobileSignOut.addEventListener('click', doSignOut);
    }

    ptClient.auth.onAuthStateChange(function (_event, session) {
      renderAuthState(session);
    });

    ptClient.auth.getSession().then(function (res) {
      renderAuthState(res && res.data ? res.data.session : null);
    }).catch(function () {});
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateManifest();
    initHeroPreview();
    initShowcaseTabs();
    initInputPipelineSandbox();
    initDownloadAndCopy();
    initMobileMenu();
    initCloudAuthSession();
  });
})();
