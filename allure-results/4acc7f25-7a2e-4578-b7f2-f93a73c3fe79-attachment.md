# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.ts >> Navigation and Session Tests >> TC20 - Unauthorized user is redirected to login when opening appointment page directly
- Location: tests/navigation.spec.ts:19:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /profile\.php#login/
Received string:  "https://katalon-demo-cura.herokuapp.com/#appointment"
Timeout: 10000ms

Call log:
  - Expect "toHaveURL" with timeout 10000ms
    14 × unexpected value "https://katalon-demo-cura.herokuapp.com/#appointment"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "" [ref=e2] [cursor=pointer]:
    - /url: "#"
    - generic [ref=e3]: 
  - navigation [ref=e4]:
    - list [ref=e5]:
      - link "" [ref=e6] [cursor=pointer]:
        - /url: "#"
        - generic [ref=e7]: 
      - listitem [ref=e8]:
        - link "CURA Healthcare" [ref=e9] [cursor=pointer]:
          - /url: ./
      - listitem [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: ./
      - listitem [ref=e12]:
        - link "Login" [ref=e13] [cursor=pointer]:
          - /url: profile.php#login
  - banner [ref=e14]:
    - generic [ref=e15]:
      - heading "CURA Healthcare Service" [level=1] [ref=e16]
      - heading "We Care About Your Health" [level=3] [ref=e17]
      - link "Make Appointment" [ref=e18] [cursor=pointer]:
        - /url: ./profile.php#login
  - contentinfo [ref=e19]:
    - generic [ref=e22]:
      - heading "CURA Healthcare Service" [level=4] [ref=e23]:
        - strong [ref=e24]: CURA Healthcare Service
      - paragraph [ref=e25]:
        - text: Atlanta 550 Pharr Road NE Suite 525
        - text: Atlanta, GA 30305
      - list [ref=e26]:
        - listitem [ref=e27]:
          - generic [ref=e28]: 
          - text: (678) 813-1KMS
        - listitem [ref=e29]:
          - generic [ref=e30]: 
          - link "info@katalon.com" [ref=e31] [cursor=pointer]:
            - /url: mailto:info@katalon.com
      - list [ref=e32]:
        - listitem [ref=e33]:
          - link "" [ref=e34] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e35]: 
        - listitem [ref=e36]:
          - link "" [ref=e37] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e38]: 
        - listitem [ref=e39]:
          - link "" [ref=e40] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e41]: 
      - separator [ref=e42]
      - paragraph [ref=e43]: Copyright © CURA Healthcare Service 2026
    - text: 
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../pages/LoginPage';
  3  | import { SidebarPage } from '../pages/SidebarPage';
  4  | import { validUser } from '../utils/testData';
  5  | 
  6  | test.describe('Navigation and Session Tests', () => {
  7  |     test('TC19 - Logout works successfully', async ({ page }) => {
  8  |         const loginPage = new LoginPage(page);
  9  |         const sidebar = new SidebarPage(page);
  10 | 
  11 |         await loginPage.openHome();
  12 |         await loginPage.clickMakeAppointment();
  13 |         await loginPage.login(validUser.username, validUser.password);
  14 | 
  15 |         await sidebar.logout();
  16 |         await expect(page.locator('#btn-make-appointment')).toBeVisible();
  17 |     });
  18 | 
  19 |     test('TC20 - Unauthorized user is redirected to login when opening appointment page directly', async ({ page }) => {
  20 |         await page.goto('/#appointment');
> 21 |         await expect(page).toHaveURL(/profile\.php#login/);
     |                            ^ Error: expect(page).toHaveURL(expected) failed
  22 |     });
  23 | });
```