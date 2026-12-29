# BOJ Companion

Chrome extension that parses [Baekjoon Online Judge](https://www.acmicpc.net/) problems and sends test cases to competitive programming tools like [CPH (Competitive Programming Helper)](https://marketplace.visualstudio.com/items?itemName=DivyanshuAgrawal.competitive-programming-helper).

Sends the same JSON format as [Competitive Companion](https://github.com/jmerle/competitive-companion), so it works with any tool that supports it.

## Supported sites

- `www.acmicpc.net/problem/*`
- `acmicpc.net/problem/*`
- `www.acmicpc.net/contest/problem/*`

## Install

1. Clone this repo (or download as ZIP)
   ```
   git clone https://github.com/martin0327/boj-companion.git
   ```
2. Open `chrome://extensions/` in Chrome
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the cloned folder
5. Navigate to any BOJ problem page and click the **B** icon

## Usage

1. Open a BOJ problem page (e.g. https://www.acmicpc.net/problem/1000)
2. Click the extension icon (blue **B**)
3. Click **Parse & Send**
4. Test cases are sent to your listening tool (CPH, etc.)

Default ports: `27121` (CPH), `10043` (Competitive Companion default). Configurable in the popup.

## License

MIT
