# Bug reports

Real defects found in this site on 30 December 2026. Each has a regression test that was run against the broken version first, to confirm that it fails.

## BUG-001: "Report a bug" button covers text in the current job card

| | |
| --- | --- |
| Severity | Minor |
| Priority | High. It covers the current job, the part recruiters read first. |
| Environment | Chrome on macOS, 1440 x 900 |
| Status | Fixed at common laptop widths |

**Steps**

1. Open the page at 1440 x 900.
2. Choose the work history link in the menu.
3. Read the iDreamCareer card. (All cards were visible at the time. Now, choose iDreamCareer first.)

**Expected:** all text in the card can be read.

**Actual:** the floating button sits over the first bullet, hiding the end of "Built Playwright automation coverage".

**Cause:** the button was about 154 pixels wide, but the empty margin beside the content is only 100 pixels at this width.

**Fix:** the button is now a 60-pixel icon below 1600 pixels, which fits in the margin.

**Remaining risk:** on screens narrower than about 1390 pixels there is no margin wide enough, so the smaller button can still pass over content while scrolling.

**Regression test:** `BUG-001` in [`layout.spec.js`](../../tests/layout.spec.js)

## BUG-002: coverage ring overlaps the name in the menu bar on small phones

| | |
| --- | --- |
| Severity | Minor |
| Priority | Medium |
| Environment | Chrome, 320 pixels wide |
| Status | Fixed |

**Steps**

1. Open the page at 320 pixels wide.
2. Look at the menu bar.

**Expected:** the name, the ring and the Menu button sit side by side.

**Actual:** the ring covers the last letter of "Verma".

**Cause:** the name can't wrap, and the three items need more room than the bar has.

**Fix:** the ring was hidden on small phones, then removed. A resume button took its place, and it moves into the menu when the bar is too narrow.

**Regression test:** `BUG-002` in [`layout.spec.js`](../../tests/layout.spec.js)

## BUG-003: database lab implies that it runs real queries

| | |
| --- | --- |
| Severity | Major. The page made a claim that wasn't true. |
| Priority | High |
| Environment | All browsers |
| Status | Fixed |

**Steps**

1. Open the database lab.
2. Choose a question and read the query and its results.

**Expected:** the lab says how the results are produced, as the API station does.

**Actual:** a SQL or MongoDB query is shown above a table of results, with nothing to say that the query never runs. The rows are filtered from a list in the page.

**Fix:** the lab now says that no database runs behind the page.

**Regression test:** `TC-13` in [`labs.spec.js`](../../tests/labs.spec.js)

## BUG-004: first loose bug is cut off on phones and tablets

| | |
| --- | --- |
| Severity | Minor |
| Priority | Medium |
| Environment | Chrome, 390 and 820 pixels wide |
| Status | Fixed |

**Steps**

1. Open the page on a phone.
2. Look for the Flaky Fly beside the robot.

**Expected:** the whole bug is on screen.

**Actual:** about a third of it shows at the right edge, and the report button can cover that.

**Cause:** the bug was placed from the edge of the hero picture, which is wider than a phone screen.

**Fix:** on small screens it is placed from the left edge of the screen, away from the report button.

**Regression test:** `BUG-004` in [`layout.spec.js`](../../tests/layout.spec.js)

## BUG-005: open menu is wider than the menu bar

| | |
| --- | --- |
| Severity | Cosmetic |
| Priority | Low |
| Environment | Chrome, 390 and 820 pixels wide |
| Status | Fixed |

**Steps**

1. Open the page on a tablet.
2. Open the menu.

**Expected:** the menu lines up with the bar above it.

**Actual:** the menu sticks out on both sides.

**Cause:** the bar had been given wider margins to match the page, and the menu had not.

**Fix:** both use the same margins.

**Regression test:** `BUG-005` in [`layout.spec.js`](../../tests/layout.spec.js)

## BUG-006: end of the Automation lab is hidden on laptops

| | |
| --- | --- |
| Severity | Minor |
| Priority | High. The hidden part is where the test results appear. |
| Environment | Chrome, 1408 x 762 |
| Status | Fixed |

**Steps**

1. Open the Automation lab and run the tests.
2. Scroll slowly to the next lab.

**Expected:** the whole lab can be read.

**Actual:** the next lab slides over the bottom 75 pixels before they come into view.

**Cause:** the labs stick to the top of the screen, but this one is taller than the space below the menu bar.

**Fix:** labs only stick on screens tall enough to show a whole one.

**Regression test:** `BUG-006` in [`layout.spec.js`](../../tests/layout.spec.js)

## BUG-007: bug log runs off the bottom of laptop screens

| | |
| --- | --- |
| Severity | Minor |
| Priority | Medium |
| Environment | Chrome, 1280 x 720 and 1408 x 762 |
| Status | Fixed |

**Steps**

1. Open the page at 1280 x 720.
2. Choose Bug log in the menu.

**Expected:** the whole section is on screen.

**Actual:** it is 60 pixels too tall, so the cards are cut off at the bottom.

**Cause:** the space above and below the cards was the same on every screen height.

**Fix:** on laptops, that space shrinks with the height of the screen.

**Regression test:** `BUG-007` in [`layout.spec.js`](../../tests/layout.spec.js)

## BUG-008: case study is cut off on laptop screens

| | |
| --- | --- |
| Severity | Minor |
| Priority | Medium. It is the main project on the page. |
| Environment | Chrome, 1408 x 762 |
| Status | Fixed |

**Steps**

1. Open the page at 1408 x 762.
2. Choose Projects in the menu.

**Expected:** the whole case study is on screen.

**Actual:** the row that explains what was tested is cut off at the bottom.

**Cause:** the picture kept its full height on every screen.

**Fix:** on laptops, the picture's height follows the height of the screen.

**Regression test:** `BUG-008` in [`layout.spec.js`](../../tests/layout.spec.js)
