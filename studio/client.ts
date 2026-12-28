import {fillUtmFields} from '../src/lib/prefill'
import {wireCTAs} from '../src/lib/track'
import {plans} from './pricing'
import {catalog} from './catalog'
import {wireMotion} from '../src/lib/motion'
import {validateLead} from '../functions/_lib/validate'
import {createInquirySubmission,isInquiryAccepted,InquiryRetryError,inquiryErrorMessage,showInquiryRecovery} from '../src/lib/inquiry-submission'
const root=document.documentElement,es=root.lang==='es'
const text=(a:string,b:string)=>es?b:a
const get=(id:string)=>document.getElementById(id)!
const save=(k:string,v:string)=>{try{localStorage.setItem(k,v)}catch{}}
const theme=get('theme')
function themeLabel(){
 const mode=root.dataset.theme||'light'
 document.querySelectorAll<HTMLAnchorElement>('a[data-resume],a[data-department]').forEach(a=>{
 const dest=new URL(a.href)
 if(dest.origin!==location.origin){dest.searchParams.set('theme',mode);dest.searchParams.set('lang',root.lang);a.href=dest.href}
 })
 theme.title=text('Theme','Tema')+' · '+(es?({light:'Claro',dark:'Oscuro'}[mode]||mode):mode)
 theme.setAttribute('aria-label',theme.title)
 theme.querySelector('path')!.setAttribute('d',mode==='dark'?'M10 2a8 8 0 1 0 8 8 7 7 0 0 1-8-8':mode==='light'?'M10 5a5 5 0 1 0 .01 0Z':'M10 2a8 8 0 0 1 0 16Z')
 window.dispatchEvent(new Event('m3mm:themechange'))
}
theme.onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
 window.dispatchEvent(new Event('studio:selected'));themeLabel()
}
const language=get('language') as HTMLAnchorElement
language.onclick=()=>save('studio-language',es?'en':'es')
const toggle=get('menuButton'),menu=get('menu')
const mobileMenu=matchMedia('(max-width:1020px)')
function open(on:boolean){
 toggle.setAttribute('aria-expanded',String(on))
 menu.classList.toggle('shown',on)
}
// Start expanded on mobile; the button is an optional collapse control.
open(true)
toggle.hidden=false
root.classList.add('enhanced')
toggle.onclick=()=>open(!menu.classList.contains('shown'))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!e.defaultPrevented&&mobileMenu.matches&&menu.classList.contains('shown')){
  e.preventDefault()
  const active=document.activeElement
  open(false)
  if(!active||active===document.body||menu.contains(active)||active===toggle)toggle.focus()
 }
})
mobileMenu.addEventListener('change',()=>{
 const active=document.activeElement
 open(true)
 if(!mobileMenu.matches&&active===toggle)(menu.querySelector<HTMLElement>('a[aria-current]')||menu.querySelector<HTMLElement>('a'))?.focus()
})
window.addEventListener('studio:restored',themeLabel)
wireMotion();themeLabel();wireCTAs()
document.querySelectorAll<HTMLAnchorElement>('a[data-em-u]').forEach(email=>{email.href='mailto:'+email.dataset.emU+'@'+email.dataset.emH})
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',themeLabel)
const motion=document.querySelector<HTMLButtonElement>('[data-motion-toggle]')!
if(es){
 const localize=()=>{const msg=motion.disabled?'Movimiento reducido':root.dataset.motion==='full'?'Pausar animación':'Reanudar animación';if(motion.textContent!==msg)motion.textContent=msg}
 new MutationObserver(localize).observe(motion,{childList:true});localize()
}
const panels=Array.from(document.querySelectorAll<HTMLDetailsElement>('details[data-service]'))
const diagram=document.querySelector<HTMLElement>('.diagram')
const large=Array.from(document.querySelectorAll<HTMLElement>('.diagram > div'))
const narrow=matchMedia('(max-width:780px)')
function layoutDecks(){
 if(!diagram)return
 const active=panels.findIndex(d=>d.open)
 large.forEach((el,i)=>{
 const target=narrow.matches?panels[i]:diagram
 if(el.parentElement!==target)target.append(el)
 el.hidden=i!==active
 })
 diagram.hidden=active<0||narrow.matches
}
narrow.addEventListener('change',layoutDecks)
panels.forEach((d,n)=>d.querySelector('summary')!.onclick=e=>{e.preventDefault();selectProduct(n)})
layoutDecks()
const decks=Array.from(document.querySelectorAll<HTMLElement>('[data-deck]'))
const selected=catalog.map(()=>0)
function selectProduct(n:number,index=selected[n]){
 const item=catalog[n]?.[index]
 if(!item)return
 selected[n]=index
 const panel=panels[n]
 if(panel){
 panels.forEach((el,k)=>el.open=k===n)
 panel.querySelector('[data-description]')!.textContent=item[es?3:2]
 panel.querySelector('[data-example]')!.textContent=item[es?5:4]
 layoutDecks()
 }
 document.querySelectorAll<HTMLElement>('[data-card]').forEach(card=>card.toggleAttribute('data-active',Number(card.dataset.card)===n))
 document.querySelectorAll<HTMLElement>('[data-packages]').forEach(box=>{
 box.hidden=Number(box.dataset.packages)!==n
 if(!box.hidden)box.querySelectorAll<HTMLElement>('[data-offer]').forEach((offer,k)=>offer.hidden=k!==index)
 })
 decks.filter(el=>Number(el.dataset.deck)===n).forEach(el=>{
 el.querySelectorAll<HTMLElement>('[data-slide]').forEach((slide,k)=>slide.hidden=index!==k)
 el.querySelector<HTMLElement>('[data-count]')!.textContent='0'+(index+1)+' / 0'+catalog[n].length
 })
 document.querySelectorAll<HTMLAnchorElement>('[data-product-link]').forEach(a=>{
 if(Number(a.dataset.productLink)!==n)return
 const href=new URL(a.href)
 href.searchParams.set('product',String(index))
 a.href=href.href
 })
}
document.querySelectorAll<HTMLElement>('[data-card]').forEach(card=>card.onclick=e=>{
 if(!(e.target as Element).closest('a,button'))selectProduct(Number(card.dataset.card))
})
decks.forEach(deck=>{
 const n=Number(deck.dataset.deck)
 function change(step:number){
 selectProduct(n,(selected[n]+step+catalog[n].length)%catalog[n].length)
 }
 deck.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(btn=>btn.onclick=()=>change(Number(btn.dataset.step)))
 deck.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change(e.key==='ArrowRight'?1:-1)}}
 let x=0,y=0
 deck.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 deck.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)*1.5)change(dx<0?1:-1)}
})
function revealService(){
 if(!/^#service-\d+$/.test(location.hash))return
 const panel=document.querySelector<HTMLDetailsElement>(location.hash)
 if(!panel)return
 selectProduct(Number(panel.dataset.service))
 panel.querySelector('summary')?.focus({preventScroll:true})
 panel.scrollIntoView({block:'start'})
}
const initial=Number(location.hash.match(/^#service-(\d+)$/)?.[1]??decks[0]?.dataset.deck)
if(catalog[initial]){
 const index=Number(new URLSearchParams(location.search).get('product'))
 selectProduct(initial,catalog[initial][index]?index:0)
}
window.addEventListener('hashchange',revealService)
document.querySelectorAll<HTMLAnchorElement>('.products a').forEach(a=>a.onclick=()=>{if(a.hash===location.hash)revealService()})
revealService()
const form=document.querySelector<HTMLFormElement>('#intake-form')
if(form){
 const q=new URLSearchParams(location.search)
 fillUtmFields(form)
 const referral=form.querySelector<HTMLInputElement>('[name=referredBy]')!
 if(q.get('ref')){referral.value=q.get('ref')!.slice(0,120);referral.closest('details')!.open=true}
 const intent=form.elements.namedItem('intent') as RadioNodeList
 const service=form.querySelector<HTMLSelectElement>('[name=service]')!
 const selectedBox=form.querySelector<HTMLElement>('[data-selection]')!
 const reviewUrl=form.querySelector<HTMLInputElement>('[name=currentUrl]')!
 const message=form.querySelector<HTMLTextAreaElement>('textarea')!
 if(q.get('review')==='1'||q.has('url'))intent.value='book:free-review'
 if(q.has('url'))reviewUrl.value=q.get('url')!.slice(0,2048)
 const requested=q.get('service')
 if(requested && Array.from(service.options).some(o=>o.value===requested))service.value=requested
 const product=q.get('product')
 const pkg=q.get('package')
 const chosen=service.value && product!==null?catalog[Number(service.value)]?.[Number(product)]:null
 const packageLabel=(n:number,k:number)=>{
 const plan=plans(n,es)[k]
 return plan.name+' · '+plan.price
 }
 let extras=[chosen?.[es?1:0],service.value && pkg && /^[012]$/.test(pkg)?packageLabel(Number(service.value),Number(pkg)):''].filter(Boolean)
 const adjust=()=>{
 const project=intent.value==='book:project',review=intent.value==='book:free-review'
 form.querySelector<HTMLElement>('[data-project]')!.hidden=!project
 form.querySelector<HTMLElement>('[data-url]')!.hidden=!review
 reviewUrl.disabled=!review
 reviewUrl.required=review
 selectedBox.hidden=!service.value
 selectedBox.querySelector('strong')!.textContent=[service.selectedOptions[0].text,...extras].join(' · ')
 form.querySelector<HTMLElement>('[data-prompt]')!.textContent=project?text('What would you like to build or fix?','¿Qué quieres crear o reparar?'):review?text('What should we check?','¿Qué debemos revisar?'):text('Your question','Tu pregunta')
 message.placeholder=project?text('Preparing each estimate takes two hours. Can we automate it?','Cada presupuesto tarda dos horas. ¿Podemos automatizarlo?'):review?text('Customers have trouble booking on mobile.','Mis clientes tienen problemas al reservar desde el móvil.'):text('Ask about timing, pricing or a specific idea.','Pregunta sobre plazos, precios o una idea.')
 form.querySelector<HTMLElement>('[role=status]')!.textContent=''
 }
 form.querySelectorAll('input[name=intent]').forEach(r=>r.addEventListener('change',adjust))
 service.onchange=()=>{extras=[];form.querySelector('details')!.open=false;adjust()}
 selectedBox.querySelector('button')!.onclick=()=>{service.value='';extras=[];adjust()}
 adjust()
 document.querySelectorAll<HTMLButtonElement>('[data-plan]').forEach(btn=>btn.onclick=()=>{
 const n=Number(btn.dataset.area)
 const keepProduct=service.value===String(n)&&chosen&&requested===String(n)
 intent.value='book:project'
 service.value=String(n)
 extras=[keepProduct?chosen[es?1:0]:'',packageLabel(n,Number(btn.dataset.plan))].filter(Boolean)
 adjust()
 message.focus({preventScroll:true})
 form.scrollIntoView({block:'start'})
 })
 const status=form.querySelector<HTMLElement>('[role=status]')!
 const button=form.querySelector<HTMLButtonElement>('button[type=submit]')!
 const preview=import.meta.env.PUBLIC_STUDIO_PREVIEW==='true' || (location.port==='4322' && ['localhost','127.0.0.1','[::1]'].includes(location.hostname))
 button.disabled=false
 button.textContent=preview?text('Preview inquiry','Vista previa de la consulta'):text('Send inquiry','Enviar consulta')
 const submission=createInquirySubmission(undefined,{scope:'studio-contact'})
 form.onsubmit=async e=>{
 e.preventDefault()
 if(button.disabled)return
 const data=Object.fromEntries(new FormData(form)) as Record<string,string>
 if(data.company_website)return
 data.businessType=data.businessType.trim()||text('Individual','Particular')
 if(data.frustration.trim().length<10){status.textContent=text('Please describe the task in at least ten characters.','Describe la tarea en al menos diez caracteres.');return}
 if(intent.value==='general'){data.currentUrl='';data.intent='book:project'}
 data.frustration='['+root.lang+' · '+(intent.value==='book:project'?selectedBox.querySelector('strong')!.textContent:form.querySelector('input[name=intent]:checked + span')!.textContent)+'] '+data.frustration.trim()
 delete data.service
 if(!validateLead(data).ok){status.textContent=text('Check the name, email and website address.','Comprueba el nombre, correo y sitio web.');return}
 if(preview){status.textContent=text('Local preview only. Nothing was sent. ','Vista previa local. No se envió nada. ')+data.frustration;return}
 button.disabled=true
 try{
 const attempt=await submission.prepare(data)
 if(!attempt.accepted){
 const response=await fetch('/api/lead',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json','Idempotency-Key':attempt.key},body:JSON.stringify(data)})
 if(!await isInquiryAccepted(response))throw Error()
 submission.markAccepted(attempt.key)
 }
 status.textContent=text('Request received.','Consulta recibida.')
 }catch(error){
   button.disabled=false
   status.textContent=error instanceof InquiryRetryError?inquiryErrorMessage(error):text('Delivery unconfirmed. Retry without changing your details.','Envío sin confirmar. Vuelve a intentar sin cambiar los datos.')
   showInquiryRecovery(form,status,error,()=>submission.allowSeparate(data))
 }
 }
}
