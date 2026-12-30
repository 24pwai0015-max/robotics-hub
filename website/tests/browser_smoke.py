from playwright.sync_api import sync_playwright, expect
import os
base=os.environ.get('BASE_URL','http://127.0.0.1:3100').rstrip('/')
routes=['/','/learning-lab','/animations','/projects','/journey','/system','/architecture','/builder','/connect']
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
  page.goto(base+'/animations')
  assert page.get_by_role('button',name='Animate current').is_disabled()
  assert page.get_by_role('button',name='Animate PWM').is_disabled()
  assert page.get_by_role('button',name='Play sequence').is_disabled()
  assert page.get_by_test_id('current-value').inner_text()=='1.82 mA'
  page.get_by_role('button',name='Open switch').click()
  assert page.get_by_test_id('current-value').inner_text()=='0.00 mA'
  assert page.get_by_test_id('current-path').count()==0
  page.get_by_role('button',name='Close switch').click()
  assert page.get_by_test_id('current-value').inner_text()=='1.82 mA'
  page.locator('#animation-duty').fill('75')
  assert page.get_by_test_id('pwm-command').inner_text()=='+75%'
  page.locator('#animation-direction').select_option('reverse')
  assert page.get_by_test_id('pwm-command').inner_text()=='-75%'
  page.get_by_role('button',name='Stop command').click()
  assert page.get_by_test_id('pwm-command').inner_text()=='0%'
  assert 'V145' not in page.get_by_test_id('pwm-wave').get_attribute('d')
  for scenario, command in [('blocked','STOP'),('stale','STOP'),('clear','BOUNDED FORWARD')]:
   page.locator('#animation-scenario').select_option(scenario)
   for _ in range(3):page.get_by_role('button',name='Next step').click()
   assert page.get_by_test_id('decision-phase').inner_text()=='ACT'
   assert page.get_by_test_id('decision-command').inner_text()==command
   transform=page.get_by_test_id('decision-rover').get_attribute('style')
   assert ('129px' in transform)==(scenario=='clear')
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
  print(f'PASS {w}px: nine routes, no overflow, current calculator, visual lab, subsystem explorer, redirects, motor demo and reduced motion')
  context.close()
 context=browser.new_context(viewport={'width':1280,'height':900},reduced_motion='no-preference')
 page=context.new_page()
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(base+'/animations',wait_until='networkidle')
 assert page.get_by_test_id('current-path').evaluate("e=>getComputedStyle(e).animationName")=='none'
 page.get_by_role('button',name='Animate current').click()
 assert page.get_by_test_id('current-path').evaluate("e=>getComputedStyle(e).animationName")=='current-flow'
 page.get_by_role('button',name='Pause current').click()
 assert page.get_by_test_id('current-path').evaluate("e=>getComputedStyle(e).animationName")=='none'
 page.get_by_role('button',name='Animate PWM').click()
 assert page.get_by_test_id('pwm-cursor').evaluate("e=>getComputedStyle(e).animationName")=='pwm-scan'
 assert page.get_by_test_id('motor-marker').evaluate("e=>getComputedStyle(e).animationName")=='direction-rotate'
 page.locator('#animation-duty').fill('0')
 assert page.get_by_test_id('motor-marker').evaluate("e=>getComputedStyle(e).animationName")=='none'
 page.get_by_role('button',name='Pause PWM').click()
 page.get_by_role('button',name='Play sequence').click()
 expect(page.get_by_test_id('decision-command')).to_have_text('STOP',timeout=7000)
 assert page.get_by_role('button',name='Play sequence').is_enabled()
 page.locator('#animation-scenario').select_option('clear')
 page.get_by_role('button',name='Play sequence').click()
 expect(page.get_by_test_id('decision-command')).to_have_text('BOUNDED FORWARD',timeout=7000)
 context.close()
 print('PASS opt-in motion; circuit playback and pause, PWM waveform and marker, blocked and clear automatic sequences')
 assert not errors, errors
 browser.close()
 print('PASS no uncaught page errors')
