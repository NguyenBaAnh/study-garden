from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil, subprocess, sys, tempfile, openpyxl
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'],timeout=10000)
    c=b.new_context(accept_downloads=True,service_workers='block'); s=c.new_page();s.set_default_timeout(4000)
    s.route('https://**/*',lambda r:r.abort()); errors=[];s.on('pageerror',lambda e:errors.append(str(e)))
    s.goto('http://127.0.0.1:8765/',wait_until='domcontentloaded');s.locator('#demo').click();s.locator('#nav button').filter(has_text='Lịch học').click()
    first=s.locator('[data-cell]').first;first.click();s.locator('.inline-editor textarea').fill('Toán\nHóa & <abc>');s.locator('.inline-editor textarea').press('Control+Enter');s.wait_for_function("document.querySelector('[data-cell]').innerText.includes('Toán')")
    first.click();s.locator('.inline-editor textarea').fill('Không lưu');s.locator('.inline-editor textarea').press('Escape');assert 'Toán' in first.inner_text()
    with s.expect_download() as d:s.locator('#exporttt').click()
    with tempfile.TemporaryDirectory() as t:
        f=Path(t)/'export.xlsx';d.value.save_as(f);w=openpyxl.load_workbook(f);assert w.active['B2'].value=='Toán\nHóa & <abc>'
    s.reload(wait_until='domcontentloaded');s.locator('#demo').click();s.locator('#nav button').filter(has_text='Lịch học').click();assert 'Toán' in s.locator('[data-cell]').first.inner_text();assert not errors,errors
    b.close();print('PASS inline edit, keyboard save/cancel, XLSX download, persistence')
