// 0 = OFF, 1 = DARK, 2 = BLUR
let tabMode = {};

async function applyMode(tabId, mode) {
  // Remove both CSS first (safe cleanup)
  try { await browser.tabs.removeCSS(tabId, { file: "styles.css" }); } catch (e) {}
  try { await browser.tabs.removeCSS(tabId, { file: "blur.css" }); } catch (e) {}

  if (mode === 1) {
    await browser.tabs.insertCSS(tabId, { file: "styles.css" });
  } else if (mode === 2) {
    await browser.tabs.insertCSS(tabId, { file: "blur.css" });
  }
}

browser.browserAction.onClicked.addListener(async (tab) => {
  const tabId = tab.id;

  const current = tabMode[tabId] ?? 0;
  const next = (current + 1) % 3; // OFF -> DARK -> BLUR -> OFF

  tabMode[tabId] = next;
  await applyMode(tabId, next);
});

// Cleanup state when tab closes
browser.tabs.onRemoved.addListener((tabId) => {
  delete tabMode[tabId];
});
