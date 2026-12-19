from pathlib import Path as P
import json,base64,mimetypes,zipfile,re
d=P('dist/assets')
j=next(d.glob('*.js')).read_text()
c=next(d.glob('*.css')).read_text()
logos={}
for f in P('public').rglob('*'):
 if f.suffix not in ['.jpg','.svg','.webp','.png']:continue
 u='data:'+mimetypes.guess_type(str(f))[0]+';base64,'+base64.b64encode(f.read_bytes()).decode()
 k='/'+str(f.relative_to('public'))
 if f.suffix=='.png':logos[f.stem]=u
 else:j=j.replace(k,u);c=c.replace(k,u)
j=re.sub(r'`/logos/\$\{(\w+)\}.png`',r'window.brandFiles[\1]',j)
P('MiriCanvas-Match.html').write_text('<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>미리캔버스 기업 서비스</title><style>'+c+'</style><body><div id="root"></div><script type="module">window.brandFiles='+json.dumps(logos)+';\n'+j.replace('</script','<\\/script')+'\n</script></body></html>')
with zipfile.ZipFile('MiriCanvas-Match-React.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in [P('build-preview.py'),P('index.html'),P('package.json'),P('package-lock.json'),*P('src').rglob('*'),*P('public').rglob('*')]:
  if f.is_file() and f.suffix!='.ai':z.write(f)
 z.writestr('README.md','Node.js 22.12+\n\nnpm ci\nnpm run dev\n\nBuild: npm run build\n\n프로젝트 문의: #contact / 찜한 작업물: #bookmarks\n시안용 프론트엔드로 전송 및 계정 저장 API는 연결되지 않았습니다.')
