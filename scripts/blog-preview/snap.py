import re,sys,os,html,shutil,urllib.request,urllib.parse,hashlib
# The blogs-only preview for the client: https://medsafar-blog-preview.xaif-0e9.workers.dev
# Needs `next build` + `next start -p 3107`, and `next dev` on port 3000 for the photos.
#   python scripts/blog-preview/snap.py http://localhost:3107 scripts/blog-preview/site <slug> <slug> ...
#   npx wrangler deploy -c scripts/blog-preview/wrangler.jsonc
# Every blog to show must be named: the preview holds only those.
base,out,SL=sys.argv[1],sys.argv[2],sys.argv[3:]
if not SL: sys.exit('Name the blogs to show.')
os.makedirs(out,exist_ok=True)
got={}
def get(u):
    b=base
    if u.startswith('/_next/image'): b='http://localhost:3000'; u=re.sub(r'%3Fv%3D[0-9a-f]+','',u)
    r=urllib.request.urlopen(b+u,timeout=60); return r.read(),r.headers.get('content-type','')
def asset(u):
    u=html.unescape(u)
    if u in got: return got[u]
    b,ct=get(u); ext={'image/webp':'.webp','image/png':'.png','image/jpeg':'.jpg','image/svg+xml':'.svg','image/x-icon':'.ico','text/css':'.css','font/woff2':'.woff2','image/avif':'.avif'}.get(ct.split(';')[0],os.path.splitext(urllib.parse.urlparse(u).path)[1])
    n='/a/'+hashlib.sha1(u.encode()).hexdigest()[:12]+ext
    if ext=='.css':
        t=b.decode()
        def f(m):
            x=m.group(1).strip('"\'')
            if x.startswith(('data:','http','#')): return m.group(0)
            return 'url('+asset(urllib.parse.urljoin(u,x))+')'
        b=re.sub(r'url\(([^)]+)\)',f,t).encode()
    os.makedirs(out+'/a',exist_ok=True); open(out+n,'wb').write(b); got[u]=n; return n
from html.parser import HTMLParser
VOID={'img','br','input','meta','link','hr','source','area','col','embed','wbr'}
def strip(t):
    """Cut the main site's own parts: top bar, header, footer, dialogs, floating buttons."""
    starts=[0]
    for l in t.splitlines(True): starts.append(starts[-1]+len(l))
    cuts=[]
    class P(HTMLParser):
        depth=0; cut=None
        def pos(s): l,c=s.getpos(); return starts[l-1]+c
        def handle_starttag(s,tag,at):
            at=dict(at); c=(at.get('class') or '').split()
            if s.cut is None and (tag in('header','footer','dialog') or 'band-deep' in c or ('fixed' in c and tag in('div','ul','a'))):
                s.cut=(s.pos(),s.depth)
            if tag not in VOID: s.depth+=1
        def handle_startendtag(s,tag,at): pass
        def handle_endtag(s,tag):
            if tag in VOID: return
            s.depth-=1
            if s.cut and s.depth==s.cut[1]:
                cuts.append((s.cut[0],t.index('>',s.pos())+1)); s.cut=None
    P().feed(t)
    for x,y in reversed(cuts): t=t[:x]+t[y:]
    return t
css=[]
for s in SL:
    t=get('/blog/'+s)[0].decode()
    t=re.sub(r'(?s)<script\b.*?</script>','',t); t=re.sub(r'<link[^>]+rel="(?:canonical|alternate|preload|manifest)"[^>]*>','',t)
    t=re.sub(r'<link[^>]+as="(?:script|font)"[^>]*>','',t)
    t=re.sub(r'<meta[^>]+(?:property="og:|name="twitter:|name="robots)[^>]*>','',t)
    t=strip(t)
    # responsive images: keep the 1200 wide version
    def img(m):
        g=m.group(0); ss=re.search(r'srcSet="([^"]+)"',g,re.I); src=re.search(r'\ssrc="([^"]+)"',g).group(1)
        if ss:
            c=[x.strip().split(' ') for x in html.unescape(ss.group(1)).split(',')]
            w=[x for x in c if x[-1]=='1200w'] or c[-1:]; src=w[0][0]
        g=re.sub(r'\s(?:srcSet|sizes|imageSrcSet)="[^"]*"','',g,flags=re.I)
        return re.sub(r'\ssrc="[^"]+"',lambda _:' src="'+asset(src)+'"',g)
    t=re.sub(r'<img\b[^>]*>',img,t)
    t=re.sub(r'(<link[^>]+href=")(/[^"]+)(")',lambda m:m.group(1)+asset(m.group(2))+m.group(3),t)
    t=re.sub(r'url\((?:&quot;|"|\')?(/[^)&"\']+)(?:&quot;|"|\')?\)',lambda m:'url('+asset(m.group(1))+')',t)
    def a(m):
        h=m.group(2)
        tag=m.group(0)
        if h=='/blog': return m.group(1)+'/'+m.group(3)
        if h.startswith('#') or h in ['/']+['/blog/'+x for x in SL]: return tag
        # the preview stands alone: sources open, everything else goes nowhere
        if h.startswith('http') and 'medsafar.com' not in h and 'wa.me' not in h: return tag
        return re.sub(r'\shref="[^"]*"','',tag)
    t=re.sub(r'(<a\b[^>]*?href=")([^"]*)(")',a,t)
    t=re.sub(r'<form\b[^>]*>','<form onsubmit="return false"><fieldset disabled style="border:0;padding:0;margin:0;min-width:0;display:contents">',t).replace('</form>','</fieldset></form>')
    t=re.sub(r'<input type="hidden"[^>]*>','',t)
    t=t.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>')
    t=re.sub(r'(<body[^>]*>)',lambda m:m.group(1)+'<div style="background:#0f2823;color:#fff;font:500 14px/1.4 system-ui,sans-serif;padding:10px 16px;text-align:center">Preview copy for review. The form is switched off here. <a href="/" style="text-decoration:underline">See both articles</a></div>',t,count=1)
    os.makedirs(out+'/blog',exist_ok=True); open(f'{out}/blog/{s}.html','w',encoding='utf8').write(t)
    title=html.unescape(re.search(r'(?s)<h1[^>]*>(.*?)</h1>',t).group(1)); title=re.sub('<[^>]+>','',title); css.append((s,title))
li=''.join(f'<li><a href="/blog/{s}">{html.escape(x)}</a></li>' for s,x in css)
open(out+'/index.html','w',encoding='utf8').write(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Med Safar: articles for review</title><style>body{{font:18px/1.6 system-ui,sans-serif;color:#0f2823;background:#f7f9f8;margin:0;padding:12vh 20px}}main{{max-width:640px;margin:auto}}h1{{font-size:30px;line-height:1.2}}ul{{list-style:none;padding:0}}li{{margin:14px 0}}a{{display:block;background:#fff;border:1px solid #dbe4e1;border-radius:12px;padding:20px;color:#0b6b57;font-weight:600;text-decoration:none}}a:hover{{border-color:#0b6b57}}</style></head><body><main><h1>Med Safar: articles for review</h1><p>Preview copies for review.</p><ul>{li}</ul></main></body></html>')
open(out+'/_headers','w').write('/*\n  X-Robots-Tag: noindex, nofollow\n')
open(out+'/robots.txt','w').write('User-agent: *\nDisallow: /\n')
print(len(got),'files',css)
