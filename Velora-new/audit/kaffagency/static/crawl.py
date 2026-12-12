from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import urljoin,urlsplit
import requests,html5lib,json,hashlib,re,traceback
BASE=Path(__file__).parent
ROOT='https://kaffagency.com'
urls=json.loads((BASE.parent/'sitemap-urls.json').read_text())
def txt(e): return re.sub(r'\s+',' ',' '.join(e.itertext())).strip()
def headings(e): return [{'tag':n.tag,'id':n.get('id'),'text':txt(n)} for n in e.iter() if n.tag in ['h1','h2','h3','h4','h5','h6']]
def links(e,u): return [{'text':txt(n),'href':urljoin(u,n.get('href','')),'attributes':dict(n.attrib)} for n in e.iter('a') if n.get('href')]
def section(e,i,u):
 hs=headings(e)
 return {'ordinal':i,'tag':e.tag,'id':e.get('id'),'aria_labelledby':e.get('aria-labelledby'),'class':e.get('class'),'style':e.get('style'),'headings':hs,'images':[{k:n.get(k) for k in ['src','alt','loading','width','height']} for n in e.iter('img')],'links':links(e,u),'buttons':[{'text':txt(n),'attributes':dict(n.attrib)} for n in e.iter('button')],'details':[txt(n)[:500] for n in e.iter('details')],'paragraph_count':sum(1 for n in e.iter('p')),'list_item_count':sum(1 for n in e.iter('li')),'table_count':sum(1 for n in e.iter('table')),'video_count':sum(1 for n in e.iter('video'))}
def crawl(u):
 slug=urlsplit(u).path.strip('/').replace('/','__') or 'home'
 try:
  r=requests.get(u,timeout=35)
  (BASE/(slug+'.html')).write_text(r.text)
  root=html5lib.parse(r.text,namespaceHTMLElements=False)
  es=list(root.iter('section'))
  all_links=links(root,u)
  result={'url':u,'final_url':r.url,'status':r.status_code,'bytes':len(r.content),'sha256':hashlib.sha256(r.content).hexdigest(),'capture_file':str(BASE/(slug+'.html')),'title':next((txt(n) for n in root.iter('title')),''),'headings':headings(root),'sections':[section(e,i+1,u) for i,e in enumerate(es)],'section_count':len(es),'navs':[{'label':e.get('aria-label'),'links':links(e,u),'buttons':[{'text':txt(n),'attributes':dict(n.attrib)} for n in e.iter('button')]} for e in root.iter('nav')],'footer_links':[x for e in root.iter('footer') for x in links(e,u)],'internal_links':sorted(set(x['href'] for x in all_links if urlsplit(x['href']).netloc=='kaffagency.com')),'forms':[{'attributes':dict(e.attrib),'controls':[{'tag':n.tag,**dict(n.attrib)} for n in e.iter() if n.tag in ['input','select','textarea','button']]} for e in root.iter('form')],'scripts':[dict(e.attrib) for e in root.iter('script') if e.get('src')],'stylesheets':[dict(e.attrib) for e in root.iter('link') if e.get('rel')=='stylesheet'],'details':[{'summary':next((txt(n) for n in e.iter('summary')),''),'text':txt(e)} for e in root.iter('details')],'main_text_length':sum(len(txt(e)) for e in root.iter('main')),'all_ids':[e.get('id') for e in root.iter() if e.get('id')],'alternates':[dict(e.attrib) for e in root.iter('link') if e.get('rel')=='alternate']}
  (BASE/(slug+'.json')).write_text(json.dumps(result,ensure_ascii=False,indent=2))
  return result
 except Exception as e:return {'url':u,'error':str(e)}
results=[]
with ThreadPoolExecutor(max_workers=3) as pool:
 for f in as_completed([pool.submit(crawl,u) for u in urls]):
  d=f.result();results.append(d);print(d['url'],d.get('status'),d.get('section_count'),flush=True)
results.sort(key=lambda x:urls.index(x['url']))
(BASE/'inventory.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
known=set(urls)
extra=sorted({u.split('#')[0].split('?')[0] for p in results for u in p.get('internal_links',[]) if u.split('#')[0].split('?')[0] not in known})
(BASE/'extra-links.json').write_text(json.dumps(extra,indent=2))
assets=sorted({urljoin(p['url'],e['src']) for p in results for e in p.get('scripts',[]) if urlsplit(urljoin(p['url'],e['src'])).netloc=='kaffagency.com'}|{urljoin(p['url'],e['href']) for p in results for e in p.get('stylesheets',[]) if urlsplit(urljoin(p['url'],e['href'])).netloc=='kaffagency.com'})
asset_records=[]
for u in assets:
 try:
  r=requests.get(u,timeout=35); name=urlsplit(u).path.strip('/').replace('/','__')
  (BASE/name).write_bytes(r.content);asset_records.append({'url':u,'file':str(BASE/name),'status':r.status_code,'bytes':len(r.content),'sha256':hashlib.sha256(r.content).hexdigest()})
 except Exception as e:asset_records.append({'url':u,'error':str(e)})
(BASE/'assets.json').write_text(json.dumps(asset_records,indent=2))
print('EXTRA',json.dumps(extra));print('ASSETS',json.dumps(asset_records))
