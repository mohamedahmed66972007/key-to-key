let pairContainer = document.getElementById("pairs");
let excludedSites = [];


chrome.storage.sync.get(["templates", "activeTemplate", "excludedSites"], (data) => {
templates = data.templates || {};
excludedSites = data.excludedSites || [];


const active = data.activeTemplate;


for (const t in templates) {
let opt = document.createElement("option");
opt.value = t;
opt.textContent = t;
activeSelect.appendChild(opt);
}
if (active) activeSelect.value = active;


excludedSites.forEach(site => addSiteRow(site));
});


addBtn.onclick = () => addMappingRow();


function addMappingRow(from = "", to = "") {
let div = document.createElement("div");
div.className = "pair";
div.innerHTML = `
<input placeholder="From key" class="from" value="${from}" /> →
<input placeholder="To key" class="to" value="${to}" />
`;
pairContainer.appendChild(div);
}


saveBtn.onclick = () => {
let name = document.getElementById("templateName").value;
if (!name) return;


let pairs = pairContainer.querySelectorAll(".pair");
let result = {};


pairs.forEach(p => {
let from = p.querySelector(".from").value.toLowerCase();
let to = p.querySelector(".to").value.toLowerCase();
if (from && to) result[from] = to;
});


templates[name] = result;


chrome.runtime.sendMessage({ type: "saveData", data: { templates } }, () => alert("Template saved!"));
};


applyBtn.onclick = () => {
let sel = activeSelect.value;
chrome.runtime.sendMessage({ type: "saveData", data: { activeTemplate: sel } }, () => alert("Applied!"));
};


function addSiteRow(url = "") {
let div = document.createElement("div");
div.className = "site";
div.innerHTML = `<input class="siteInput" placeholder="example.com" value="${url}" />`;
siteContainer.appendChild(div);
}


addSiteBtn.onclick = () => addSiteRow();


saveSitesBtn.onclick = () => {
let siteInputs = document.querySelectorAll(".siteInput");
excludedSites = [];


siteInputs.forEach(s => {
if (s.value.trim()) excludedSites.push(s.value.trim());
});


chrome.runtime.sendMessage({ type: "saveData", data: { excludedSites } }, () => alert("Sites saved!"));
};