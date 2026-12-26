import os, sys, threading, http.server, socketserver
from playwright.sync_api import sync_playwright

DIST = '/home/antigravity/dwarka-open-world/dist'
OUT = '/home/antigravity/dwarka-open-world/screenshots/' + (sys.argv[1] if len(sys.argv) > 1 else 'round2')
os.makedirs(OUT, exist_ok=True)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=DIST, **kw)
    def log_message(self, format, *args):
        pass

class QuietThreadingServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    daemon_threads = True
    allow_reuse_address = True

httpd = QuietThreadingServer(('127.0.0.1', 0), QuietHandler)
port = httpd.server_address[1]
threading.Thread(target=httpd.serve_forever, daemon=True).start()

errors = []
with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True,
        args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--no-sandbox']
    )
    page = browser.new_page(viewport={'width': 1280, 'height': 720})
    page.on('console', lambda m: errors.append(f'CONSOLE {m.type}: {m.text}') if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(f'PAGEERR: {e}'))

    page.goto(f'http://127.0.0.1:{port}/index.html', wait_until='domcontentloaded')
    page.wait_for_function('() => window.__DWARKA__ && window.__DWARKA__.ready', timeout=90000)

    # Pause continuous rAF loop for instant, deterministic SwiftShader screenshots!
    page.evaluate('() => { window.__DWARKA__.pauseLoop(true); window.__DWARKA__.setCameraShot(-12, 13, 48, 0, 12, -4); }')
    page.screenshot(path=f'{OUT}/01_title.png', animations='disabled')

    # Start game cleanly
    page.evaluate('() => { window.__DWARKA__.startGame(); window.__DWARKA__.setTime(16.4); }')
    stats = page.evaluate('() => window.__DWARKA__.getStats()')
    print('Stats at spawn:', stats)

    # Helper to snap a shot cleanly
    def snap(fname, js):
        page.evaluate(js)
        page.screenshot(path=f'{OUT}/{fname}', animations='disabled', timeout=45000)
        print('Saved', fname, flush=True)

    shots = [
        ('02_spawn_844x390.png', (844, 390), '''() => {
            window.__DWARKA__.teleport(0, 38, Math.PI, 0);
            window.__DWARKA__.setCameraShot(0, 4.4, 44.5, 0, 10.5, -2);
        }'''),
        ('14_phone_mod_844x390.png', (844, 390), '''() => { window.__DWARKA__.openPhone("mod"); }'''),
        ('03_hero_walk_front.png', (1280, 720), '''() => {
            window.__DWARKA__.closePhone();
            window.__DWARKA__.setTime(15.2);
            window.__DWARKA__.teleport(0, 34, 0, 0);
            window.__DWARKA__.walkSample(5.0);
            window.__DWARKA__.setCameraShot(0, 3.3, 37.6, 0, 2.7, 34);
        }'''),
        ('04_hero_walk_side.png', (1280, 720), '''() => {
            window.__DWARKA__.teleport(0, 34, Math.PI / 2, 0);
            window.__DWARKA__.walkSample(5.0);
            window.__DWARKA__.setCameraShot(0, 3.2, 37.6, 0, 2.6, 34);
        }'''),
        ('05_faces_closeup.png', (1280, 720), '''() => {
            window.__DWARKA__.teleport(1.0, -3.2, Math.PI / 2, 0);
            window.__DWARKA__.setCameraShot(2.2, 5.15, -1.65, 2.2, 5.05, -3.2);
        }'''),
        ('06_temple_interior_murti.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(16.8);
            window.__DWARKA__.teleport(0, 6.0, Math.PI, 0);
            window.__DWARKA__.setCameraShot(0, 5.8, 1.4, 0, 5.5, -7.8);
        }'''),
        ('07_bazaar_street.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(14.8);
            window.__DWARKA__.teleport(-18, -42, Math.PI / 2, 0);
            window.__DWARKA__.setCameraShot(-36, 5.4, -41, 22, 6.2, -47);
        }'''),
        ('08_vehicle_closeup.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(15.4);
            window.__DWARKA__.teleport(-22, 30, Math.PI / 2, 0);
            window.__DWARKA__.setCameraShot(-13.8, 4.1, 34.2, -18.0, 2.9, 30.0);
        }'''),
        ('09_sunset_sea.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(18.05);
            window.__DWARKA__.setCameraShot(-78, 8.5, 16, -210, 1.8, -25);
        }'''),
        ('10_night_town.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(21.4);
            window.__DWARKA__.setCameraShot(-22, 11, 68, 4, 8.5, 6);
        }'''),
        ('11_aerial_day.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(13.5);
            window.__DWARKA__.setCameraShot(-80, 118, 128, 0, 4, -40);
        }'''),
        ('12_aerial_sunset.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(17.95);
            window.__DWARKA__.setCameraShot(88, 92, 118, -32, 4, -22);
        }'''),
        ('13_aerial_night.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(22.0);
            window.__DWARKA__.setCameraShot(-62, 102, 118, 10, 4, -48);
        }'''),
        ('15_sudarshan_setu.png', (1280, 720), '''() => {
            window.__DWARKA__.setTime(16.6);
            window.__DWARKA__.setCameraShot(-165, 32, -238, -285, 8, -315);
        }'''),
    ]

    only = sys.argv[2].split(',') if len(sys.argv) > 2 else None
    cur_vp = (1280, 720)
    for fname, vp, js in shots:
        if only and not any(fname.startswith(prefix) for prefix in only):
            continue
        if vp != cur_vp:
            page.set_viewport_size({'width': vp[0], 'height': vp[1]})
            cur_vp = vp
        snap(fname, js)

    browser.close()

httpd.shutdown()
print(f'Done! Saved all screenshots to {OUT}')
print(f'Console/Page errors: {len(errors)}')
for e in errors[:20]:
    print(' ', e)
