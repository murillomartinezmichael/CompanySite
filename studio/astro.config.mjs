import base from '../astro.config.mjs'
import {readFile,writeFile} from 'node:fs/promises'
const studioFiles = {
 name:'studio-public-files',
 hooks:{
  'astro:build:done':async ({dir,pages})=>{
   const redirects=new URL('_redirects',dir)
   const rules=await readFile(redirects,'utf8')
   await writeFile(redirects,rules.split('\n').filter(line=>!line.includes('resume-career-site')).join('\n'))
   const entries=pages.map(({pathname})=>'<url><loc>'+new URL(pathname,base.site).href+'</loc></url>')
   await writeFile(new URL('sitemap.xml',dir),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries.join('\n')+'</urlset>')
  }
 }
}
export default {...base, integrations:[studioFiles], srcDir:'./studio', outDir:'./studio-dist', cacheDir:'./node_modules/.studio-astro'}
