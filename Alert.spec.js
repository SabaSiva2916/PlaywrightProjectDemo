Alert:

test("launchBrowser",async()=>{
    const browser = await chromium.launch()
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")

    page.on("dialog", async(alert)=>{
        console.log(alert.message())
        await alert.accept()
    })
    
    const btnCLick=page.locator("//button[@name='proceed']");
    await btnCLick.click();

    


    await page.waitForTimeout(2000)
    
})

import test from '@playwright/test';

test("Launch", async ({ page }) => {
    const context = page.context()
    await page.goto("https://www.omrbranch.com/softwaretestingtraininginchennaiomr")
    await page.setViewportSize({ width: 2000, height: 1000 })

    page.on("dialog", async (alert) => {
        const msg = alert.message();
        console.log("Alert Msg", msg);

        if (msg.includes("Tue Aug")) {
            await alert.accept()
        }

        if (msg.includes("Future date is ")) {
            await alert.dismiss()

        }
        if (msg == "Please enter your past date:") {
            await alert.accept("Ram ")
        }


    })


    const btnLogin = page.locator("//button[text()='Click to see current date']")
    await btnLogin.click()



    const textOK = page.locator("//h6[contains(text(),'You pressed ok')]")
    console.log("Accept Alert Msg  ", await textOK.textContent());


    const confirm = page.locator("//button[text()='Double click to see future date']")
    await confirm.dblclick()


    const cancelText = page.locator("//h6[text()='Wooh! You Pressed Cancel!']")
    console.log("Cancel Alert Msg   ", await cancelText.textContent());

    const prompt = page.locator("//button[text()='Right click to enter past date']")
    await prompt.click({button:"right"})

    const promptText = page.locator("//h6[contains(text(),'You entered')]")
    console.log("Prompt Alert    ", await promptText.textContent());




    await page.waitForTimeout(20000)



});

-------------------------------------------------------------------------------------------
Handle Auth
---------------
Authentication box:
------------------

1.pass credentials in url:
-------------------------------
url: https://omrbranch.com/api/documentation

syntax:
--------
https://username:password@url

username=ramkumar@pssuat.com
password=Welcome123

Eg:
------
https://ramkumar@pssuat.com:Welcome123@omrbranch.com/api/documentation



