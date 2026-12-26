import os, re, base64, json

DIST = '/home/antigravity/dwarka-open-world/dist'
OUT_HTML = '/home/antigravity/dwarka-open-world/dwarka-open-world-offline.html'

html = open(os.path.join(DIST, 'index.html'), 'r', encoding='utf-8').read()

# Inline CSS
def repl_css(m):
    href = m.group(1)
    p = os.path.join(DIST, href.lstrip('./'))
    css = open(p, 'r', encoding='utf-8').read()
    return f'<style>\n{css}\n</style>'
html = re.sub(r'<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>', repl_css, html)

# Build base64 data URI map for all CC0 PBR textures so single file works 100% offline!
tex_dir = os.path.join(DIST, 'textures')
tex_map = {}
for fn in sorted(os.listdir(tex_dir)):
    if not fn.endswith('.jpg'):
        continue
    b64 = base64.b64encode(open(os.path.join(tex_dir, fn), 'rb').read()).decode('ascii')
    tex_map[f'./textures/{fn}'] = f'data:image/jpeg;base64,{b64}'

# Patch TextureLoader.prototype.load via small bootstrap script injected before module
patch = (
    '<script>\n'
    f'window.__DWARKA_EMBEDDED_TEXTURES__ = {json.dumps(tex_map)};\n'
    'const _origFetch = window.fetch;\n'
    'window.fetch = function(u, o) {\n'
    '  const key = typeof u === "string" ? u.replace(/^\\//, "./") : "";\n'
    '  if (window.__DWARKA_EMBEDDED_TEXTURES__[key]) return _origFetch(window.__DWARKA_EMBEDDED_TEXTURES__[key], o);\n'
    '  return _origFetch.apply(this, arguments);\n'
    '};\n'
    '</script>\n'
)

# Inline JS bundle & rewrite ./textures/ paths inside it directly!
def repl_js(m):
    src = m.group(1)
    p = os.path.join(DIST, src.lstrip('./'))
    js = open(p, 'r', encoding='utf-8').read()
    # Replace `./textures/${name}_${suffix}.jpg` template lookup in loadAllTextures
    js = js.replace(
        'loadOne(`./textures/${name}_diff.jpg`, true)',
        'loadOne(window.__DWARKA_EMBEDDED_TEXTURES__[`./textures/${name}_diff.jpg`] || `./textures/${name}_diff.jpg`, true)'
    ).replace(
        'loadOne(`./textures/${name}_nor.jpg`, false)',
        'loadOne(window.__DWARKA_EMBEDDED_TEXTURES__[`./textures/${name}_nor.jpg`] || `./textures/${name}_nor.jpg`, false)'
    ).replace(
        'loadOne(`./textures/${name}_rough.jpg`, false)',
        'loadOne(window.__DWARKA_EMBEDDED_TEXTURES__[`./textures/${name}_rough.jpg`] || `./textures/${name}_rough.jpg`, false)'
    )
    return f'{patch}<script type="module">\n{js}\n</script>'

html = re.sub(r'<script[^>]+type="module"[^>]+src="([^"]+)"[^>]*></script>', repl_js, html)

open(OUT_HTML, 'w', encoding='utf-8').write(html)
sz_mb = os.path.getsize(OUT_HTML) / (1024 * 1024)
print(f'Built standalone offline single-file HTML: {OUT_HTML} ({sz_mb:.2f} MB)')
