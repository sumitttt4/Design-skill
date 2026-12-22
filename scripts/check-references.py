from pathlib import Path
import hashlib,json,re,tempfile,shutil
root=Path(__file__).resolve().parents[1];bundle=root/'skills/design-skill'
errors=[];count=0
with tempfile.TemporaryDirectory(prefix='design-skill-bundle-') as d:
 copied=Path(d)/'design-skill';shutil.copytree(bundle,copied)
 for base in [bundle,copied]:
  for p in base.rglob('*.md'):
   for target in re.findall(r'\]\(([^)]+)\)',p.read_text()):
    if '://' in target or target.startswith('#'):continue
    count+=1
    if not (p.parent/target.split('#')[0]).is_file():errors.append(str(p)+': '+target)
for f in json.loads((root/'app/generated/skill-files.json').read_text()):
 if (root/f['name']).read_text()!=f['text']:errors.append('Docs out of sync: '+f['name'])
# The landing page shows this report as real output, so it must match the files that produced it.
gate=hashlib.sha256()
for f in ['skills/design-skill/scripts/check-ui.mjs','public/gate/before.html','public/gate/after.html']:gate.update((root/f).read_bytes())
if json.loads((root/'app/generated/gate.json').read_text())['source']!=gate.hexdigest():errors.append('Checker report is stale: run npm run build:gate')
print(json.dumps({'reference_checks_including_disposable_copy':count,'errors':errors},indent=2))
raise SystemExit(bool(errors))
