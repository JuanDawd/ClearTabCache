chrome.action.onClicked.addListener(async () => {
	// Get the active tab
	const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
	if (!tab?.url) return

	const origin = new URL(tab.url).origin

	try {
		// Clear browsing data for the current origin
		await chrome.browsingData.remove(
			{
				origins: [origin],
			},
			{
				cacheStorage: true,
				cookies: true,
				fileSystems: true,
				indexedDB: true,
				localStorage: true,
				serviceWorkers: true,
				webSQL: true,
			},
		)

		// Set badge text and color
		chrome.action.setBadgeText({ text: '✓' })
		chrome.action.setBadgeBackgroundColor({ color: '#0f0' })

		// Remove badge after 700ms
		setTimeout(() => {
			chrome.action.setBadgeText({ text: '' })
		}, 700)

		// Reload the tab (bypassing cache optional)
		chrome.tabs.reload(tab.id, { bypassCache: false })
	} catch (error) {
		console.error('Failed to clear browsing data:', error)
	}
})
