ochrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
if (msg.type === "saveData") {
chrome.storage.sync.set(msg.data, () => sendResponse({ status: "ok" }));
return true;
}
});