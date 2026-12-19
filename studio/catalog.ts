import {products} from './products'
import {capabilities} from './data'
const first=[
 ['Job dashboard','Panel de tareas'],['Document assistant','Asistente documental'],['Quote follow-up','Seguimiento de ofertas'],['Service website','Sitio de servicios'],['Recovery plan','Plan de recuperación'],['Regression suite','Pruebas de regresión'],['Software audit','Auditoría de software'],['Local SEO','SEO local']
]
const more=[
[
['Inventory tracker','Control de inventario','Track stock across locations and flag shortages.','Controla existencias y detecta faltantes en varias ubicaciones.','A repair shop scans parts as they leave the shelf and gets a reorder list each Friday.','Un taller registra las piezas usadas y recibe una lista de compras cada viernes.'],
['Booking calendar','Agenda de reservas','Match available people, rooms and equipment to each booking.','Asigna personal, salas y equipos a cada reserva.','A music school reserves a piano and a teacher in the same step.','Una escuela de música reserva un piano y un profesor en un solo paso.']
],[
['Support copilot','Asistente de soporte','Draft replies from approved support material for a person to review.','Prepara respuestas con información autorizada para que una persona las revise.','A store owner reviews a suggested reply about a return before sending it.','Una tienda revisa la respuesta sugerida sobre una devolución antes de enviarla.'],
['Invoice reader','Lector de facturas','Extract amounts and due dates from incoming invoices and flag uncertain fields.','Extrae importes y fechas de vencimiento y señala los datos dudosos.','An accountant checks flagged totals beside the original PDF before posting them.','Un contable comprueba los importes señalados junto al PDF antes de registrarlos.']
],[
['Client onboarding','Alta de clientes','Start a standard set of tasks when an agreement is signed.','Inicia una serie de tareas al firmar un contrato.','A design studio creates a project folder, schedules a kickoff and shares a brief.','Un estudio crea una carpeta, agenda una reunión y comparte un resumen.'],
['Weekly reports','Informes semanales','Combine updates from multiple tools on a schedule.','Combina datos de varias herramientas de forma periódica.','A manager receives sales and open orders every Monday without copying spreadsheets.','Cada lunes, la gerencia recibe las ventas y los pedidos pendientes sin copiar hojas de cálculo.']
],[
['Customer portal','Portal de clientes','Give customers secure access to their project files and milestones.','Permite consultar archivos e hitos de cada proyecto con acceso restringido.','A homeowner signs in to review drawings and approve a revised estimate.','Un propietario revisa planos y aprueba un presupuesto actualizado desde su cuenta.'],
['Online store','Tienda en línea','Connect a product catalog to checkout and fulfillment.','Conecta el catálogo con el pago y la entrega.','A bakery offers advance orders with pickup windows and daily quantity limits.','Una panadería acepta pedidos anticipados con horarios de recogida y límites diarios.']
],[
['Private server','Servidor privado','Host internal applications with access controls for each team.','Aloja aplicaciones internas con permisos por equipo.','A small office shares design files while keeping financial records separate.','Una oficina comparte diseños y mantiene separados los registros financieros.'],
['Uptime monitoring','Monitor de disponibilidad','Check essential services and alert the right person when one fails.','Comprueba servicios críticos y avisa al responsable si alguno falla.','An online shop receives an alert when checkout stops responding.','Una tienda recibe un aviso si la página de pago deja de responder.']
],[
['API checks','Pruebas de API','Verify the information exchanged between applications.','Verifica los datos que intercambian las aplicaciones.','A shipping team catches a missing address field before labels print.','Un equipo detecta direcciones incompletas antes de imprimir etiquetas.'],
['Device testing','Pruebas de equipos','Check hardware behavior across software versions.','Comprueba el funcionamiento del hardware con distintas versiones.','A retailer tests receipt printers before rolling out a register update.','Una tienda prueba las impresoras antes de actualizar las cajas.']
],[
['Migration plan','Plan de migración','Move data in stages with checkpoints and a recovery plan.','Traslada datos por etapas con controles y un plan de recuperación.','A clinic tests a small sample before moving its appointment calendar.','Una clínica prueba una muestra antes de trasladar su calendario de citas.'],
['AI feasibility study','Estudio de viabilidad de IA','Compare a proposed AI tool with the existing process on real tasks.','Compara una herramienta de IA con el proceso actual en tareas reales.','A support lead measures response accuracy and review time on sample tickets.','Un responsable mide la precisión y el tiempo de revisión con consultas de prueba.']
],[
['Technical SEO','SEO técnico','Find pages that search engines cannot reach or index.','Detecta páginas que los buscadores no pueden rastrear o indexar.','After a redesign, a shop redirects old product links to their new addresses.','Tras un rediseño, una tienda redirige los enlaces antiguos al catálogo nuevo.'],
['Search reporting','Informes de búsqueda','Track which search queries bring visitors to important pages.','Identifica las búsquedas que llevan visitas a páginas clave.','A landscaper compares clicks for patio and deck searches before planning new content.','Un paisajista compara clics para patios y terrazas antes de preparar contenido.']
]]
export const catalog=products.map((p,n)=>[[...first[n],p[2],p[3],capabilities[n][2],capabilities[n][3]],...more[n]])
