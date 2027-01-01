import {build} from 'esbuild'
import {rmSync,cpSync,mkdirSync,writeFileSync,readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
rmSync('dist/client',{recursive:true,force:true})
mkdirSync('dist/.openai',{recursive:true})
cpSync('.openai/hosting.json','dist/.openai/hosting.json')
const stamp=createHash('sha256')
for(const file of ['build.js','cache-worker.js','package.json','core.js','dialogue.js','dialogue-text.js','main.js','design.js','lite.js','scene.js','models.js','kit.js','campus.js', ...readdirSync('public',{recursive:true,withFileTypes:true}).filter(x=>x.isFile()).map(x=>x.parentPath+'/'+x.name).sort()]){
 stamp.update(file).update(readFileSync(file))
}
const release='build-'+stamp.digest('hex').slice(0,12)
mkdirSync("dist/client",{recursive:true})
writeFileSync('dist/client/cache-worker.js',readFileSync('cache-worker.js','utf8').replace('__BUILD__',release))
const root='dist/client/'+release
cpSync('public',root,{recursive:true,filter:path=>!/^public\/art\/(adam|cart|chest|desk|doogh|front[789]?|locker|mehrshad|moza|rahim|rear|rubble|side|sky)\.webp$/.test(path)})
const html=readFileSync('public/index.html','utf8').replace('<head>','<head><base href="/'+release+'/">')
writeFileSync('dist/client/index.html',html)
rmSync(root+'/index.html')
writeFileSync('local.sql',['0000_players','0001_identity','0002_seasons'].map(n=>readFileSync('drizzle/'+n+'.sql','utf8')).join('\n').replaceAll('CREATE TABLE','CREATE TABLE IF NOT EXISTS').replaceAll('CREATE INDEX','CREATE INDEX IF NOT EXISTS'))
const clips=readdirSync('public/audio/dialogue').map(file=>file.replace(/\.mp3$/,''))
await build({entryPoints:['main.js'],define:{DIALOGUE_FILES:JSON.stringify(clips)},outdir:root,format:'esm',splitting:true,bundle:true,minify:true})
await build({entryPoints:['server.js'],outfile:'dist/server/index.js',bundle:true,format:'esm'})
