# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: history.spec.ts >> History Tests >> TC15 - Booked appointment appears in history
- Location: tests/history.spec.ts:20:9

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  -  1
+ Received string     + 94

- Tokyo CURA Healthcare Center
+
+
+
+
+     
+         
+         
+             CURA Healthcare
+         
+         
+             Home
+         
+                 
+             History
+         
+         
+             Profile
+         
+         
+             Logout
+         
+             
+
+
+
+
+     
+         CURA Healthcare Service
+         We Care About Your Health
+         
+         Make Appointment
+     
+
+
+
+     
+         
+             
+                 History
+                 
+                                     No appointment.
+                     
+                             
+         
+         
+                     
+         
+             Go to Homepage
+         
+     
+
+
+
+
+     
+         
+             
+                 CURA Healthcare Service
+                 
+                 Atlanta 550 Pharr Road NE Suite 525Atlanta, GA 30305
+                 
+                      (678) 813-1KMS
+                      info@katalon.com
+                     
+                 
+                 
+                 
+                     
+                         
+                     
+                     
+                         
+                     
+                     
+                         
+                     
+                 
+                 
+                 Copyright © CURA Healthcare Service 2026
+             
+         
+     
+     
+
+
+
+
+
+
+
+
+
+
+

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    14 × locator resolved to <body>…</body>
       - unexpected value "



    
        
        
            CURA Healthcare
        
        
            Home
        
                
            History
        
        
            Profile
        
        
            Logout
        
            




    
        CURA Healthcare Service
        We Care About Your Health
        
        Make Appointment
    



    
        
            
                History
                
                                    No appointment.
                    
                            
        
        
                    
        
            Go to Homepage
        
    




    
        
            
                CURA Healthcare Service
                
                Atlanta 550 Pharr Road NE Suite 525Atlanta, GA 30305
                
                     (678) 813-1KMS
                     info@katalon.com
                    
                
                
                
                    
                        
                    
                    
                        
                    
                    
                        
                    
                
                
                Copyright © CURA Healthcare Service 2026
            
        
    
    










"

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
        - link "History" [ref=e13] [cursor=pointer]:
          - /url: history.php#history
      - listitem [ref=e14]:
        - link "Profile" [ref=e15] [cursor=pointer]:
          - /url: profile.php#profile
      - listitem [ref=e16]:
        - link "Logout" [ref=e17] [cursor=pointer]:
          - /url: authenticate.php?logout
  - banner [ref=e18]:
    - generic [ref=e19]:
      - heading "CURA Healthcare Service" [level=1] [ref=e20]
      - heading "We Care About Your Health" [level=3] [ref=e21]
      - link "Make Appointment" [ref=e22] [cursor=pointer]:
        - /url: ./index.php#appointment
  - generic [ref=e24]:
    - generic [ref=e26]:
      - heading "History" [level=2] [ref=e27]
      - separator [ref=e28]
      - paragraph [ref=e29]: No appointment.
      - separator [ref=e30]
    - paragraph [ref=e32]:
      - link "Go to Homepage" [ref=e33] [cursor=pointer]:
        - /url: https://katalon-demo-cura.herokuapp.com/
  - contentinfo [ref=e34]:
    - generic [ref=e37]:
      - heading "CURA Healthcare Service" [level=4] [ref=e38]:
        - strong [ref=e39]: CURA Healthcare Service
      - paragraph [ref=e40]:
        - text: Atlanta 550 Pharr Road NE Suite 525
        - text: Atlanta, GA 30305
      - list [ref=e41]:
        - listitem [ref=e42]:
          - generic [ref=e43]: 
          - text: (678) 813-1KMS
        - listitem [ref=e44]:
          - generic [ref=e45]: 
          - link "info@katalon.com" [ref=e46] [cursor=pointer]:
            - /url: mailto:info@katalon.com
      - list [ref=e47]:
        - listitem [ref=e48]:
          - link "" [ref=e49] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e50]: 
        - listitem [ref=e51]:
          - link "" [ref=e52] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e53]: 
        - listitem [ref=e54]:
          - link "" [ref=e55] [cursor=pointer]:
            - /url: "#"
            - generic [ref=e56]: 
      - separator [ref=e57]
      - paragraph [ref=e58]: Copyright © CURA Healthcare Service 2026
    - link "" [ref=e59] [cursor=pointer]:
      - /url: "#top"
      - generic [ref=e60]: 
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { LoginPage } from '../pages/LoginPage';
  3  | import { SidebarPage } from '../pages/SidebarPage';
  4  | import { AppointmentPage } from '../pages/AppointmentPage';
  5  | import { validUser, appointmentData } from '../utils/testData';
  6  | 
  7  | test.describe('History Tests', () => {
  8  |     test('TC14 - User can open history page', async ({ page }) => {
  9  |         const loginPage = new LoginPage(page);
  10 |         const sidebar = new SidebarPage(page);
  11 | 
  12 |         await loginPage.openHome();
  13 |         await loginPage.clickMakeAppointment();
  14 |         await loginPage.login(validUser.username, validUser.password);
  15 | 
  16 |         await sidebar.goToHistory();
  17 |         await expect(page.locator('h2')).toHaveText('History');
  18 |     });
  19 | 
  20 |     test('TC15 - Booked appointment appears in history', async ({ page }) => {
  21 |         const loginPage = new LoginPage(page);
  22 |         const sidebar = new SidebarPage(page);
  23 |         const appointmentPage = new AppointmentPage(page);
  24 | 
  25 |         await loginPage.openHome();
  26 |         await loginPage.clickMakeAppointment();
  27 |         await loginPage.login(validUser.username, validUser.password);
  28 | 
  29 |         await appointmentPage.bookAppointment({
  30 |             facility: appointmentData.facilityTokyo,
  31 |             applyReadmission: true,
  32 |             program: 'Medicaid',
  33 |             visitDate: appointmentData.visitDate,
  34 |             comment: 'History verification booking',
  35 |         });
  36 | 
  37 |         await sidebar.goToHistory();
> 38 |         await expect(page.locator('body')).toContainText('Tokyo CURA Healthcare Center');
     |                                            ^ Error: expect(locator).toContainText(expected) failed
  39 |         await expect(page.locator('body')).toContainText('History verification booking');
  40 |     });
  41 | 
  42 |     test('TC16 - History page shows no appointment message when none is present', async ({ page }) => {
  43 |         const loginPage = new LoginPage(page);
  44 |         const sidebar = new SidebarPage(page);
  45 | 
  46 |         await loginPage.openHome();
  47 |         await loginPage.clickMakeAppointment();
  48 |         await loginPage.login(validUser.username, validUser.password);
  49 | 
  50 |         await sidebar.goToHistory();
  51 |         await expect(page.locator('body')).toContainText('No appointment');
  52 |     });
  53 | });
```