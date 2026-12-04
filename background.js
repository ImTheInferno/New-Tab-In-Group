chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "new-tab-in-group") return;

  const [activeTab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!activeTab) return;

  const newTab = await chrome.tabs.create({
    windowId: activeTab.windowId,
    index: activeTab.index + 1,
    active: true
  });

  if (activeTab.groupId >= 0) {
    await chrome.tabs.group({
      tabIds: [newTab.id],
      groupId: activeTab.groupId
    });
  }
});