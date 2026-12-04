import json,re,sys
L=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'lines.json'))
BUL=('❖','•','●','▪','➢','✓','○','◆','►','·','')
B=[];cur=None
def flush():
    global cur
    if cur: B.append(cur); cur=None
for i,l in enumerate(L):
    t=l['t'].strip()
    if l['n']==31 or (l['n']==165 and ('…' in t or 'DESEMPEÑO' in t)): continue  # tablas manuales
    if l['n']==1 and 210<l['top']<240: continue  # tabla identificación
    if l['bold'] and l['cen'] and t.upper()==t:
        flush(); B.append({'k':'h1','t':t}); continue
    if l['bold']:
        tb=re.sub('^[❖·•]\\s*','',t)
        flush(); B.append({'k':'h2','t':tb}); continue
    bul=t[:1] in BUL and len(t)>1
    if bul: t=t[1:].strip()
    prev=L[i-1] if i else None
    right=l['W']-80
    newp = cur is None or bul or (prev and (prev['x1']<right-25 and re.search(r'[.:;?!)]$',prev['t'].strip()))) or (prev and prev['n']==l['n'] and l['top']-prev['top']>30)
    if newp:
        flush(); cur={'k':'li' if bul else 'p','t':t,'n':l['n']}
    else:
        cur['t']+=' '+t
flush()
for b in B: b['t']=re.sub(r'\s+',' ',b['t'])
json.dump(B,open(sys.argv[2] if len(sys.argv)>2 else 'bloques.json','w'),ensure_ascii=False,indent=0)
for b in B: print(b['k'],b.get('n',''),'|',b['t'][:140])
