import {readFileSync} from 'node:fs'
import {expect,it} from 'vitest'
import {aiPackages,aiPrice} from '../../src/config/ai-packages'

for (const [route,es] of [['services',false],['es/servicios',true]] as const){
  it(route+' publishes each AI price with its matching inquiry',()=>{
    const html=readFileSync(new URL('../../dist/'+route+'/index.html',import.meta.url),'utf8')
    expect(aiPackages.map(t=>t.usd)).toEqual([750,2500,6000])
    // The AI section shares the services page, which already has its own id="packages".
    expect(html.match(/ id="packages"/g)).toHaveLength(1)
    for(const id of ['ai','ai-packages'])expect(html.match(new RegExp(' id="'+id+'"','g'))).toHaveLength(1)
    for(const word of es?['habilidades','hooks','recursos','agentes']:['skills','hooks','resources','agents'])expect(html).toContain(word)
    aiPackages.forEach((tier,i)=>{
      const card=html.split('<article').find(tag=>tag.includes('data-cta="ai-'+tier.id+'"'))
      expect(card).toContain(tier.name[es?1:0])
      expect(card).toContain(aiPrice(tier.usd,es))
      expect(card?.replaceAll('&amp;','&')).toContain((es?'/es/contacto/':'/contact/')+'?service=1&package='+i+'#intake')
    })
  })
}

it('sends the retired AI pages to the AI section of the services page',()=>{
  const redirects=readFileSync(new URL('../../public/_redirects',import.meta.url),'utf8')
  for(const [from,to] of [['/ai-solutions','/services/#ai'],['/es/soluciones-ia','/es/servicios/#ai']])
    for(const slash of ['','/'])expect(redirects).toContain('\n'+from+slash+' '+to+' 301\n')
  expect(readFileSync(new URL('../../dist/sitemap.xml',import.meta.url),'utf8')).not.toMatch(/ai-solutions|soluciones-ia/)
})
