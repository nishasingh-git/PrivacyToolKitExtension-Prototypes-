(function () {
  const trackerList = [
    "google-analytics.com",
    "googletagmanager.com",
    "doubleclick.net",
    "facebook.net",
    "facebook.com",
    "ads.yahoo.com",
    "cdn.segment.com",
    "hotjar.com",
    "mixpanel.com",
    "clarity.ms",
    "matomo.org",
    "pendo.io",
    "optimizely.com"
  ];

  function findTrackers() {
    const found = new Set();

    document.querySelectorAll('script[src], iframe[src], img[src], link[href]').forEach(el => {
      const url = el.src || el.href || '';
      trackerList.forEach(t => { if (url.includes(t)) found.add(t); });
    });

    try {
      const allCookies = document.cookie || '';
      trackerList.forEach(t => {
        if (allCookies.includes(t.split('.')[0])) found.add(t);
      });
    } catch (e) {}

    return Array.from(found);
  }

  function report() {
    const trackers = findTrackers();
    chrome.runtime.sendMessage({
      type: 'trackersFound',
      url: location.href,
      trackers: trackers
    });
    chrome.storage.local.set({
      lastScan: { url: location.href, trackers, time: Date.now() }
    });
  }

  report();

  const observer = new MutationObserver(() => {
    clearTimeout(window.__pt_scan_timer);
    window.__pt_scan_timer = setTimeout(report, 800);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
