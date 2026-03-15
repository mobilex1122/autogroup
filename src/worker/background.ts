import { WatchedProtocols } from "./constants";


console.log("TEST")



const tempGroupConfig: AutoGroupConfig[] = [
    { name: "MDN", hosts: ["developer.mozilla.org"] },
    { name: "BUN", hosts: ["bun.com"] },
]





async function moveToGroup(tap: browser.tabs.Tab, cfg: AutoGroupConfig) {
    let group = await browser.tabGroups.query({ title: cfg.name })
    if (tap.id) {
        var g = await browser.tabs.group({ groupId: group[0]?.id, tabIds: [tap.id] })
        if (group.length == 0) {
            await browser.tabGroups.update(g, { title: cfg.name })
        }
    }
}

function matchWithGroup(tab: browser.tabs.Tab):AutoGroupConfig | undefined { 
    if (!tab.url) return;
    const url = new URL(tab.url);
    if (!WatchedProtocols.includes(url.protocol)) return;
    return tempGroupConfig.find((ag) => ag.hosts.includes(url.host))
}

async function isInAutoGroup(tab: browser.tabs.Tab):Promise<boolean> {
    if (!tab.groupId || tab.groupId == -1) return false; 
    if (!tab.url) return false;
    try {
        let group = await browser.tabGroups.get(tab.groupId)
        return tempGroupConfig.findIndex(g => g.name == group.title) != -1;
    } catch (e) {
        return false;
    }
}

/*
async function getTabsToGroup(tabs: browser.tabs.Tab[]): Promise<TabToGroup[]> {
    var toGroupTabs:TabToGroup[] = [];
    for (let index = 0; index < tabs.length; index++) {
        const tab = tabs[index];
        if (!tab || !tab.url || !tab.id) continue;
        if (await isInAutoGroup(tab)) console;
        const groupConfig = matchWithGroup(tab)

        if (groupConfig) {
            toGroupTabs.push({tab,group: groupConfig})
        }
        
    }
    return toGroupTabs;
}
*/



browser.tabs.onUpdated.addListener(async (id,change,tab) => {
    if (!tab.id) return;
    if (await isInAutoGroup(tab)) {
        const group = matchWithGroup(tab);
        if (!group) {
            await browser.tabs.ungroup([tab.id])
        }
    } else {
        const group = matchWithGroup(tab);
        if (group) {
            moveToGroup(tab,group);
        }
    }
},{properties: ["url"]})