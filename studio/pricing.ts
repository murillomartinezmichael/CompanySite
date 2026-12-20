import {aiPackages,aiPrice} from '../src/config/ai-packages'
const quotes=[
['Prototype one workflow','Build a shared app with user roles','Connect existing systems and migrate records'],
['Test an assistant on sample data','Connect approved sources and add access controls','Deploy a monitored local or cloud system'],
['Schedule one recurring task','Connect forms, calendars and customer records','Add approvals, error alerts and retries across teams'],
['One mobile-friendly page or refresh with a contact form, search titles and share preview','Service pages, a project gallery and quote requests routed to your team','Custom booking, customer accounts or a portal connected to your existing tools'],
['Review backup and recovery risks','Set up a server and scheduled backups','Add monitoring and test disaster recovery'],
['Review the highest-risk user journey','Automate key regression tests','Integrate release checks with the build pipeline'],
['Review tools and costs','Compare vendors and plan a migration','Guide deployment and train the team'],
['Audit indexing and page structure','Improve local and service pages','Track search performance and refine content']
]
const spanish=[
['Prototipo de un proceso','Aplicación compartida con roles','Integración de sistemas y migración de datos'],
['Prueba con datos de muestra','Fuentes autorizadas y permisos','Sistema supervisado local o en la nube'],
['Programación de una tarea periódica','Conexión de formularios, agendas y clientes','Aprobaciones, alertas y reintentos entre equipos'],
['Página nueva o renovada para móviles con formulario, títulos SEO y vista previa al compartir','Páginas de servicios, galería y solicitudes de presupuesto enviadas al equipo','Reservas, cuentas de clientes o un portal conectado a tus herramientas'],
['Revisión de riesgos de recuperación','Servidor y copias periódicas','Supervisión y pruebas de recuperación'],
['Revisión del flujo de mayor riesgo','Pruebas automatizadas de regresión','Verificación integrada en cada compilación'],
['Revisión de herramientas y costes','Comparación de proveedores y plan de migración','Asistencia en el despliegue y formación'],
['Revisión de indexación y estructura','Mejoras en páginas locales y de servicios','Seguimiento y ajustes de contenido']
]

const starts=[
 [1000,3500,7500],
 [],
 [300,1200,3500],
 [500,1000,2000],
 [350,1500,4000],
 [400,1500,4000],
 [200,850,2500],
 [250,750,1500]
]
export function plans(n:number,es:boolean){
 if(n===1)return aiPackages.map(tier=>({name:tier.name[es?1:0],scope:tier.scope[es?1:0],price:aiPrice(tier.usd,es)}))
 const t=(en:string,sp:string)=>es?sp:en
 const money=(amount:number)=>'$'+amount.toLocaleString('en-US')+' USD'
 return (es?spanish:quotes)[n].map((scope,k)=>({
 scope,
 name:(es?['Esencial','Empresa','A medida']:['Essentials','Business','Custom'])[k],
 price:n===3&&k===1?'$1,000–$2,000 USD':(n===3&&k===2?t('Over ','Más de '):t('From ','Desde '))+money(starts[n][k])
 }))
}
export function terms(es:boolean){
 return es?'Precios propuestos por proyecto en USD. El alcance se confirma antes de comenzar. El hardware, el alojamiento, las licencias, el uso de IA y el soporte continuo se presupuestan aparte.':'Proposed prices per project in USD. Scope is confirmed before work begins. Hardware, hosting, licenses, AI usage and ongoing support are priced separately.'
}
