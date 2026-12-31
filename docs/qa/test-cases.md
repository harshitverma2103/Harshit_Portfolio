# Test cases

TC cases are automated in [`tests/`](../../tests) and run in desktop Chromium and mobile WebKit. MC cases are done by hand.

## Automated

| ID | Priority | Steps | Expected result |
| --- | --- | --- | --- |
| TC-01 | High | Open the page and follow every menu link's target | The headline is shown and every target exists |
| TC-02 | High | Read the hero | It states role, years of experience and notice period |
| TC-03 | Medium | Compare the menu with the page | Sections appear in the same order as the menu |
| TC-04 | High | Request the resume and each project repository | Each responds with status 200 |
| TC-05 | High | Fill in the form with valid details and send | One request is sent, a thank-you appears, the form clears |
| TC-06 | High | Send the form empty | Nothing is sent and Name is marked as required |
| TC-07 | Medium | Send with `recruiter.example.com` as the email | Nothing is sent and Email is marked as invalid |
| TC-08 | High | Send while the service rejects the message, then while the network is down | An error appears and the visitor's text is kept |
| TC-09 | Medium | Submit twice in the same instant | One request is sent |
| TC-10 | Low | File a bug report from the floating button | The dialog closes and the report fills the message field |
| TC-11 | Medium | Press "Run the tests" in the automation lab | 6 of 6 checks pass |
| TC-12 | Medium | Send each request in the API station | Status 200, 200, 404 and 201, with every assertion passing |
| TC-13 | Medium | Read the database lab | It says that no database runs behind the page |
| TC-14 | High | Open the page at 320, 390, 820 and 1440 pixels wide | No sideways scrolling |
| TC-15 | High | Run axe on the page | No violations |
| TC-16 | Low | Open the page with motion allowed | The 3D scene starts on desktop and stays off on phones |
| TC-17 | Low | Visit every section | The menu marks the section on screen |
| TC-18 | Medium | Open the hero at 390, 820, 1024 and 1440 pixels wide | Text above the robot on phones, text left and robot right from tablets up, and the loose bug is on screen and clear of the About Me button |
| TC-19 | High | Look for the resume in the menu bar at 390, 820 and 1440 pixels wide | It is in the bar, or in the menu on phones, and links to the resume |
| TC-20 | Medium | Open the menu on a phone held sideways | Every link can be reached |
| TC-21 | Medium | Choose Skills in the menu on common laptop sizes | The heading and the whole board fit on one screen |
| TC-22 | High | Open the work history | The companies show, with no job card |
| TC-23 | High | Choose one company, then another | Only the chosen company's card shows |
| TC-24 | Medium | Choose the same company again, or use the close button, by mouse and keyboard | The card closes and keyboard focus returns to the company |
| TC-25 | High | Run axe with a job card open | No violations |
| TC-26 | Medium | Choose Experience in the menu on a laptop | The work history fills one screen, and does so again after a company is opened and closed |
| TC-27 | Medium | On a laptop, choose each company in turn, then go back through them | Every company stays clickable, the details cover nothing and the page does not move |
| TC-28 | Low | Compare the section headings and labels | Every heading is one size, and each section carries its menu name |
| TC-29 | Medium | Use each menu link on a laptop | The section label lands just below the menu bar |
| TC-30 | Medium | Share the link | It has a title, a description and a picture |
| TC-31 | High | Open the page on a laptop and do not scroll | Role, skills, resume link and four results are all on the first screen, and nothing overlaps |
| TC-32 | Medium | Choose About Me in the hero | The About me section comes on screen |
| TC-33 | Low | Point at the resume button in the menu bar with a mouse | It moves down, not up |
| TC-34 | High | Read the results under the work history | Each one sits under the company, role and dates it came from |
| TC-35 | Medium | Scroll to the results on common laptop sizes | The heading and every result fit on one screen |

## Manual

| ID | Priority | Steps | Expected result |
| --- | --- | --- | --- |
| MC-01 | Medium | Open each social link while logged out | The right public profile opens |
| MC-02 | High | Use the page with only a keyboard | Everything can be reached and focus is always visible |
| MC-03 | Medium | Turn on "reduce motion" and reload | Nothing moves by itself and the journey is still readable |
| MC-04 | High | Send one real message from the live site | It arrives in the inbox |
