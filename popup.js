const meta = document.getElementById('meta');
const trackersEl = document.getElementById('trackers');
const rescanBtn = document.getElementById('rescan');

function render(data) {
  if (!data) {
    trackersEl.innerHTML = '<div class="empty">No data yet.</div>';
    meta.textContent = 'Scanning current tab for known trackers...';
    return;
  }
  const when = new Date(data.time);
  meta.textContent = `Last scan: ${when.toLocaleString()} | Page: ${data.url}`;

  if (!data.trackers || data.trackers.length === 0) {
    trackersEl.innerHTML = '<div class="empty">No known trackers detected.</div>';
    return;
  }

  const list = document.createElement('ul');
  data.trackers.forEach(t => {
    const li = document.createElement('li');
    li.className = 'tracker';
    li.textContent = t;
    list.appendChild(li);
  });
  trackersEl.innerHTML = '';
  trackersEl.appendChild(list);
}

chrome.storage.local.get(['lastScan'], res => render(res.lastScan));

rescanBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {}
    });
    setTimeout(() => {
      chrome.storage.local.get(['lastScan'], res => render(res.lastScan));
    }, 800);
  }
});
