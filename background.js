chrome.runtime.onInstalled.addListener(() => {
  console.log('Privacy Toolkit installed (prototype)');
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log('BG received message', msg, 'from', sender?.tab?.url);
  sendResponse({ received: true });
});
