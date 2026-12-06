"""Check generated pages, metadata and first-party links."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import xml.etree.ElementTree as ET

root = Path('_site')
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.meta = {}
        self.ids = set()
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.add(a['id'])
        if tag == 'meta':
            self.meta[a.get('property')] = a.get('content')
        for attr in ('href', 'src'):
            if attr in a:
                self.links.append(a[attr])

for required in ['index.html', 'articles/index.html', 'projects/index.html',
                 'about/index.html', '404.html', 'feed.xml', 'sitemap.xml',
                 'assets/images/social.png', 'assets/js/mermaid/mermaid.esm.min.mjs']:
    assert (root / required).is_file(), required
for filename in ('feed.xml', 'sitemap.xml'):
    ET.parse(root / filename)
for path in root.rglob('*.html'):
    page = Page()
    page.feed(path.read_text())
    for key in ('og:title', 'og:description', 'og:image'):
        assert page.meta.get(key), (path, key)
    for link in page.links:
        url = urlsplit(link)
        if url.netloc and url.netloc != 'fr0ster.github.io':
            continue
        if url.scheme and url.scheme not in ('https', 'http'):
            continue
        if not url.path:
            if url.fragment:
                assert unquote(url.fragment) in page.ids, (path, link)
            continue
        dest = root / unquote(url.path).lstrip('/') if url.path.startswith('/') else path.parent / unquote(url.path)
        if dest.is_dir():
            dest /= 'index.html'
        assert dest.is_file(), (path, link)
print('Generated pages, metadata, XML and local links validated.')
