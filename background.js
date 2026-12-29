const DEFAULT_PORTS = [27121, 10043];

async function getPorts() {
  try {
    const data = await chrome.storage.sync.get({ ports: DEFAULT_PORTS });
    return data.ports;
  } catch {
    return DEFAULT_PORTS;
  }
}

async function sendToPort(port, task) {
  try {
    const resp = await fetch(`http://localhost:${port}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });
    return resp.ok;
  } catch {
    return false;
  }
}

async function handleParse(tab) {
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['parser.js'],
    });

    if (!result || result.error) {
      await setBadge('!', '#CC0000', tab.id);
      return { success: false, error: result?.error ?? 'Not a BOJ problem page' };
    }

    const ports = await getPorts();
    const results = await Promise.all(ports.map(p => sendToPort(p, result)));
    const anySuccess = results.some(Boolean);

    if (anySuccess) {
      await setBadge('✓', '#00AA00', tab.id);
    } else {
      await setBadge('✗', '#CC0000', tab.id);
    }

    return {
      success: anySuccess,
      problem: result.name,
      tests: result.tests.length,
      ports: ports.filter((_, i) => results[i]),
      error: anySuccess ? null : `Parsed OK (${result.tests.length} tests) but no listener on port ${ports.join(', ')}. Is CPH running?`,
    };
  } catch (err) {
    console.error('handleParse error:', err);
    await setBadge('!', '#CC0000', tab.id);
    return { success: false, error: err.message };
  }
}

async function setBadge(text, color, tabId) {
  await chrome.action.setBadgeText({ text, tabId });
  await chrome.action.setBadgeBackgroundColor({ color, tabId });
  setTimeout(() => chrome.action.setBadgeText({ text: '', tabId }), 3000);
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'parseAndSend') {
    chrome.tabs.query({ active: true, currentWindow: true }).then(([tab]) => {
      if (tab) handleParse(tab).then(sendResponse);
    });
    return true;
  }
  if (msg.action === 'getPorts') {
    getPorts().then(sendResponse);
    return true;
  }
  if (msg.action === 'setPorts') {
    chrome.storage.sync.set({ ports: msg.ports }).then(() => sendResponse(true));
    return true;
  }
});
