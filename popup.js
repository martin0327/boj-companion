const parseBtn = document.getElementById('parse');
const statusDiv = document.getElementById('status');
const portsInput = document.getElementById('ports');

chrome.runtime.sendMessage({ action: 'getPorts' }, (ports) => {
  if (ports) portsInput.value = ports.join(', ');
});

portsInput.addEventListener('change', () => {
  const ports = portsInput.value
    .split(',')
    .map(s => parseInt(s.trim()))
    .filter(n => n > 0 && n < 65536);
  if (ports.length > 0) {
    chrome.runtime.sendMessage({ action: 'setPorts', ports });
  }
});

parseBtn.addEventListener('click', () => {
  parseBtn.disabled = true;
  parseBtn.textContent = 'Parsing...';
  statusDiv.className = '';
  statusDiv.style.display = 'none';

  chrome.runtime.sendMessage({ action: 'parseAndSend' }, (result) => {
    parseBtn.disabled = false;
    parseBtn.textContent = 'Parse & Send';

    if (!result) {
      showStatus('err', 'No response — is this a BOJ problem page?');
      return;
    }
    if (result.success) {
      showStatus('ok', `${result.problem} — ${result.tests} test(s) sent to port ${result.ports.join(', ')}`);
    } else {
      showStatus('err', result.error || 'Failed to send. Is your tool running?');
    }
  });
});

function showStatus(cls, text) {
  statusDiv.className = cls;
  statusDiv.textContent = text;
}
