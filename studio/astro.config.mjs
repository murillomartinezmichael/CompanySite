import base from '../astro.config.mjs'
import {readFile,writeFile} from 'node:fs/promises'
const retired = {
 '/websites/':'/services/web/',
 '/ai-solutions/':'/services/#ai',
 '/es/soluciones-ia/':'/es/servicios/#ai',
 '/roadmap/m3mm-websites/':'/services/web/',
 '/es/proyectos/plan/m3mm-websites/':'/es/servicios/web/'
}
const studioFiles = {
 name:'studio-public-files',
 hooks:{
  'astro:build:done':async ({dir,pages})=>{
   const redirects=new URL('_redirects',dir)
   const rules=await readFile(redirects,'utf8')
   await writeFile(redirects,rules.split('\n').filter(line=>!line.includes('resume-career-site')).join('\n'))
   const entries=pages.filter(({pathname})=>!Object.hasOwn(retired,'/'+pathname.replace(/^\/|\/$/g,'')+'/')).map(({pathname})=>'<url><loc>'+new URL(pathname,base.site).href+'</loc></url>')
   await writeFile(new URL('sitemap.xml',dir),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries.join('\n')+'</urlset>')
  }
 }
}
export default {...base, redirects:retired, integrations:[studioFiles], srcDir:'./studio', outDir:'./studio-dist', cacheDir:'./node_modules/.studio-astro'}
