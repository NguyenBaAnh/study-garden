from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
    c=b.new_context(); s=c.new_page(); errors=[]; s.on('pageerror',lambda e:errors.append(str(e)))
    s.goto('http://127.0.0.1:8000/',wait_until='domcontentloaded'); s.locator('#demo').click(); s.locator('#app').wait_for()
    def nav(t): s.locator('#nav button').filter(has_text=t).click()
    def submit(): s.locator('#modalform button[type=submit]').click(); s.locator('#modal').wait_for(state='hidden')
    nav('Tài liệu'); s.locator('#addfolder').click(); s.locator('[name=name]').fill('Test folder'); submit(); s.locator('.folder-card').filter(has_text='Test folder').click(); s.locator('#addfile').click(); s.locator('[name=file]').set_input_files({'name':'original.txt','mimeType':'text/plain','buffer':b'test'}); submit(); assert 'Tài liệu / Test folder / original.txt' in s.locator('#filelist').inner_text()
    nav('Kỷ niệm'); s.locator('#addfolder').click(); s.locator('[name=name]').fill('Album test'); submit(); s.locator('.folder-card').filter(has_text='Album test').click(); assert 'Album test' in s.locator('.crumbs').inner_text()
    assert s.locator('.petal').first.inner_text()=='💀'; assert not errors,errors
    b.close(); print('PASS browser explorer and skull')
