'use strict';

(function () {
  const DEFAULT_VERSION = '3.5.8';
  const DEFAULT_DOWNLOAD_PATH = 'downloads/PlanetTweaks_Setup_v3.5.8_Latest.exe';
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
      if (typeof data.sizeMb === 'string' && data.sizeMb.trim()) {
        document.querySelectorAll('[data-size-text]').forEach(function (el) {
          el.textContent = data.sizeMb.trim();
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
      // Keep clean static v3.5.8 defaults if offline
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
        { ln: '01', sec: '[Planet Input Studio · User-Mode Stack (Zero Unsigned Kernel Drivers)]' }
      ];
      let active = 0;

      if (checked.engine) {
        active++;
        lines.push({ ln: 'C++', key: 'KeyEngine.exe -> ', next: 'Active (Zero-GC + Snap Tap)', prev: 'Off (stock keyboard)', changed: true });
      }
      if (checked.timer) {
        active++;
        lines.push({ ln: 'TMR', key: 'NtSetTimerResolution -> ', next: '0.500ms Requested (live OS readback)', prev: 'Release app request', changed: true });
      }
      if (checked.usb) {
        active++;
        lines.push({ ln: 'USB', key: 'powercfg /setacvalueindex & /setdcvalueindex -> ', next: 'AC=0 / DC=0 (transactional)', prev: 'Captured scheme only (no plan switch)', changed: true });
      }
      if (checked.gamebar) {
        active++;
        lines.push({ ln: 'DVR', key: 'Xbox Game DVR Capture (HKCU) -> ', next: 'AppCaptureEnabled & GameDVR_Enabled = 0', prev: 'Exact typed RegistryValueKind restore', changed: true });
      }
      if (checked.repeat) {
        active++;
        lines.push({ ln: 'KBD', key: 'SystemParametersInfo Repeat -> ', next: 'Delay 0 · Speed 31 (1:1)', prev: 'Current Windows repeat', changed: true });
      }
      if (checked.static) {
        active++;
        lines.push({ ln: 'GPU', key: 'Studio Float Animation -> ', next: 'Static Mode (0% render ticks)', prev: 'Smooth floating render', changed: true });
      }

      if (countEl) {
        countEl.textContent = active === 0
          ? '0 controls selected (100% stock)'
          : active + ' active control' + (active === 1 ? '' : 's') + ' (reversible)';
      }

      output.innerHTML = '';
      if (active === 0) {
        const empty = document.createElement('div');
        empty.className = 'diff-line';
        empty.textContent = 'Toggle one or more verified low-latency controls on the left to inspect its exact OS target.';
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

  document.addEventListener('DOMContentLoaded', function () {
    hydrateManifest();
    initHeroPreview();
    initShowcaseTabs();
    initInputPipelineSandbox();
    initDownloadAndCopy();
    initMobileMenu();
  });
})();
