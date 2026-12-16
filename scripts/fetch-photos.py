# Downloads the photos in photos.txt (two sizes) and writes src/data/images.json with their sizes.
import json, os, sys, urllib.request, concurrent.futures as cf
from PIL import Image
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, 'public', 'images')
rows = [l.rstrip('\n').split('\t') for l in open(os.path.join(root, 'scripts', 'photos.txt'), encoding='utf-8') if l.strip() and not l.startswith('#')]
def url(src, w):
    kind, pid = src.split(':', 1)
    if kind == 'px': return f'https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w={w}'
    return f'https://images.unsplash.com/photo-{pid}?w={w}&q=72&fm=jpg&fit=max'
def get(row):
    slug, src = row[0], row[1]
    for w, suf in ((1600, ''), (800, '-sm')):
        p = os.path.join(out, f'{slug}{suf}.jpg')
        if not os.path.exists(p):
            req = urllib.request.Request(url(src, w), headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=60) as r, open(p, 'wb') as f: f.write(r.read())
    im = Image.open(os.path.join(out, f'{slug}.jpg'))
    return slug, im.size
with cf.ThreadPoolExecutor(12) as ex:
    sizes = dict(ex.map(get, rows))
data = {r[0]: {'w': sizes[r[0]][0], 'h': sizes[r[0]][1], 'cat': r[2], 'alt': r[3], 'src': r[1]} for r in rows}
json.dump(data, open(os.path.join(root, 'src', 'data', 'images.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(data), 'photos')
