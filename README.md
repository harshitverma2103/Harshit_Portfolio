# Harshit Verma: QA portfolio

[![Playwright tests](https://github.com/harshitverma2103/Harshit_Portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/harshitverma2103/Harshit_Portfolio/actions/workflows/tests.yml)

**Live site: https://harshitqaverse.vercel.app**

My portfolio site, tested the way I would test a product.

- [Test plan](docs/qa/test-plan.md): risks, scope and approach
- [Test cases](docs/qa/test-cases.md): 31 automated, 4 manual
- [Bug reports](docs/qa/bug-reports.md): real defects found in this site
- [Flaky test](docs/qa/flaky-test.md): how I found the cause and fixed it
- [Playwright tests](tests): desktop Chromium and mobile WebKit

## Run it

```sh
npm install
npm run dev
```

## Test it

```sh
npx playwright install chromium webkit
npm test
```

The contact form's service is mocked, so tests never send a real message. To test a deployed site instead of the local code:

```sh
BASE_URL=https://harshitqaverse.vercel.app npm test
```

GitHub Actions runs the suite on every pull request and every push to `main`, and every night against the live site.

Built with React, Vite and three.js.
