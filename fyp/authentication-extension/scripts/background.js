// toggle if the extension is on or off by clicking the extension icon
chrome.action.onClicked.addListener((tab) => {
  chrome.storage.local.get(['enabled'], (result) => {
    const isEnabled = result.enabled !== undefined ? result.enabled : true;
    chrome.storage.local.set({ enabled: !isEnabled }, () => {
      chrome.action.setIcon({
        path: !isEnabled ? {
          "16": "images/icon-16.png",
          "32": "images/icon-32.png",
          "48": "images/icon-48.png",
          "128": "images/icon-128.png"
        } : {
          "16": "images/icon-disabled-16.png",
          "32": "images/icon-disabled-32.png",
          "48": "images/icon-disabled-48.png",
          "128": "images/icon-disabled-128.png"
        }
      });
      chrome.tabs.reload(tab.id);
    });
  });
});
