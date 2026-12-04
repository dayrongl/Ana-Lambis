import pdfplumber,sys,json,re
pdf=pdfplumber.open(sys.argv[1])
PAGES=list(range(1,34))+list(range(164,171))
HDR=lambda w: ('ED_SUB' in w['fontname']) or ('Cambria' in w['fontname']) or (w['size']<8.5 and w['text'] in ('Versión:','02','Vigencia:','2026'))
BUL=('❖','•','●','▪','➢','✓','○','◆','►','-','–','')
lines=[]
for n in PAGES:
    p=pdf.pages[n-1]
    ws=[w for w in p.extract_words(extra_attrs=['fontname','size'],keep_blank_chars=False) if not HDR(w)]
    ws.sort(key=lambda w:(round(w['top']/3),w['x0']))
    cur=[];top=None
    for w in ws:
        if top is None or abs(w['top']-top)>3:
            if cur: lines.append((n,p.width,cur))
            cur=[w];top=w['top']
        else: cur.append(w)
    if cur: lines.append((n,p.width,cur))
out=[]
prev=None
for n,W,ws in lines:
    txt=' '.join(w['text'] for w in ws)
    bold=all('Bold' in w['fontname'] for w in ws if w['text'] not in BUL)
    x0=ws[0]['x0']; x1=ws[-1]['x1']; size=max(w['size'] for w in ws)
    cen=abs((x0+x1)/2-W/2)<25 and x0>W*0.25
    L=dict(n=n,t=txt,bold=bold,x0=x0,x1=x1,top=ws[0]['top'],size=size,cen=cen,W=W)
    out.append(L)
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False)
print(len(out))
