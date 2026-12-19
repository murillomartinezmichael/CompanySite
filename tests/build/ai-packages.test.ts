import {readFileSync} from 'node:fs'
import {expect,it} from 'vitest'
import {aiPackages,aiPrice} from '../../src/config/ai-packages'

for (const [route,es] of [['ai-solutions',false],['es/soluciones-ia',true]] as const){
  it(route+' publishes each AI price with its matching inquiry',()=>{
    const html=readFileSync(new URL('../../dist/'+route+'/index.html',import.meta.url),'utf8')
    expect(aiPackages.map(t=>t.usd)).toEqual([750,2500,6000])
    expect(html).toContain('id="packages"')
    aiPackages.forEach((tier,i)=>{
      const card=html.split('<article').find(tag=>tag.includes('data-cta="ai-'+tier.id+'"'))
      expect(card).toContain(tier.name[es?1:0])
      expect(card).toContain(aiPrice(tier.usd,es))
      expect(card?.replaceAll('&amp;','&')).toContain((es?'/es/contacto/':'/contact/')+'?service=1&package='+i+'#intake')
    })
  })
}
