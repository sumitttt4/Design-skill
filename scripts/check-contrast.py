from pathlib import Path
import json,re
pairs={
'light':[('#171717','#ffffff'),('#545454','#ffffff'),('#545454','#f6f6f6'),('#244d7a','#ffffff'),('#1f49d6','#ffffff'),('#1f49d6','#f6f6f6'),('#244d7a','#e7f1ff'),('#142e50','#b5d5ff'),('#3a2b52','#eee7fa'),('#213e5e','#e5f1ff'),('#172f4b','#e9f2ff'),('#3b2c53','#eee8fa'),('#234737','#e4f2ec'),('#a62535','#ffffff')],
'dark':[('#f5f5f5','#000000'),('#a9abb0','#000000'),('#a9abb0','#151517'),('#a9abb0','#0b0b0c'),('#c2dcff','#101d30'),('#8fb4ff','#000000'),('#8fb4ff','#151517'),('#142e50','#b5d5ff'),('#e8dbfc','#291f3d'),('#daeaff','#172c45'),('#d7e8ff','#122237'),('#e5d9fa','#241b35'),('#d0eddd','#12291f'),('#ffb6c5','#0b0b0c')],
'product-kit-light':[('#067647','#ecfdf3'),('#93370d','#fffaeb'),('#b42318','#fef3f2'),('#175cd3','#eff8ff'),('#5f6368','#ffffff'),('#5f6368','#f6f6f5')],
'product-kit-dark':[('#75e0a7','#0b2a1c'),('#fec84b','#2b1d06'),('#fda29b','#2e1110'),('#84caff','#0b2140'),('#a1a1aa','#141416'),('#a1a1aa','#0a0a0a'),('#0a0a0a','#fda29b')],
'fixture':[('#49291f','#f1e5d5'),('#6c4939','#f1e5d5'),('#6c4939','#fffbf4')]}
def lum(s):
 c=[int(s[i:i+2],16)/255 for i in (1,3,5)];c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c];return sum(x*w for x,w in zip(c,[.2126,.7152,.0722]))
rows=[]
for theme,ps in pairs.items():
 for fg,bg in ps:
  a,b=sorted([lum(fg),lum(bg)]);v=(b+.05)/(a+.05);rows.append({'theme':theme,'fg':fg,'bg':bg,'ratio':round(v,2),'threshold':4.5,'pass':v>=4.5})
for fg,bg in [('#234bd6','#ffffff'),('#234bd6','#f6f6f6'),('#b5caff','#000000'),('#b5caff','#151517')]:
 a,b=sorted([lum(fg),lum(bg)]);v=(b+.05)/(a+.05);rows.append({'theme':'focus','fg':fg,'bg':bg,'ratio':round(v,2),'threshold':3,'pass':v>=3})
# Read the shipped CSS itself, so a palette change cannot drift from this check.
def blocks(path):
 return [(sel.strip(),dict(re.findall(r'(--[\w-]+):\s*([^;]+);',body))) for sel,body in re.findall(r'([^{}]+)\{([^{}]*)\}',re.sub(r'/\*.*?\*/','',Path(path).read_text(),flags=re.S))]
def hex6(v):
 return '#'+''.join(c*2 for c in v[1:]) if re.fullmatch(r'#[0-9a-fA-F]{3}',v) else v if re.fullmatch(r'#[0-9a-fA-F]{6}',v) else None
def check(theme,tokens,pairs):
 for f,b in pairs:
  fg,bg=hex6(tokens[f]),hex6(tokens[b])
  if not(fg and bg):raise SystemExit(f'{theme}: {f} on {b} is not an opaque hex pair')
  a,c=sorted([lum(fg),lum(bg)]);v=(c+.05)/(a+.05);rows.append({'theme':theme,'fg':fg,'bg':bg,'ratio':round(v,2),'threshold':4.5,'pass':v>=4.5})
starter=blocks('skills/design-skill/assets/starter.css');base=next(t for s,t in starter if s=='.g')
for sel,t in starter:
 m=re.fullmatch(r'\.g(?:\[data-direction="([\w-]+)"\])?',sel)
 if m and '--g-bg' in t:check('starter-'+(m[1] or 'default'),{**base,**t},[('--g-fg','--g-bg'),('--g-muted','--g-bg'),('--g-muted','--g-raised'),('--g-muted','--g-card'),('--g-accent','--g-bg'),('--g-on-accent','--g-accent')])
landing=[t for s,t in blocks('app/landing.css') if '--l-bg' in t]
for name,t in zip(['landing-light','landing-dark','landing-night'],[landing[0],{**landing[0],**landing[1]},{**landing[0],**landing[1],**landing[2]}]):check(name,t,[('--l-fg','--l-bg'),('--l-muted','--l-bg'),('--l-muted','--l-card'),('--l-muted','--l-raised'),('--l-accent','--l-bg'),('--l-accent','--l-card'),('--l-on-action','--l-action'),('--l-on-action','--l-action-hover'),('--l-ok','--l-card'),('--l-signal','--l-bg'),('--l-fail','--l-card')])
Path('review/contrast.json').write_text(json.dumps(rows,indent=2)+'\n');fails=[x for x in rows if not x['pass']];print(json.dumps({'tested_pairs':len(rows),'failures':fails,'scope':'Opaque text/focus token pairs, not a complete accessibility audit.'},indent=2));raise SystemExit(bool(fails))
