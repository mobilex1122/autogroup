type AutoGroupConfig = {
    name: string,
    hosts: string[]
}



type TabToGroup = {
    tab: browser.tabs.Tab,
    group: AutoGroupConfig
}