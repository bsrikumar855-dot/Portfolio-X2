#!/usr/bin/env python3
"""Tells IndexNow-enabled search engines (Bing, Yandex, Naver, Seznam, ...) about every URL in sitemap.xml.

Run AFTER deploying, so the key file below is live at https://shreekumarb.vercel.app/<key>.txt:
    python tools/indexnow.py            # submit
    python tools/indexnow.py --dry-run  # print the payload, send nothing

The key is the name of the 32-character <key>.txt file in the site root (its content is the same key).
https://www.indexnow.org/documentation
"""
import glob, json, os, re, sys, urllib.error, urllib.request
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOST = 'shreekumarb.vercel.app'
ENDPOINT = 'https://api.indexnow.org/indexnow'


def find_key():
    keys = []
    for f in glob.glob(os.path.join(ROOT, '*.txt')):
        name = os.path.splitext(os.path.basename(f))[0]
        if re.fullmatch(r'[0-9a-f]{32}', name) and open(f, encoding='utf-8').read().strip() == name:
            keys.append(name)
    if len(keys) != 1:
        sys.exit(f'expected exactly one IndexNow key file in the site root, found {len(keys)}')
    return keys[0]


def sitemap_urls():
    ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    root = ET.parse(os.path.join(ROOT, 'sitemap.xml')).getroot()
    return [e.text.strip() for e in root.findall('s:url/s:loc', ns)]


def main():
    key = find_key()
    payload = {'host': HOST, 'key': key, 'keyLocation': f'https://{HOST}/{key}.txt', 'urlList': sitemap_urls()}
    if '--dry-run' in sys.argv:
        print(json.dumps(payload, indent=2))
        return
    req = urllib.request.Request(ENDPOINT, data=json.dumps(payload).encode('utf-8'),
                                 headers={'Content-Type': 'application/json; charset=utf-8'}, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print('IndexNow responded', r.status, '(200/202 = accepted)')
    except urllib.error.HTTPError as e:
        print('IndexNow responded', e.code, e.reason, '(403 = key file not reachable yet, 422 = URLs/host mismatch)')
        sys.exit(1)
    print('submitted', len(payload['urlList']), 'URLs')


if __name__ == '__main__':
    main()
