/* Planet Tweaks — 100% Free Interactive Console Tweaks Wizard (Xbox Series X|S / One & PlayStation 5 / PS4) */
(() => {
  'use strict';

  const STORAGE_KEY = 'pt_console_tweaks_completed_v1';

  const CONSOLE_PACKS = {
    xbox: {
      id: 'xbox',
      name: 'Xbox',
      fullName: 'Xbox Series X|S & Xbox One',
      accent: '#22C55E',
      accentSoft: 'rgba(34, 197, 94, 0.14)',
      accentBorder: 'rgba(34, 197, 94, 0.42)',
      eyebrow: 'XBOX SERIES X|S • XBOX ONE',
      title: 'Xbox Competitive Pack',
      subtitle: 'Complete step-by-step Xbox tuning for lower ping stability, faster KBM & controller response, 120 Hz scanout, background capture purge, and Fortnite 120 FPS settings.',
      steps: [
        {
          id: 'xbox_eth',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Connect Wired Cat6 Ethernet (Eliminate Wi-Fi Jitter & Packet Loss)',
          path: 'Settings > General > Network settings > Set up wired network',
          value: 'Wired Ethernet Cable Connected (Forget/disconnect Wi-Fi fallback)',
          why: 'Wi-Fi shares radio airtime with phones and neighboring routers, causing random 20–120ms ping spikes and packet loss during build fights. Direct Ethernet stabilizes frame-to-server delivery.',
          hardwareNote: 'Use a Cat5e or Cat6 cable straight from your router (or MoCA adapter if your router is in another room).',
          undo: 'Switch back to Settings > General > Network settings > Set up wireless network anytime.'
        },
        {
          id: 'xbox_dns',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Set Ultra-Fast Public DNS (Cloudflare or Google)',
          path: 'Settings > General > Network settings > Advanced settings > DNS settings > Manual',
          value: 'Primary: 1.1.1.1  |  Secondary: 1.0.0.1   (Alternative: 8.8.8.8 / 8.8.4.4)',
          why: 'Replaces slow ISP default DNS resolvers with fast anycast resolvers for quicker Xbox Live handshakes, party joins, and matchmaking server resolution (physical ISP routing still controls base ping floor).',
          hardwareNote: 'Test both Cloudflare (1.1.1.1) and Google (8.8.8.8) — pick whichever gives the snappiest matchmaking in your region.',
          undo: 'Set DNS settings back to Automatic anytime under Advanced settings.'
        },
        {
          id: 'xbox_nat_upnp',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Verify Open NAT Type & Enable Router UPnP / Xbox Port 3074',
          path: 'Settings > General > Network settings > Test NAT type  (+ Router Admin > UPnP)',
          value: 'NAT Type: Open   |   Router UPnP: ON (or forward UDP/TCP Port 3074 to your Xbox)',
          why: 'Strict or Moderate NAT forces game traffic through slower relay paths and causes voice/party drops. Open NAT ensures direct peer and game-server connections.',
          hardwareNote: 'If you have two consoles on one network, use UPnP or Xbox Alternate Port Selection under Advanced settings.',
          undo: 'Disable port forwarding or reset router UPnP settings anytime.'
        },
        {
          id: 'xbox_qos_sqm',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Enable Router QoS / SQM to Kill Bufferbloat Ping Spikes',
          path: 'Home Router Admin Page (usually 192.168.1.1 or 192.168.0.1) > QoS / Gaming Priority / SQM',
          value: 'Enable Gaming QoS / SQM (CAKE or fq_codel) & set your Xbox to Highest Priority',
          why: 'When someone in your house streams 4K video, uploads TikToks, or downloads updates, router bufferbloat can spike your ping by +50 to +180ms instantly. QoS/SQM reserves instant packet priority for your Xbox.',
          hardwareNote: 'Also pause active Xbox game updates under My games & apps > Manage > Queue before playing.',
          undo: 'Toggle QoS / SQM off in your router admin page anytime.'
        },
        {
          id: 'xbox_fn_region',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Lock Fortnite Matchmaking Region Manually (Never Auto)',
          path: 'Fortnite > Settings > Language and Region > Matchmaking Region',
          value: 'Select the single region showing the lowest ms (e.g. NA-Central / NA-East / Europe)',
          why: 'Auto matchmaking occasionally routes you into an adjacent higher-ping sub-region during peak hours. Locking your lowest-ms region guarantees consistent server ping every match.',
          hardwareNote: 'Check the exact ms displayed next to each region before locking it in.',
          undo: 'Switch Matchmaking Region back to Auto anytime in Fortnite settings.'
        },
        {
          id: 'xbox_120hz',
          category: '120 Hz Display',
          inputScope: 'all',
          title: 'Enable 120 Hz Refresh Rate (Halves Display Scanout Delay)',
          path: 'Settings > General > TV & display options > Refresh rate',
          value: '120 Hz',
          why: 'Cuts display scanout frame time in half (from 16.67ms at 60 Hz down to 8.33ms at 120 Hz) and unlocks 120 FPS mode in Fortnite, Call of Duty, and Halo.',
          hardwareNote: 'Requires a 120 Hz+ monitor or TV over HDMI 2.0/2.1 (Xbox Series X|S & Xbox One S/X).',
          undo: 'Change Refresh rate back to 60 Hz anytime under TV & display options.'
        },
        {
          id: 'xbox_allm_vrr',
          category: '120 Hz Display',
          inputScope: 'all',
          title: 'Turn ON ALLM (Game Mode), VRR & Monitor Fast Overdrive',
          path: 'Settings > General > TV & display options > Video modes',
          value: 'Allow auto low-latency mode: ON  |  Variable refresh rate: Always on (or Gaming only)',
          why: 'ALLM forces TVs/monitors into lowest-lag Game Mode automatically, while VRR syncs panel refresh to live frames to remove tearing and stutter. On your monitor OSD, set Response Time / Overdrive to Normal or Fast (never Extreme).',
          hardwareNote: 'If your monitor flickers with VRR on, set VRR to Gaming only or Off and keep 120 Hz + Game Mode ON.',
          undo: 'Uncheck ALLM or VRR under Video modes anytime.'
        },
        {
          id: 'xbox_hdr_res',
          category: '120 Hz Display',
          inputScope: 'all',
          title: 'Set Native 1080p/1440p @ 120 Hz & Turn Off HDR10 for Competitive Clarity',
          path: 'Settings > General > TV & display options > Resolution & Video modes',
          value: 'Resolution: 1080p or 1440p (native 120 Hz)  |  Allow HDR10 & Dolby Vision for gaming: OFF (optional)',
          why: 'Avoids HDMI 2.0 bandwidth bottlenecks and monitor scaler delay, while turning off HDR/Dolby Vision removes extra TV tone-mapping latency and improves visibility in dark box fights.',
          hardwareNote: 'Keep 4K @ 120 Hz only if you have a true HDMI 2.1 display + Ultra High Speed HDMI cable.',
          undo: 'Re-enable 4K UHD, HDR10, or Dolby Vision anytime under TV & display options.'
        },
        {
          id: 'xbox_kbm_usb',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'Plug Keyboard & Mouse Straight Into Console USB Ports (No Cheap Hubs)',
          path: 'Physical Xbox Hardware > Rear SuperSpeed USB-A Ports',
          value: 'Keyboard & Mouse plugged directly into Xbox USB ports (bypass unpowered USB hubs)',
          why: 'Cheap unpowered USB hubs and monitor passthrough hubs add USB scheduling jitter and random disconnect stutters on console KBM.',
          hardwareNote: 'If using a wireless 2.4 GHz gaming mouse, plug its USB receiver directly into the console (or use the included extender cable close to your mousepad).',
          undo: 'Plug back into any USB port anytime.'
        },
        {
          id: 'xbox_kbm_polling',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'CRITICAL Console KBM Fix: Save 1000 Hz (or 500 Hz) Polling & DPI to Mouse Onboard Memory',
          path: 'Mouse PC Software (Logitech G HUB / Razer Synapse / Wooting / Finalmouse) BEFORE plugging into Xbox',
          value: 'Onboard Memory: ON  |  Polling Rate: 1000 Hz (drop to 500 Hz if aim feels choppy)  |  RGB: OFF',
          why: 'Many 4000 Hz and 8000 Hz gaming mice overload console USB polling stacks and cause severe aim stutter or frame drops! Saving 1000 Hz (or 500 Hz) + your exact DPI directly to onboard memory gives silky, 1:1 zero-stutter mouse tracking on Xbox.',
          hardwareNote: 'Also save keyboard actuation / Rapid Trigger settings to onboard memory if you use a Hall-Effect keyboard (Wooting, Apex Pro, Huntsman V3).',
          undo: 'Switch back to another onboard profile or adjust in your mouse software anytime.'
        },
        {
          id: 'xbox_kbm_pointer',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'Tune Xbox Mouse Pointer Speed Cleanly (Avoid OS Scaling)',
          path: 'Settings > Devices & connections > Mouse',
          value: 'Pointer speed: Default / 5 (middle) — tune your exact sensitivity inside Fortnite instead',
          why: 'Cranking Xbox system pointer speed adds coarse software pixel-skipping. Keeping Xbox pointer speed neutral and dialing your real DPI + Fortnite X/Y% gives crisp pixel-accurate flicks.',
          hardwareNote: 'Uncheck Swap primary and secondary mouse buttons unless you play left-handed.',
          undo: 'Adjust Pointer speed slider back anytime under Devices & connections > Mouse.'
        },
        {
          id: 'xbox_kbm_fn',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'Fortnite Console KBM: Instant Edits, Pre-Edits Off & Ignore Gamepad Input',
          path: 'Fortnite > Settings > Game (Building) & Mouse and Keyboard',
          value: 'Confirm Edit on Release: Edit (or Both)  |  Disable Pre-Edit Option: ON  |  Turbo Building: ON  |  Ignore Gamepad Input: ON',
          why: 'Removes wasted confirm clicks, prevents accidental pre-edited builds mid-fight, and stops a resting controller stick from overriding your mouse cursor or switching HUD prompts.',
          hardwareNote: 'If you use a controller for menu navigation or headset audio, leave Ignore Gamepad Input OFF and just set your controller deadzone slightly higher.',
          undo: 'Toggle any individual setting back anytime in Fortnite Settings.'
        },
        {
          id: 'xbox_ctrl_fw_usb',
          category: 'Controller Delay',
          inputScope: 'controller',
          title: 'Update Xbox Controller Firmware & Play Wired Over USB-C Data Cable',
          path: 'Settings > Devices & connections > Controllers & headsets > [Your Controller] > ... > Update now',
          value: 'Latest Official Firmware Installed  +  Direct USB-C Data Cable to Xbox',
          why: 'Microsoft firmware updates include Dynamic Latency Input (DLI) timing improvements. Playing wired over a real USB-C data cable eliminates 2.4 GHz wireless interference spikes and battery sag.',
          hardwareNote: 'Make sure you use a data-capable USB-C cable (not a charge-only cable).',
          undo: 'Unplug the USB-C cable anytime to return to wireless play.'
        },
        {
          id: 'xbox_ctrl_vib',
          category: 'Controller Delay',
          inputScope: 'controller',
          title: 'Disable Controller Vibration (System + In-Game) & Set Elite Trigger Locks',
          path: 'Settings > Accessibility > Controller > Vibration settings  (+ Xbox Accessories App)',
          value: 'Turn off vibration: ON (disabled)  |  In-Game Vibration: OFF  |  Elite Trigger Locks: Shortest Stop',
          why: 'Rumble motors physically shake your thumbsticks during shotgun flicks and tracking. Turning vibration off completely keeps aim rock-steady and shortens mechanical trigger travel on pro controllers.',
          hardwareNote: 'If using an Xbox Elite Series 2, also set stick response to Default/Instant in Xbox Accessories so it never double-curves with Fortnite Linear.',
          undo: 'Re-enable vibration anytime in Accessibility or game settings.'
        },
        {
          id: 'xbox_ctrl_fn',
          category: 'Controller Delay',
          inputScope: 'controller',
          title: 'Fortnite Controller Zero-Delay Aim & Instant Edit Binds',
          path: 'Fortnite > Settings > Controller Options (Advanced) & Game > Building',
          value: 'Look Input Curve: Linear  |  Look Dampening Time: 0.00s  |  Deadzone: 5–8%  |  Edit Hold Time: 0.100s (or separate instant Edit bind)',
          why: 'Linear + 0.00s Look Dampening removes artificial camera ramp-up lag for instant 1:1 stick response. Binding Edit to a dedicated button (L3, Touchpad/View, or a back paddle) removes the hold-to-edit delay completely!',
          hardwareNote: 'Raise deadzone 1% at a time only if your stick drifts while untouched.',
          undo: 'Restore your previous Look Input Curve, Dampening, or binds anytime.'
        },
        {
          id: 'xbox_captures_notifs',
          category: 'System Overhead',
          inputScope: 'all',
          title: 'Disable Background Game Captures & Pop-Up Notification Banners',
          path: 'Settings > Preferences > Capture & share  &  Settings > Preferences > Notifications',
          value: 'Allow game captures: Captures by me only (or Don\'t capture)  |  Non-essential Banner Notifications: OFF',
          why: 'Stops Xbox from constantly recording background video clips to the internal SSD during matches and prevents mid-fight overlay banners from hitching frames.',
          hardwareNote: 'You can still manually record clips anytime if set to Captures by me only.',
          undo: 'Re-enable automatic captures or notification banners anytime under Preferences.'
        },
        {
          id: 'xbox_power_cache',
          category: 'System Overhead',
          inputScope: 'all',
          title: 'Clear Quick Resume Bloat & Use Shutdown (Energy Saving) Before Sessions',
          path: 'Settings > General > Power options  (+ Guide > My games & apps > Quick Resume)',
          value: 'Power Mode: Shutdown (energy saving)  |  Remove unused Quick Resume titles before tournaments',
          why: 'Leaving multiple games frozen in Sleep / Quick Resume can bloat standby memory and cause stale network sockets. A clean restart guarantees fresh memory and consistent frame pacing.',
          hardwareNote: 'Hold Xbox button -> Restart console right before Cash Cups or Ranked grinds.',
          undo: 'Switch Power options back to Sleep mode anytime.'
        },
        {
          id: 'xbox_fn_120fps',
          category: 'Fortnite In-Game',
          inputScope: 'all',
          title: 'Fortnite Console: Turn ON 120 FPS Mode & Turn OFF All Replays',
          path: 'Fortnite > Settings > Video (Graphics)  &  Game > Replays',
          value: '120 FPS Mode: ON  |  Record Replays / Large Team / Creative Replays: ALL OFF  |  Subtitles: OFF',
          why: 'Locks Fortnite into its high-framerate 120 FPS competitive rendering pipeline and stops continuous replay disk writes every match, noticeably smoothing endgame frame pacing.',
          hardwareNote: '120 FPS Mode appears on Xbox Series X|S once Xbox Refresh Rate is set to 120 Hz.',
          undo: 'Toggle 120 FPS Mode or Record Replays back anytime in Fortnite Settings.'
        }
      ]
    },
    playstation: {
      id: 'playstation',
      name: 'PlayStation',
      fullName: 'PlayStation 5, PS5 Pro & PS4',
      accent: '#3B82F6',
      accentSoft: 'rgba(59, 130, 246, 0.14)',
      accentBorder: 'rgba(59, 130, 246, 0.42)',
      eyebrow: 'PLAYSTATION 5 • PS5 PRO • PS4',
      title: 'PlayStation Competitive Pack',
      subtitle: 'Complete step-by-step PS5/PS4 tuning for lower ping stability, DualSense real USB cable mode, KBM on PS5 low-latency setup, 120 Hz scanout, HDCP/capture purge, and Fortnite 120 FPS.',
      steps: [
        {
          id: 'ps_lan',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Set Up Wired LAN (Cat6 Ethernet) & Delete Old Wi-Fi Profiles',
          path: 'Settings > Network > Settings > Set Up Internet Connection > Set Up Wired LAN',
          value: 'Wired LAN Connected (Delete saved Wi-Fi networks so PS5 never falls back to Wi-Fi)',
          why: 'Eliminates Wi-Fi packet loss, wireless airtime interference, and random 30–150ms ping spikes during close-range edits and builds.',
          hardwareNote: 'Keep MTU on Automatic — manual MTU changes (like 1473) do NOT reduce real server ping and can fragment packets.',
          undo: 'Reconnect to Wi-Fi anytime under Set Up Internet Connection.'
        },
        {
          id: 'ps_dns',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Configure Fast Public DNS (Cloudflare or Google)',
          path: 'Settings > Network > Settings > Set Up Internet Connection > [Wired LAN] > Options > Advanced Settings',
          value: 'DNS Settings: Manual  |  Primary: 1.1.1.1  |  Secondary: 1.0.0.1   (Alt: 8.8.8.8 / 8.8.4.4)',
          why: 'Speeds up PSN/Epic matchmaking DNS resolution and avoids sluggish ISP default DNS servers (note: physical ISP routing still sets your real baseline ping).',
          hardwareNote: 'After applying, run Settings > Network > Connection Status > Test Internet Connection to confirm stable speeds.',
          undo: 'Switch DNS Settings back to Automatic anytime under Advanced Settings.'
        },
        {
          id: 'ps_nat_upnp',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Confirm NAT Type 2 (Open/Moderate-Clean) & Enable Router UPnP',
          path: 'Settings > Network > Connection Status > Test Internet Connection  (+ Router Admin > UPnP)',
          value: 'NAT Type: Type 2 (or Type 1)  |  Router UPnP: ON (PSN Ports: UDP/TCP 3478–3480)',
          why: 'NAT Type 3 (Strict) blocks direct matchmaking traffic and adds relay latency or party disconnects. Enabling router UPnP (or forwarding PSN ports) fixes NAT Type 3 cleanly.',
          hardwareNote: 'NAT Type 2 behind a home router is ideal and safe — you do NOT need to expose your PS5 in a DMZ if UPnP gives Type 2.',
          undo: 'Revert router UPnP or port rules anytime in your router settings.'
        },
        {
          id: 'ps_qos_downloads',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Enable Router QoS / SQM Bufferbloat Protection & Pause PS5 Downloads',
          path: 'Home Router Admin > QoS / SQM  &  PS5 Control Center (PS Button) > Downloads/Uploads',
          value: 'Router QoS/SQM: ON (Prioritize PS5)  |  Pause all background Downloads/Uploads before playing',
          why: 'Stops other devices on your home network (and PS5 background patches) from saturating upload bandwidth and causing massive +60–180ms bufferbloat ping spikes mid-match.',
          hardwareNote: 'Also disable Settings > Saved Data and Game/App Settings > Automatic Updates > Auto-Download while gaming if patches pop up mid-session.',
          undo: 'Resume downloads from Control Center > Downloads/Uploads anytime.'
        },
        {
          id: 'ps_fn_region',
          category: 'Ping & Network',
          inputScope: 'all',
          title: 'Lock Fortnite Matchmaking Region Manually (Never Auto)',
          path: 'Fortnite > Settings > Language and Region > Matchmaking Region',
          value: 'Lock your single lowest-ms region explicitly (instead of Auto)',
          why: 'Prevents Fortnite from auto-routing you to a neighbor sub-region with 20–40ms higher ping during busy tournament windows.',
          hardwareNote: 'Verify the live ms reading shown next to your region inside Fortnite.',
          undo: 'Switch back to Auto anytime in Fortnite Language and Region settings.'
        },
        {
          id: 'ps_120hz',
          category: '120 Hz Display',
          inputScope: 'all',
          title: 'Set 120 Hz Output to Automatic (Halves Display Scanout Lag)',
          path: 'Settings > Screen and Video > Video Output > 120 Hz Output',
          value: 'Automatic',
          why: 'Cuts display scanout frame time in half (16.67ms down to 8.33ms) and unlocks native 120 FPS rendering in Fortnite and other supported PS5 competitive games.',
          hardwareNote: 'Requires a 120 Hz+ HDMI 2.0/2.1 monitor or TV (PS5 / PS5 Pro).',
          undo: 'Set 120 Hz Output back to Off anytime under Video Output.'
        },
        {
          id: 'ps_allm_vrr',
          category: '120 Hz Display',
          inputScope: 'all',
          title: 'Enable ALLM & VRR + Turn On Monitor Game Mode',
          path: 'Settings > Screen and Video > Video Output > ALLM & VRR',
          value: 'ALLM: Automatic  |  VRR: Automatic  |  Monitor OSD: Game Mode ON + Overdrive Normal/Fast',
          why: 'ALLM locks compatible displays into minimum-latency Game Mode, and VRR eliminates screen tearing and frame-pacing stutter cleanly.',
          hardwareNote: 'VRR on PS5 requires an HDMI 2.1 VRR-capable display. On HDMI 2.0 120 Hz monitors, keep 120 Hz Automatic + Monitor Game Mode ON.',
          undo: 'Switch ALLM or VRR back to Off anytime under Video Output.'
        },
        {
          id: 'ps_hdr_perf',
          category: '120 Hz Display',
          inputScope: 'all',
          title: 'Set HDR to On When Supported (or Off) & Default Game Preset to Performance Mode',
          path: 'Settings > Screen and Video > Video Output > HDR  &  Saved Data and Game/App Settings > Game Presets',
          value: 'HDR: On When Supported (or Off for sharpest dark visibility)  |  Game Preset: Performance Mode',
          why: 'Stops PS5 from forcing SDR-to-HDR tone mapping on non-HDR competitive titles and forces every supported game to launch in high-framerate Performance Mode automatically.',
          hardwareNote: 'Performance Mode is required alongside 120 Hz Automatic for Fortnite 120 FPS.',
          undo: 'Change HDR or Game Preset back to Game Default anytime.'
        },
        {
          id: 'ps_hdcp_cec',
          category: '120 Hz Display',
          inputScope: 'all',
          title: 'Disable HDCP & HDMI Device Link for Clean Video Pipeline',
          path: 'Settings > System > HDMI > Enable HDCP & Enable HDMI Device Link',
          value: 'Enable HDCP: OFF (re-enable for Netflix/YouTube/Spotify)  |  Enable HDMI Device Link: OFF',
          why: 'Removes HDMI DRM encryption handshake overhead (preventing black-screen flicker on gaming monitors/capture cards) and stops TV CEC commands from switching inputs or putting PS5 to sleep.',
          hardwareNote: 'Streaming apps like Netflix, YouTube, and Spotify will prompt you to turn HDCP back ON when you open them.',
          undo: 'Toggle Enable HDCP or HDMI Device Link back ON anytime under System > HDMI.'
        },
        {
          id: 'ps_kbm_usb',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'Use Rear SuperSpeed USB-A Ports for Keyboard & Mouse (Zero Hub Lag)',
          path: 'Physical PS5 Hardware > Back SuperSpeed 10 Gbps USB-A Ports',
          value: 'Plug Mouse & Keyboard directly into the rear USB-A ports (skip unpowered USB hubs)',
          why: 'PS5\'s rear SuperSpeed USB ports sit directly on the main USB controller with cleaner power delivery and lower polling jitter than front ports or cheap splitters.',
          hardwareNote: 'Use a direct USB-A to USB-C adapter or USB-C wireless dongle if both rear USB-A ports are taken.',
          undo: 'Move cables to any USB port anytime.'
        },
        {
          id: 'ps_kbm_polling',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'CRITICAL PS5 KBM Secret: Lock Onboard Polling Rate to 1000 Hz or 500 Hz',
          path: 'Mouse PC Software (Logitech G HUB / Razer Synapse / Finalmouse / Wooting) BEFORE plugging into PS5',
          value: 'Onboard Memory: ON  |  Polling Rate: 1000 Hz (switch to 500 Hz if PS5 micro-stutters!)  |  RGB: OFF',
          why: 'PlayStation\'s USB HID driver struggles with 2000–8000 Hz mice (and even some 1000 Hz sensors), causing choppy camera stutter when turning fast! Locking 1000 Hz (or 500 Hz if you feel any hitching) + exact DPI in onboard memory makes PS5 KBM aim dramatically smoother.',
          hardwareNote: 'Also disable mouse angle snapping and save keyboard Rapid Trigger profiles onboard on PC first.',
          undo: 'Change onboard polling rate or profile back in your mouse software anytime.'
        },
        {
          id: 'ps_kbm_sys',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'Tune PS5 External Keyboard Repeat Rate & Neutral Mouse Pointer Speed',
          path: 'Settings > Accessories > Other Accessories > External Keyboard & Mouse',
          value: 'Key Repeat Delay: Short  |  Key Repeat Rate: Fast  |  Mouse Pointer Speed: Normal (tune exact sens in Fortnite)',
          why: 'Short repeat delay + Fast repeat rate makes rapid key presses snappier across PS5 UI/chat, while keeping Mouse Pointer Speed on Normal avoids PS5 software acceleration/scaling on top of Fortnite.',
          hardwareNote: 'Select your exact keyboard layout (English US, etc.) under External Keyboard > Type.',
          undo: 'Reset Key Repeat Delay/Rate and Mouse Pointer Speed to Normal anytime.'
        },
        {
          id: 'ps_kbm_fn',
          category: 'KBM on Console',
          inputScope: 'kbm',
          title: 'Fortnite PS5 KBM: Instant Edits, Pre-Edits Off & Clean Mouse Control',
          path: 'Fortnite > Settings > Game (Building) & Mouse and Keyboard',
          value: 'Confirm Edit on Release: Edit (or Both)  |  Disable Pre-Edit Option: ON  |  Turbo Building: ON  |  Ignore Gamepad Input: ON',
          why: 'Cuts extra edit confirm clicks, prevents accidental pre-edits during box fights, and stops your idle DualSense controller from stealing input focus.',
          hardwareNote: 'Keep Ignore Gamepad Input OFF only if you plug your headset into the DualSense and use its buttons in menus.',
          undo: 'Toggle any setting back anytime in Fortnite Settings.'
        },
        {
          id: 'ps_ctrl_usb',
          category: 'Controller Delay',
          inputScope: 'controller',
          title: 'CRITICAL: Switch DualSense Communication Method to Use USB Cable',
          path: 'Settings > Accessories > Controller (General) > Communication Method',
          value: 'Use USB Cable   (and Update DualSense Wireless Controller Device Software!)',
          why: 'By default, plugging a USB-C cable into PS5 ONLY charges the DualSense while STILL sending inputs over Bluetooth! Flipping Communication Method to Use USB Cable forces true wired USB data transmission with zero Bluetooth interference.',
          hardwareNote: 'Works on PS5 DualSense, DualSense Edge, and PS4 DualShock 4 v2 (CUH-ZCT2).',
          undo: 'Switch back to Use Bluetooth anytime under Accessories > Controller (General).'
        },
        {
          id: 'ps_ctrl_triggers',
          category: 'Controller Delay',
          inputScope: 'controller',
          title: 'Turn OFF Adaptive Trigger Effect Intensity & Vibration Intensity',
          path: 'Settings > Accessories > Controller (General) > Trigger Effect Intensity & Vibration Intensity',
          value: 'Trigger Effect Intensity: Off  |  Vibration Intensity: Off  |  Controller Speaker/Mic Mute cleanly',
          why: 'Adaptive triggers add heavy physical resistance to L2/R2, slowing down shots, ADS, and builds. Turning both Trigger Effects and Vibration OFF makes L2/R2 instant and stops rumble aim shake.',
          hardwareNote: 'If using a DualSense Edge, also set both physical rear trigger-stop sliders to the shortest hair-trigger position!',
          undo: 'Restore Strong/Medium/Weak vibration & trigger effects anytime for single-player games.'
        },
        {
          id: 'ps_ctrl_fn',
          category: 'Controller Delay',
          inputScope: 'controller',
          title: 'Fortnite PS5 Controller: Linear Curve, 0.00s Look Dampening & Instant Edit',
          path: 'Fortnite > Settings > Controller Options (Advanced) & Game > Building',
          value: 'Look Input Curve: Linear  |  Look Dampening Time: 0.00s  |  Deadzone: 5–8%  |  Edit Hold Time: 0.100s (or dedicated instant Edit button)',
          why: 'Eliminates artificial stick acceleration delay for raw 1:1 tracking and removes hold-to-edit delay when Edit is bound to L3, Touchpad, or a DualSense Edge back paddle.',
          hardwareNote: 'Test your deadzone in Creative — go as low as possible without drifting when thumbs are off the sticks.',
          undo: 'Restore your previous controller curve or binds anytime in Fortnite Settings.'
        },
        {
          id: 'ps_autocaptures',
          category: 'System Overhead',
          inputScope: 'all',
          title: 'Disable Trophy Auto-Captures, Challenge Clips & Mid-Game Popups',
          path: 'Settings > Captures and Broadcasts > Auto-Captures  &  Settings > Notifications',
          value: 'Save Trophy Videos: None  |  Save Trophy Screenshots: Off  |  Challenges: Off  |  Mute non-essential Popups',
          why: 'Prevents PS5 from encoding background H.264/HEVC clips to SSD mid-fight and eliminates distracting notification overlays.',
          hardwareNote: 'Also do a full PS5 Restart (not Rest Mode) before major tournaments to clear stale memory.',
          undo: 'Re-enable trophy clips or notifications anytime under Captures and Broadcasts.'
        },
        {
          id: 'ps_fn_120fps',
          category: 'Fortnite In-Game',
          inputScope: 'all',
          title: 'Fortnite PS5: Enable 120 FPS Mode & Turn OFF All Replays',
          path: 'Fortnite > Settings > Video (Graphics)  &  Game > Replays',
          value: '120 FPS Mode: ON  |  Record Replays / Large Team / Creative Replays: ALL OFF  |  Subtitles: OFF',
          why: 'Activates Fortnite\'s competitive 120 FPS rendering path on PS5 and eliminates constant background match-replay writes for noticeably cleaner endgame frames.',
          hardwareNote: 'Requires PS5 120 Hz Output set to Automatic + Performance Mode preset enabled.',
          undo: 'Toggle 120 FPS Mode or Record Replays back anytime in Fortnite Settings.'
        }
      ]
    }
  };

  let state = {
    platform: null,        // null = landing cards, 'xbox' | 'playstation'
    filter: 'all',         // 'all' | 'controller' | 'kbm' | 'Ping & Network' | '120 Hz Display'
    stepIndex: 0,
    completedView: false,
    completedIds: loadCompletedIds()
  };

  function loadCompletedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveCompletedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(state.completedIds)));
    } catch { }
  }

  function getFilteredSteps(pack, filter) {
    if (!pack) return [];
    if (filter === 'all') return pack.steps;
    if (filter === 'controller') {
      return pack.steps.filter(s => s.inputScope === 'all' || s.inputScope === 'controller');
    }
    if (filter === 'kbm') {
      return pack.steps.filter(s => s.inputScope === 'all' || s.inputScope === 'kbm');
    }
    return pack.steps.filter(s => s.category === filter);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const toast = document.getElementById('consoleToast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function render() {
    const host = document.getElementById('consoleAppRoot');
    if (!host) return;
    if (!state.platform) {
      renderLanding(host);
    } else if (state.completedView) {
      renderComplete(host);
    } else {
      renderWizard(host);
    }
  }

  function renderLanding(host) {
    const filterPills = [
      { id: 'all', label: 'All Tweaks (18 / Console)' },
      { id: 'controller', label: 'Controller Setup (14 Steps)' },
      { id: 'kbm', label: 'KBM on Console Setup (15 Steps)' },
      { id: 'Ping & Network', label: 'Ping & Network Only (5 Steps)' }
    ];

    const cardsHtml = ['xbox', 'playstation'].map(pid => {
      const pack = CONSOLE_PACKS[pid];
      const steps = getFilteredSteps(pack, state.filter);
      const done = steps.filter(s => state.completedIds.has(s.id)).length;
      const pct = steps.length > 0 ? Math.round((done / steps.length) * 100) : 0;
      const cats = Array.from(new Set(steps.map(s => s.category)));

      return `
        <article class="console-pack-card" style="--pack-accent:${pack.accent};--pack-soft:${pack.accentSoft};--pack-border:${pack.accentBorder};">
          <div class="console-card-top">
            <span class="console-eyebrow">${escapeHtml(pack.eyebrow)}</span>
            <span class="console-free-badge">FREE &bull; $0.00</span>
          </div>
          <h2>${escapeHtml(pack.title)}</h2>
          <p class="console-card-desc">${escapeHtml(pack.subtitle)}</p>

          <div class="console-cat-chips">
            ${cats.map(c => `<span class="console-chip">${escapeHtml(c)}</span>`).join('')}
          </div>

          <div class="console-progress-meta">
            <span>${done > 0 ? `&#10003; ${done} of ${steps.length} tweaks applied (${pct}%)` : `${steps.length} verified step-by-step tweaks &bull; 100% reversible`}</span>
          </div>
          ${done > 0 ? `<div class="console-mini-bar"><div class="console-mini-bar-fill" style="width:${pct}%"></div></div>` : ''}

          <div class="console-card-actions">
            <button type="button" class="btn-console-cta" data-start-pack="${pid}">
              ${done > 0 ? `&#9654; Continue ${escapeHtml(pack.name)} Tweaks (${done}/${steps.length}) &rsaquo;` : `&#10024; Get Free &mdash; Start ${escapeHtml(pack.name)} Tweaks &rsaquo;`}
            </button>
          </div>
        </article>
      `;
    }).join('');

    host.innerHTML = `
      <div class="console-filter-bar" role="group" aria-label="Filter console tweaks by playstyle">
        <span class="console-filter-label">Choose your setup:</span>
        <div class="console-filter-pills">
          ${filterPills.map(f => `
            <button type="button" class="console-filter-pill ${state.filter === f.id ? 'active' : ''}" data-filter="${escapeHtml(f.id)}">
              ${escapeHtml(f.label)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="console-pack-grid">
        ${cardsHtml}
      </div>

      <div class="console-honest-note">
        <strong>100% Free &amp; 100% Real (Zero Scams, Zero Placebo Lies):</strong> Open this page on your phone or PC right next to your TV/monitor, click <strong>Get Free</strong>, and follow each exact console menu path step-by-step. Every single tweak is real, verified on Xbox &amp; PlayStation firmware, and 100% reversible &mdash; covering Ping/NAT/QoS, KBM-on-Console polling &amp; USB tuning, DualSense/Xbox controller delay, 120 Hz display scanout, system overhead, and Fortnite 120 FPS settings.
      </div>
    `;

    host.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.getAttribute('data-filter') || 'all';
        render();
      });
    });

    host.querySelectorAll('[data-start-pack]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-start-pack');
        if (!pid || !CONSOLE_PACKS[pid]) return;
        const steps = getFilteredSteps(CONSOLE_PACKS[pid], state.filter);
        let firstPending = steps.findIndex(s => !state.completedIds.has(s.id));
        if (firstPending < 0) firstPending = 0;
        state.platform = pid;
        state.stepIndex = firstPending;
        state.completedView = false;
        showToast(`Unlocked ${CONSOLE_PACKS[pid].name} Competitive Pack ($0.00 FREE)!`);
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderWizard(host) {
    const pack = CONSOLE_PACKS[state.platform];
    const steps = getFilteredSteps(pack, state.filter);
    if (!steps.length) {
      state.platform = null;
      render();
      return;
    }

    state.stepIndex = Math.max(0, Math.min(state.stepIndex, steps.length - 1));
    const step = steps[state.stepIndex];
    const isLast = state.stepIndex >= steps.length - 1;
    const isDone = state.completedIds.has(step.id);
    const doneTotal = steps.filter(s => state.completedIds.has(s.id)).length;

    const segmentsHtml = steps.map((s, idx) => {
      const cls = idx === state.stepIndex ? 'seg current' : (state.completedIds.has(s.id) ? 'seg done' : 'seg');
      return `<button type="button" class="${cls}" data-jump="${idx}" title="Step ${idx + 1}: ${escapeHtml(s.title)}" aria-label="Jump to step ${idx + 1}"></button>`;
    }).join('');

    host.innerHTML = `
      <div class="console-wizard-wrap" style="--pack-accent:${pack.accent};--pack-soft:${pack.accentSoft};--pack-border:${pack.accentBorder};">
        <div class="console-wizard-top">
          <button type="button" class="btn btn-ghost btn-sm" id="btnBackAll">&larr; All Consoles</button>
          <div class="console-wizard-title">${escapeHtml(pack.name.toUpperCase())} GUIDED OPTIMIZER &bull; STEP ${state.stepIndex + 1} OF ${steps.length}</div>
          <div class="console-wizard-counter">&#10003; ${doneTotal}/${steps.length} Applied</div>
        </div>

        <div class="console-seg-bar">${segmentsHtml}</div>

        <article class="console-step-card">
          <div class="console-step-badges">
            <span class="console-step-cat">TWEAK ${state.stepIndex + 1} &bull; ${escapeHtml(step.category.toUpperCase())}</span>
            ${isDone ? '<span class="console-step-done">&#10003; MARKED APPLIED</span>' : ''}
          </div>

          <h2 class="console-step-heading">${escapeHtml(step.title)}</h2>

          <div class="console-info-box path-box">
            <div class="console-box-head">
              <span>&#128205; WHERE TO FIND IT ON YOUR ${escapeHtml(pack.name.toUpperCase())}</span>
              <button type="button" class="btn-copy-path" id="btnCopyPath">Copy Path</button>
            </div>
            <div class="console-path-text">${escapeHtml(step.path)}</div>
          </div>

          <div class="console-info-box value-box">
            <div class="console-box-head"><span>&#9889; SET IT TO</span></div>
            <div class="console-value-text">${escapeHtml(step.value)}</div>
          </div>

          <div class="console-why-block">
            <div class="console-mini-label">WHY THIS HELPS</div>
            <p>${escapeHtml(step.why)}</p>
          </div>

          ${step.hardwareNote ? `<div class="console-hw-note">&#8505; <strong>Pro Tip / Hardware Note:</strong> ${escapeHtml(step.hardwareNote)}</div>` : ''}
          <div class="console-undo-note">&#8634; <strong>100% Reversible:</strong> ${escapeHtml(step.undo)}</div>

          <div class="console-wizard-actions">
            <button type="button" class="btn btn-secondary" id="btnPrev" ${state.stepIndex === 0 ? 'disabled' : ''}>&larr; Previous</button>
            <div class="console-wizard-actions-right">
              <button type="button" class="btn btn-ghost" id="btnSkip">${isLast ? 'Skip &amp; Finish' : 'Skip Step &rsaquo;'}</button>
              <button type="button" class="btn-console-cta" id="btnAppliedNext">
                ${isLast ? '&#10003; Applied &mdash; Finish Guide!' : '&#10003; Applied &mdash; Next Tweak &rsaquo;'}
              </button>
            </div>
          </div>
        </article>
      </div>
    `;

    document.getElementById('btnBackAll')?.addEventListener('click', () => {
      state.platform = null;
      state.completedView = false;
      render();
    });

    document.getElementById('btnCopyPath')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(step.path);
        showToast('Copied console menu path!');
      } catch {
        showToast('Menu path ready to follow above!');
      }
    });

    host.querySelectorAll('[data-jump]').forEach(seg => {
      seg.addEventListener('click', () => {
        const idx = parseInt(seg.getAttribute('data-jump') || '0', 10);
        if (!Number.isNaN(idx)) {
          state.stepIndex = idx;
          render();
        }
      });
    });

    document.getElementById('btnPrev')?.addEventListener('click', () => {
      if (state.stepIndex > 0) {
        state.stepIndex -= 1;
        render();
      }
    });

    document.getElementById('btnSkip')?.addEventListener('click', () => {
      if (isLast) state.completedView = true;
      else state.stepIndex += 1;
      render();
    });

    document.getElementById('btnAppliedNext')?.addEventListener('click', () => {
      state.completedIds.add(step.id);
      saveCompletedIds();
      if (isLast) state.completedView = true;
      else state.stepIndex += 1;
      render();
    });
  }

  function renderComplete(host) {
    const pack = CONSOLE_PACKS[state.platform];
    const steps = getFilteredSteps(pack, state.filter);
    const done = steps.filter(s => state.completedIds.has(s.id)).length;
    const otherId = state.platform === 'xbox' ? 'playstation' : 'xbox';
    const otherPack = CONSOLE_PACKS[otherId];

    host.innerHTML = `
      <div class="console-done-card" style="--pack-accent:${pack.accent};--pack-soft:${pack.accentSoft};--pack-border:${pack.accentBorder};">
        <div class="console-done-badge">&#127942; ${escapeHtml(pack.name.toUpperCase())} OPTIMIZATION COMPLETE</div>
        <h2>You applied ${done} of ${steps.length} guided ${escapeHtml(pack.name)} tweaks!</h2>
        <p class="console-card-desc">
          Do one quick full restart of your ${escapeHtml(pack.name)} so all display, 120 Hz, HDMI, and network settings lock in cleanly, then jump into Creative or Ranked to feel the difference.
        </p>

        <div class="console-done-checklist">
          ${steps.map((s, i) => `
            <div class="console-done-item ${state.completedIds.has(s.id) ? 'is-done' : ''}">
              <span>${state.completedIds.has(s.id) ? '&#10003;' : '&circ;'}</span>
              <span><strong>${i + 1}.</strong> ${escapeHtml(s.title)}</span>
              <span class="console-done-cat">${escapeHtml(s.category)}</span>
            </div>
          `).join('')}
        </div>

        <div class="console-done-actions">
          <button type="button" class="btn btn-secondary" id="btnReviewSteps">&#8634; Review Steps</button>
          <button type="button" class="btn-console-cta" id="btnSwitchOther">&#127918; Optimize ${escapeHtml(otherPack.name)} Too &rsaquo;</button>
          <button type="button" class="btn btn-ghost" id="btnResetProgress">Reset Progress</button>
          <button type="button" class="btn btn-ghost" id="btnBackHome">&larr; Back to Consoles</button>
        </div>
      </div>
    `;

    document.getElementById('btnReviewSteps')?.addEventListener('click', () => {
      state.stepIndex = 0;
      state.completedView = false;
      render();
    });

    document.getElementById('btnSwitchOther')?.addEventListener('click', () => {
      state.platform = otherId;
      state.stepIndex = 0;
      state.completedView = false;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('btnResetProgress')?.addEventListener('click', () => {
      steps.forEach(s => state.completedIds.delete(s.id));
      saveCompletedIds();
      state.stepIndex = 0;
      state.completedView = false;
      showToast(`Cleared ${pack.name} progress.`);
      render();
    });

    document.getElementById('btnBackHome')?.addEventListener('click', () => {
      state.platform = null;
      state.completedView = false;
      render();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => {
        const open = mobileNav.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    render();
  });
})();
