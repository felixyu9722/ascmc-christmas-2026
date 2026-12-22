(function () {
  "use strict";

  const LANG_KEY = "ascmc_xmas2026_lang";
  const listeners = [];

  const DICT = {
    en: {
      // Document titles
      "title.index": "2026 Christmas Celebration · Alor Setar Chinese Methodist Church (ASCMC)",
      "title.choir": "2026 Christmas Choir Sheet Music (Large Print · A4) · ASCMC",
      "title.qr": "Printable A4 QR Code Poster · ASCMC Christmas 2026",

      // Navbar
      "brand.short": "2026 Christmas",
      "nav.offering.full": "Offering",
      "nav.offering.short": "Give",
      "nav.home": "Home",
      "nav.choir.pre": "",
      "nav.choir.main": "Choir",
      "nav.choir.extra": " Sheets",
      "theme.light": "Day",
      "theme.dark": "Night",
      "theme.snow": "Snow",
      "lang.switchLabel": "Switch to Chinese",
      "lang.btnText": "中",

      // Hero
      "hero.hint": "Tap to Light ✨",
      "hero.statusDefault": "Tap the Christmas tree on the left for 5 festive lighting & blessing modes",
      "hero.statusActive": "Current lights: {name} (tap tree again to switch)",
      "hero.hintCount": "Switch ({n}/5)",
      "sound.on": "Chime On",
      "sound.off": "Muted",
      "hero.title": "Joy to the World · Merry Christmas",
      "hero.org": "Alor Setar Chinese Methodist Church (ASCMC)",
      "hero.orgYear": "Christmas 2026",
      "hero.verse": "“Glory to God in the highest, and on earth peace to men on whom His favor rests.” (Luke 2:14)",

      // Countdown 12/25 11:00 AM
      "cd.label": "Countdown to Dec 25, 2026 (Fri) 11:00 AM Christmas Thanksgiving Service",
      "cd.done": "Joy to the World! 2026 Christmas Service · Peace Be With You",
      "cd.days": "Days",
      "cd.hours": "Hours",
      "cd.mins": "Mins",
      "cd.secs": "Secs",

      // Dec 25 Service Card
      "svc.badge": "CHRISTMAS SERVICE · YOU'RE INVITED",
      "svc.date": "Fri, Dec 25, 2026 · ",
      "svc.time": "11:00 AM",
      "svc.title": "Christmas Thanksgiving Service",
      "svc.desc": "Join our church family and friends as we give thanks and celebrate the birth of Christ!",
      "svc.mapBtn": "Church Directions",
      "svc.calBtn": "Add Dec 25 to Calendar",

      // Aman Central Caroling Card
      "ev.badge": "JOYFUL CHRISTMAS CAROLS · OUTREACH",
      "ev.title": "Aman Central Choir Caroling",
      "ev.cdPrefix": "Starting in {d}d {h}h {m}m",
      "ev.cdLive": "🎶 Happening now at Aman Central Atrium! Come listen & sing along",
      "ev.cdDone": "Thank you for joining us! Glory to God in the highest 🎶",
      "ev.date": "Wednesday, Dec 23, 2026",
      "ev.time": "8:00 PM",
      "ev.loc": "Aman Central · Central Atrium Stage",
      "ev.note": "Bring your family & friends to listen, or open our large-print choir sheet to sing along!",
      "ev.sheetsBtn": "View 4 Choir Songs →",
      "ev.mapBtn": "Aman Central Map",
      "ev.calBtn": "Add to Calendar",

      // Offering Card
      "off.badge": "LOVE OFFERING · TITHES & GIVING",
      "off.title": "Support Church & Christmas Ministry",
      "off.verse": "“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.” (2 Cor 9:7)",
      "off.desc": "If you feel led to support our church ministry, scan the DuitNow QR code or transfer via bank:",
      "off.bankLabel": "Bank",
      "off.acctLabel": "Account",
      "off.nameLabel": "Name",
      "off.dnLabel": "DuitNow",
      "off.copy": "Copy",
      "off.copied": "Copied ✓",
      "off.saveBtn": "Save QR to Photos",

      // Church Map
      "map.title": "Visit Us This Christmas",
      "map.org": "Alor Setar Chinese Methodist Church (ASCMC)",
      "map.addr1": "Methodist Church in Malaysia · Chinese Annual Conference · Northern District",
      "map.addr2": "36-A, Lebuhraya Darul Aman (Jalan Kanchut), 05100 Alor Setar, Kedah, Malaysia",
      "map.btn": "Open in Google Maps",

      // Footer
      "footer.blessing": "May the peace and joy of Christ’s birth fill you and your family!",
      "footer.copy": "Alor Setar Chinese Methodist Church (ASCMC) · Christmas 2026 Public Page · Tap blank space or tree for festive sparkles",
      "footer.choirCopy": "Alor Setar Chinese Methodist Church (ASCMC) · 2026 Christmas Choir Public Sheet Book",

      // Tree modes
      "tree.0.name": "Warm Gold · Star of Bethlehem",
      "tree.0.blessing": "✦ Peace & Joy · Emmanuel ✦",
      "tree.1.name": "Festive Rainbow · Joy to the World",
      "tree.1.blessing": "🎄 Merry Christmas & Hope 🎄",
      "tree.2.name": "Gentle Snowfall · Silent Night",
      "tree.2.blessing": "❄️ Sleep in Heavenly Peace ❄️",
      "tree.3.name": "Choir Notes · Angels We Have Heard",
      "tree.3.blessing": "♪ Glory to God in the Highest ♪",
      "tree.4.name": "Radiant Cross · His Love Endures",
      "tree.4.blessing": "✝ May God's Grace Be With You ✝",

      // Choir Page
      "choir.tabScore": "Edited Sheet Music (A4 Print)",
      "choir.tabLyrics": "Large-Print Lyrics (Sing-Along)",
      "choir.qrBtn": "Print QR Poster",
      "choir.printBtn": "Print / Save A4 PDF",
      "choir.jump": "Jump to:",
      "choir.j1": "1. Silent Night",
      "choir.j2": "2. Hark! the Herald",
      "choir.j3": "3. Joy to the World",
      "choir.j4": "4. O Holy Night",
      "choir.tip": "Tip: Each song keeps its authentic notation with only the selected verses. Click “Print / Save A4 PDF” for clean full-page A4 printing.",
      "choir.brandBar": "ASCMC · 2026 Christmas Choir",
      "choir.p1": "Hymnal #70 ｜ Song 1 of 4",
      "choir.p2": "Hymnal #77 ｜ Song 2 of 4",
      "choir.p3": "Hymnal #69 ｜ Song 3 of 4",
      "choir.p4a": "Song 4 of 4 (Page 1/2) ｜ Bb Major",
      "choir.p4b": "Song 4 of 4 (Page 2/2) ｜ Bb Major",
      "choir.ord1": "Order: ① Chinese v.1 → ② English v.1 → ③ Chinese v.3",
      "choir.ord2": "Order: ① Chinese v.1 → ② English v.1 → ③ Chinese v.4 → ④ Scripture",
      "choir.ord3": "Order: ① Chinese v.1 → ② English v.1 → ③ Chinese v.4",
      "choir.ord4": "Order: ① English v.1 (Full) → ② Repeat English v.1 (Full)",
      "choir.repeatNote": "Repeat complete Verse 1 from the beginning (2 times total)",
      "choir.scLabel": "Closing Scripture after Song 2 (Luke 2:14)",
      "choir.qrTitle": "Scan to open Christmas page & choir sheets",
      "choir.qrLink": "Open / Print A4 QR Poster (Ready to Post) →",

      // QR Poster Page
      "qr.back": "← Back to Choir Sheets",
      "qr.tip": "A4 Portrait Poster · Ready to print & post on church door or noticeboard",
      "qr.printBtn": "Print A4 Poster",
      "qr.org": "Alor Setar Chinese Methodist Church (ASCMC)",
      "qr.title": "Christmas 2026\nOnline Hub & Choir Sheets",
      "qr.sub": "Scan to view the Christmas page, large-print sheets & sing-along lyrics",
      "qr.scanTip": "Open Camera or WeChat to Scan"
    }
  };

  function getLang() {
    try {
      return sessionStorage.getItem(LANG_KEY) === "en" ? "en" : "zh";
    } catch (e) {
      return "zh";
    }
  }

  // Save original Chinese text/html/title once before translating
  const origCache = new WeakMap();
  const origTitle = document.title;

  function cacheOriginal(el) {
    if (!origCache.has(el)) {
      origCache.set(el, {
        text: el.textContent,
        html: el.innerHTML
      });
    }
    return origCache.get(el);
  }

  function t(key, fallback) {
    const lang = getLang();
    if (lang === "en" && DICT.en[key]) return DICT.en[key];
    return fallback !== undefined ? fallback : key;
  }

  function applyLang(lang, persist) {
    const safe = lang === "en" ? "en" : "zh";
    document.documentElement.setAttribute("data-lang", safe);
    document.documentElement.setAttribute("lang", safe === "en" ? "en" : "zh-Hans");

    if (persist) {
      try { sessionStorage.setItem(LANG_KEY, safe); } catch (e) {}
    }

    // Document title
    const titleKey = document.documentElement.getAttribute("data-title-i18n");
    if (titleKey) {
      document.title = safe === "en" && DICT.en[titleKey] ? DICT.en[titleKey] : origTitle;
    }

    // Text nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const orig = cacheOriginal(el);
      const k = el.getAttribute("data-i18n");
      if (safe === "en" && DICT.en[k]) {
        el.textContent = DICT.en[k];
      } else {
        el.textContent = orig.text;
      }
    });

    // Multi-line HTML nodes (preserving <br />)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const orig = cacheOriginal(el);
      const k = el.getAttribute("data-i18n-html");
      if (safe === "en" && DICT.en[k]) {
        el.innerHTML = DICT.en[k].replace(/\n/g, "<br />");
      } else {
        el.innerHTML = orig.html;
      }
    });

    // Update toggle buttons
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = safe === "en" ? "中" : "EN";
      btn.setAttribute("aria-label", safe === "en" ? "切换为中文" : "Switch to English");
      btn.setAttribute("title", safe === "en" ? "切换为中文" : "Switch to English");
    });

    listeners.forEach((fn) => fn(safe));
  }

  window.ASCMC_I18N = {
    getLang,
    t,
    applyLang,
    onChange(fn) { listeners.push(fn); }
  };

  function init() {
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(getLang() === "en" ? "zh" : "en", true);
      });
    });
    applyLang(getLang(), false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
