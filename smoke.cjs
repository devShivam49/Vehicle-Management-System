const {chromium} = require('playwright-core');
(async()=>{
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(6000);
    page.on('pageerror',console.error);
    page.on('dialog',async d=>{console.log(d.message()); await d.accept()});
    await page.goto(process.argv[2] || 'http://127.0.0.1:3000');
    console.log(await page.evaluate(()=>[typeof Chart,document.querySelectorAll('canvas').length]));
    const tab = name=>page.locator('.tab-button').getByText(name,{exact:true}).click();
    await page.getByText('Vehicles',{exact:true}).first().click();
    await page.click('[onclick="showAddVehicleForm()"]');
    for (const [id,value] of Object.entries({make:'Demo',model:'Sedan',variant:'S',year:'2024',vin:'123456789ABCDEFGH',regNo:'TEST1'})) await page.fill('#'+id,value);
    await page.click('[onclick="addVehicle()"]');
    await page.waitForSelector('#vehicleTable tr');
    await page.reload();
    for(const button of await page.locator('.tab-button').all()) await button.click();
    await page.getByText('Vehicles',{exact:true}).first().click();
    await page.click('#vehicleTable button');
    await page.waitForSelector('#vehicleTable tr',{state:'detached'});
    console.log('Browser smoke passed');
  } finally {await browser.close()}
})();
