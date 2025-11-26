let activeTemplate = null;
let templates = {};
let excludedSites = [];


chrome.storage.sync.get(["templates", "activeTemplate", "excludedSites"], (data) => {
templates = data.templates || {};
activeTemplate = data.activeTemplate || null;
excludedSites = data.excludedSites || [];
});


function siteIsExcluded() {
return excludedSites.some(site => window.location.href.includes(site));
}


window.addEventListener("keydown", (e) => {
if (!activeTemplate) return;
if (siteIsExcluded()) return;


const map = templates[activeTemplate];
if (!map) return;


const fromKey = e.key.toLowerCase();
if (map[fromKey]) {
e.preventDefault();
const toKey = map[fromKey];


const newEvent = new KeyboardEvent("keydown", {
key: toKey,
bubbles: true,
cancelable: true
});


document.dispatchEvent(newEvent);
}
});