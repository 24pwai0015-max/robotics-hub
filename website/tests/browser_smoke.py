from playwright.sync_api import sync_playwright
import os
base=os.environ.get('BASE_URL','http://127.0.0.1:3100').rstrip('/')
routes=['/','/learning-lab','/projects','/journey','/system','/architecture','/builder','/connect']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,headless=True)
 errors=[]
 for w,h in [(1440,900),(390,844),(320,800)]:
  context=browser.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
  page=context.new_page()
  page.on('pageerror',lambda e: errors.append(str(e)))
  for path in routes:
   response=page.goto(base+path,wait_until='networkidle')
   assert response.status==200,(path,response.status)
   assert page.locator('h1').count()==1,path
   sizes=page.evaluate('({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})')
   assert sizes['scroll'] <= sizes['width']+1,(path,w,sizes)
   assert page.locator('nav a[aria-current="page"]').count()==1,path
  page.goto(base+'/learning-lab')
  for index,value in enumerate(('1.82','4.00','0.91','3.64')):
   page.select_option('#network',str(index))
   assert page.locator('dd[aria-live="polite"]').inner_text()==value+' mA'
  assert page.evaluate("getComputedStyle(document.documentElement).scrollBehavior")=='auto'
  page.goto(base+'/system')
  page.locator('summary').first.click()
  assert page.locator('details').first.get_attribute('open') is not None
  for source,dest in [('/robonova','/system'),('/meet-robonova','/architecture')]:
   page.goto(base+source)
   assert page.url.endswith(dest)
  page.goto(base+'/motor_control_lab.html')
  assert page.locator('#demo').is_visible()
  page.locator('#demo').click()
  page.wait_for_timeout(5500)
  assert page.locator('#why').inner_text().lower()=='link timeout',page.locator('#why').inner_text()
  assert page.locator('#marker').get_attribute('transform')=='rotate(0)'
  sizes=page.evaluate('({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})')
  assert sizes['scroll'] <= sizes['width']+1,(w,sizes)
  page.locator('#link').click()
  page.locator('#reset').click()
  assert page.locator('#why').inner_text().lower() in ('neutral','ready'),page.locator('#why').inner_text()
  print(f'PASS {w}px: eight routes, no overflow, current calculator, subsystem explorer, legacy redirects, motor demo and reduced motion')
  context.close()
 assert not errors, errors
 browser.close()
 print('PASS no uncaught page errors')
