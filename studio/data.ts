import {careerOrigin} from './departments'
import {ENVIRONMENT_AREAS} from '../src/config/environment'
import {DROPS as releases} from '../src/config/roadmap'
export const DROPS = releases.map(d => d.category === 'Career'
 ? {...d, name:'Résumé & career site', url:careerOrigin+'/'}
 : d)
export const routes = [
  ['', '', 'Home', 'Inicio'],['services','servicios','Services','Servicios'],['ai-solutions','soluciones-ia','AI Solutions','Soluciones IA'],['projects','proyectos','Projects','Proyectos'],['about','nosotros','About','Nosotros'],['contact','contacto','Contact','Contacto'],['policies','politicas','Policies','Políticas'],['accessibility','accesibilidad','Accessibility','Accesibilidad'],['audit','revision','Free review','Revisión gratis'],['roadmaps','planes','Roadmaps','Planes'],
 ['roadmap','proyectos/plan','Project roadmap','Plan de proyectos'],
 ['roadmaps/infrastructure','planes/infraestructura','Infrastructure','Infraestructura'],
 ...ENVIRONMENT_AREAS.map(a=>['roadmaps/infrastructure/'+a.slug,'planes/infraestructura/'+a.slug,a.title,a.title]),
 ...DROPS.map(d=>{
 const slug=d.category==='Career'?'resume-career-site':d.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
 return ['roadmap/'+slug,'proyectos/plan/'+slug,d.name,d.category==='Career'?'Currículum y portafolio':d.name]
 })
]
export function url(i:number,es:boolean) {
  const slug=routes[i][es?1:0]
  return (es?'/es/':'/')+(slug?slug+'/':'')
}
export const capabilities=[
['Software engineering','Ingeniería de software','Replace scattered job sheets with one application for assignments, deadlines and approvals.','Reúne tareas, fechas y aprobaciones en una aplicación en lugar de repartirlas entre varias hojas de cálculo.','C# · .NET · TypeScript','app'],
['AI implementation','Implementación de IA','Give a solo consultant or an entire team an assistant that searches approved documents and cites the source.','Un asistente para una persona o un equipo que consulta documentos autorizados y cita sus fuentes.','Local models · APIs · RAG','flow'],
['Business automation','Automatización','Turn each estimate request into an assigned task and remind the owner when a quote needs a follow-up.','Convierte cada solicitud de presupuesto en una tarea y avisa al responsable cuando haga falta dar seguimiento.','Webhooks · Python · n8n','flow'],
['Web development','Desarrollo web','Help a homeowner compare finished projects, choose a service and request an estimate from a phone.','Ayuda a comparar proyectos terminados, elegir un servicio y pedir un presupuesto desde el teléfono.','Astro · React · CSS','web'],
['Systems engineering','Ingeniería de sistemas','Plan where applications and data should live, then test backups and recovery before relying on them.','Define dónde alojar las aplicaciones y los datos. Comprueba las copias de seguridad y la recuperación.','Linux · Docker · Proxmox','app'],
['Quality engineering','Control de calidad','Turn the steps a tester repeats before each release into a reusable test with a clear failure report.','Automatiza las pruebas repetitivas de cada versión y genera un informe claro de los errores.','xUnit · NUnit · Python','flow'],
['Technical consulting','Consultoría técnica','Map the tools already in use and decide which parts to keep, connect or replace before buying more software.','Analiza las herramientas actuales y decide qué conservar, conectar o cambiar antes de comprar más software.','Architecture · APIs · SQL','web'],
['Search engine optimization (SEO)','Posicionamiento en buscadores (SEO)','Help nearby customers find the right service page. We fix indexing issues, improve page titles and track which searches bring people to your site.','Ayudamos a clientes cercanos a encontrar tus servicios. Corregimos problemas de indexación, mejoramos los títulos y medimos qué búsquedas generan visitas.','Google Search Console · Local SEO · Schema.org','web']
]
export const questions=[
['What does a project cost?','¿Cuánto cuesta un proyecto?','A one-page site starts at $500 USD. Business sites typically cost $1,000–$2,000 USD. Software, AI integrations and larger websites are quoted after a scope review.','Una página sencilla cuesta desde 500 USD. Los sitios empresariales suelen costar entre 1.000 y 2.000 USD. El software, la IA y los sitios más grandes se cotizan según el alcance.'],
['What does the free review include?','¿Qué incluye la revisión gratuita?','M³MM checks speed, mobile usability and how easy it is to make an inquiry. The studio emails a five-minute video as soon as possible.','M³MM revisa la velocidad, el uso en el móvil y la facilidad para contactar. Envía un video de cinco minutos por correo lo antes posible.'],
['Can one person use a private AI system?','¿Una sola persona puede usar IA privada?','Yes. The first step is checking the task, hardware and privacy needs. A local model may work, or a simpler automation may be enough.','Sí. Primero se revisan la tarea, el equipo y la privacidad. Un modelo local puede ser útil o puede bastar con una automatización sencilla.'],
['How long will it take?','¿Cuánto tardará?','M³MM reviews the work, dependencies and delivery dates with the client before a build begins.','M³MM revisa el alcance, las dependencias y las fechas de entrega con el cliente antes de comenzar.'],
['What happens after launch?','¿Qué pasa después del lanzamiento?','Agree on handover, maintenance and support needs when defining the scope. Include any existing software or providers in the inquiry.','La entrega, el mantenimiento y el soporte se acuerdan al definir el alcance. Indica las herramientas y los proveedores actuales en la consulta.']
]
export const serviceStart=routes.length
export const slugs=['software','ai','automation','web','systems','quality','consulting','seo']
slugs.forEach((slug,n)=>routes.push(['services/'+slug,'servicios/'+['software','ia','automatizacion','web','sistemas','calidad','consultoria','seo'][n],capabilities[n][0],capabilities[n][1]]))
