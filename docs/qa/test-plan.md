# Test plan: portfolio website

## Purpose

This site has one job: let a recruiter judge my work and contact me. The plan puts testing effort where a failure would stop that from happening.

## Risks, highest first

| Risk | What it would cost | How it is covered |
| --- | --- | --- |
| The site is down | Nobody sees anything | Nightly run against the live address |
| A contact message is lost without warning | A missed interview | TC-05 to TC-10 |
| The resume or a repository link is dead | Claims can't be checked | TC-04 |
| The page breaks on a phone | The visitor leaves | TC-14, and every test also runs in a mobile browser |
| Someone can't use it with assistive technology | A visitor is shut out | TC-15, plus manual keyboard checks |
| The page claims something it doesn't do | Lost trust | TC-13, plus review of every text change |

## In scope

- Navigation, content order, resume and repository links
- Contact form, including validation, failure and double submission
- The automation, API and database labs
- Layout from 320 to 1440 pixels wide
- Automated accessibility checks

## Out of scope

- Delivery of email by Web3Forms. It is a third-party service, so its responses are mocked and no test sends a real message.
- LinkedIn, X and Instagram links. These sites block automated requests, so they are checked by hand (MC-01).
- Load testing. The site is static and served from a CDN.

## Approach

| Level | Tool | When |
| --- | --- | --- |
| Static checks | ESLint | Every pull request and every push to `main` |
| End to end | Playwright in desktop Chromium and mobile WebKit | Every pull request and every push to `main` |
| Accessibility | axe, run through Playwright | With the end-to-end tests |
| Live site | The same Playwright suite | Nightly, against https://harshitqaverse.vercel.app |
| Exploratory | By hand, on a real phone and a desktop | Before a redesign goes live |

Tests wait for conditions, never for a fixed time. Every fixed bug gets a regression test that was seen failing before the fix.

## Entry and exit

Testing starts when the build passes. A change is ready to merge when:

- every automated test passes on both browsers
- no blocker or major bug is open
- new text has been checked against the resume

## Known limits

- WebKit on Linux is close to Safari on an iPhone, but not the same.
- Automated checks find only part of all accessibility problems.
- Firefox is not covered.
- Most tests run with reduced motion. The [flaky test write-up](flaky-test.md) explains why.

## Related documents

- [Test cases](test-cases.md)
- [Bug reports](bug-reports.md)
- [Flaky test](flaky-test.md)
