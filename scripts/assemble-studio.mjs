import {readFile,writeFile,cp,mkdir} from 'node:fs/promises'
import {join,dirname} from 'node:path'
const read=path=>readFile(path,'utf8')
const base='dist', studio='studio-dist'
const sitemap=await read('dist/sitemap.xml')
const routes=new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))
const archive=await read('dist/projects/index.html')
await mkdir('dist/release-directory',{recursive:true})
await writeFile('dist/release-directory/index.html',archive.replaceAll('https://m3mm.net/projects/"','https://m3mm.net/release-directory/"'))
routes.add('https://m3mm.net/release-directory/')
const policy=await read('dist/policies/index.html')
await mkdir('dist/policies/full',{recursive:true})
await writeFile('dist/policies/full/index.html',policy.replaceAll('https://m3mm.net/policies/','https://m3mm.net/policies/full/'))
routes.add('https://m3mm.net/policies/full/')
await cp(join(studio,'_astro'),join(base,'_astro'),{recursive:true})
const urls=[...(await read('studio-dist/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
for(const url of urls){
 const {pathname}=new URL(url)
 // Keep the English homepage from src/pages/index.astro.
 if(pathname==='/') continue
 if(/^\/(workspace|investors|api|_astro|functions)(\/|$)/.test(pathname))throw Error('Reserved route '+pathname)
 const path=join(pathname,'index.html')
 let html=await read(join(studio,path))
 let count=0
 html=html.replace(/<a\s[^>]*>/g,tag=>tag.includes('data-cta=')?tag:tag.replace('<a ','<a data-section="studio" data-cta="studio-'+(++count)+'" '))
 const dest=join(base,path)
 await mkdir(dirname(dest),{recursive:true})
 await writeFile(dest,html)
 routes.add(url)
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...routes].sort().map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log('Installed',urls.length,'studio pages')
