"""Build timeline.json + narration_timed.wav for one episode.
usage: python3 build_timeline.py epNN
reads  epNN/config.json   {"script":..., "take":..., "words":..., "gaps":{"line":seconds}}
       epNN/urdu.json     one entry per script line: [[n_sentences, urdu_text], ...]
writes epNN/timeline.json, epNN/audio/narration_timed.wav
"""
import json,subprocess,re,sys,os
ep=sys.argv[1];os.chdir(ep)
cfg=json.load(open('config.json'))
raw=json.load(open(cfg.get('words','audio/words1.json'))); raw=raw['words'] if isinstance(raw,dict) else raw
W=[x for x in raw if x.get('type','word')=='word' and not x['text'].startswith('[')]
lines=[l.strip() for l in open(cfg['script']) if l.strip()]
UR=json.load(open('urdu.json'))
LEAD=cfg.get('lead',3.0); TAIL=cfg.get('tail',4.0)
gap_after_line={int(k):v for k,v in cfg['gaps'].items()}
norm=lambda s:re.sub(r'\W','',s).lower()
i=0;cuts=[];chunks=[];lineinfo=[]
for li,l in enumerate(lines):
    toks=l.split(); n=len(toks); ws=W[i:i+n]; i+=n
    assert norm(ws[-1]['text'])==norm(toks[-1]),(li,l,ws[-1])
    ends=[k for k,tk in enumerate(toks) if re.search(r'[.!?]["”]?$',tk)]
    if not ends or ends[-1]!=n-1: ends.append(n-1)
    pos=0; si=0
    for c,(ns,ur) in enumerate(UR[li]):
        last = c==len(UR[li])-1
        si_end = len(ends)-1 if last else min(si+ns-1,len(ends)-1)
        e=ends[si_end]; chunks.append({'line':li,'ur':ur,'start':ws[pos]['start'],'end':ws[e]['end']})
        pos=e+1; si=si_end+1
    lineinfo.append({'line':li,'start':ws[0]['start'],'end':ws[-1]['end']})
    if li in gap_after_line:
        nxt=W[i]['start'] if i<len(W) else ws[-1]['end']+0.2
        cuts.append(((ws[-1]['end']+nxt)/2,gap_after_line[li]))
assert i==len(W),(i,len(W))
shift=lambda t:LEAD+t+sum(g for c,g in cuts if c<=t)
for c in chunks+lineinfo: c['start']=round(shift(c['start']),3); c['end']=round(shift(c['end']),3)
pts=[0]+[c for c,_ in cuts]+[None];segs=[];parts=[f"anullsrc=r=44100:cl=mono,atrim=duration={LEAD}[lead]"];seq=['[lead]']
for k in range(len(pts)-1):
    a,b=pts[k],pts[k+1]; segs.append(f"[0:a]atrim=start={a}"+(f":end={b}" if b else "")+f",asetpts=PTS-STARTPTS[s{k}]"); seq.append(f'[s{k}]')
    if k<len(cuts): parts.append(f"anullsrc=r=44100:cl=mono,atrim=duration={cuts[k][1]}[g{k}]"); seq.append(f'[g{k}]')
parts.append(f"anullsrc=r=44100:cl=mono,atrim=duration={TAIL}[tail]"); seq.append('[tail]')
fc=';'.join(segs+parts)+';'+''.join(seq)+f"concat=n={len(seq)}:v=0:a=1,loudnorm=I=-16:TP=-1.5:LRA=11[out]"
subprocess.run(['ffmpeg','-y','-v','error','-i',cfg['take'],'-filter_complex',fc,'-map','[out]','-ar','44100','-ac','1','audio/narration_timed.wav'],check=True)
total=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','audio/narration_timed.wav'],capture_output=True,text=True).stdout)
json.dump({'total':total,'subs':chunks,'lines':lineinfo,'words':[{'w':x['text'],'t':round(shift(x['start']),2)} for x in W]},open('timeline.json','w'),ensure_ascii=False,indent=1)
print('total',round(total,2))
for l in lineinfo: print(f"L{l['line']:2} {l['start']:7.2f} {l['end']:7.2f}  {lines[l['line']][:60]}")
print(len(chunks),'subtitle chunks')
