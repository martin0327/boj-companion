(() => {
  const url = window.location.href;

  const titleEl = document.querySelector('#problem_title');
  if (!titleEl) return { error: 'Not a BOJ problem page' };

  const problemNum = url.match(/\/problem\/(\d+)/)?.[1] ?? '';
  const name = problemNum
    ? `${problemNum}번: ${titleEl.textContent.trim()}`
    : titleEl.textContent.trim();

  const infoCells = document.querySelectorAll('#problem-info > tbody > tr > td');
  let timeLimit = 2000;
  let memoryLimit = 256;

  if (infoCells.length >= 2) {
    const timeText = infoCells[0].textContent.trim();
    const timeMatch = timeText.match(/([\d.]+)\s*초/);
    if (timeMatch) timeLimit = Math.round(parseFloat(timeMatch[1]) * 1000);

    const memText = infoCells[1].textContent.trim();
    const memMatch = memText.match(/(\d+)\s*MB/i);
    if (memMatch) memoryLimit = parseInt(memMatch[1]);
  }

  const tests = [];
  let i = 1;
  while (true) {
    const inputEl = document.querySelector(`#sample-input-${i}`);
    const outputEl = document.querySelector(`#sample-output-${i}`);
    if (!inputEl) break;
    tests.push({
      input: inputEl.textContent,
      output: outputEl ? outputEl.textContent : '',
    });
    i++;
  }

  const group = url.includes('/contest/')
    ? 'Baekjoon Online Judge - Contest'
    : 'Baekjoon Online Judge';

  return {
    name,
    group,
    url,
    interactive: false,
    memoryLimit,
    timeLimit,
    tests,
    testType: 'single',
    input: { type: 'stdin' },
    output: { type: 'stdout' },
    languages: {
      java: { mainClass: 'Main', taskClass: `P${problemNum}` },
    },
    batch: { id: crypto.randomUUID(), size: 1 },
  };
})();
