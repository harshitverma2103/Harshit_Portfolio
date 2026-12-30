# Flaky test: three failures that weren't bugs

## What happened

The first full run of this suite had nine failures. Six were expected: three known bugs, each failing in two browsers. The other three were not:

- the menu link test (TC-01)
- the contact form's network error (TC-08)
- the bug report dialog (TC-10)

All three failed only in desktop Chromium, and the run took more than two minutes.

## Investigation

These tests cover unrelated features, so one shared cause was more likely than three new bugs. All three pages load the same thing on desktop and not on a phone: the 3D hero scene.

Headless browsers have no graphics card, so the CPU has to draw that scene. I ran the same tests two ways on a 6-core Mac:

| | 3D scene on, 1 worker | Reduced motion, parallel workers |
| --- | --- | --- |
| Tests run | 4 | 12 (each test 3 times) |
| Passed | 4 | 12 |
| Total time | 32 s | 5 s |
| CPU in use | about 3.6 cores | about 2.5 cores |

With one worker, the tests passed but were slow. A single page needed more than half of the CPU, so several at once starved each other until clicks and checks timed out.

## Fix

- The suite asks for reduced motion by default. The site already respects that setting and shows a picture instead of the scene.
- TC-16 turns motion back on and checks that the scene starts on desktop and stays off on phones. It runs alone, after every other test, so it has the CPU to itself.

Longer timeouts or more retries would have hidden the problem and kept the suite slow.

## What it cost

Most tests no longer run with animation on, so a bug that appears only while something is moving could be missed. The manual pass before a redesign covers that.

It also raises a question about the product: a visitor whose computer has no graphics acceleration would feel the same load.
