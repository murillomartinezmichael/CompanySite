/**
 * Engineering work shown under Featured Projects on the homepage and in full on
 * /projects/. One entry per project, so both places tell the same story:
 *   question  the everyday problem it answers
 *   plain     what it did, for someone who does not write software
 *   detail    the technical version, shown under "Technical details"
 * Every figure here was already published; do not add one without a source.
 */
export type Pair = readonly [en: string, es: string];
export interface ExperienceItem {
  id: string;
  art?: 'portals' | 'devops' | 'defects' | 'testing' | 'assistant';
  /** Fragment on the services page for the service this work belongs to. */
  service: { hash: string; name: Pair };
  name: Pair;
  question: Pair;
  plain: Pair;
  detail: Pair;
}

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'engineering-portals',
    art: 'portals',
    service: { hash: 'service-0', name: ['Software engineering', 'Ingeniería de software'] },
    name: ['Engineering Portals', 'Portales de ingeniería'],
    question: ['Are tools and documents spread all over?', '¿Herramientas y documentos por todas partes?'],
    plain: [
      'Two internal websites gave engineers one place for their tools and instructions. One of them pointed out missing pieces before anyone started a four-hour job.',
      'Dos sitios internos reunieron las herramientas y las instrucciones del equipo. Uno de ellos avisaba de las piezas que faltaban antes de iniciar un trabajo de cuatro horas.',
    ],
    detail: [
      'The first portal used C#, Razor Pages and PostgreSQL, and checked dependencies before a four-hour build. The second paired ASP.NET Core APIs with React, TypeScript, Entity Framework Core and Docker, and had more than 400 automated tests.',
      'El primero usaba C#, Razor Pages y PostgreSQL, y comprobaba las dependencias antes de una compilación de cuatro horas. El segundo combinaba API de ASP.NET Core con React, TypeScript, Entity Framework Core y Docker, con más de 400 pruebas automatizadas.',
    ],
  },
  {
    id: 'devops-optimization',
    art: 'devops',
    service: { hash: 'service-4', name: ['Systems engineering', 'Ingeniería de sistemas'] },
    name: ['DevOps Optimization', 'Optimización de DevOps'],
    question: ['Do updates take too long to get out?', '¿Las actualizaciones tardan demasiado?'],
    plain: [
      'Software for gaming machines was ready in half the time, because several versions could be prepared at once instead of one after another.',
      'El software para máquinas de juego estaba listo en la mitad del tiempo, porque se preparaban varias versiones a la vez en lugar de una tras otra.',
    ],
    detail: [
      'Parallel builds on an upgraded server cut delivery time in half for Linux images. Jenkins ran PHP, Perl and Bash scripts, and custom SVN tools automated branching and change reports. Release coordination covered Jira defects, QA handoffs, smoke tests and status updates in Confluence.',
      'Las compilaciones en paralelo en un servidor mejorado redujeron a la mitad el tiempo de entrega de las imágenes de Linux. Jenkins ejecutaba scripts de PHP, Perl y Bash, y herramientas de SVN automatizaban la creación de ramas y los informes de cambios. La coordinación abarcaba incidencias en Jira, entregas a QA, pruebas básicas e informes en Confluence.',
    ],
  },
  {
    id: 'ai-defect-analysis',
    art: 'defects',
    service: { hash: 'ai', name: ['AI solutions', 'Soluciones de IA'] },
    name: ['AI Defect Analysis', 'Análisis de fallos con IA'],
    question: ['Something broke. Who should look at it?', 'Algo falló. ¿Quién debería revisarlo?'],
    plain: [
      'An AI tool suggests the best people to fix a problem. Checked against about 200 past problems, the right person was in its top three 85% of the time.',
      'Una herramienta de IA sugiere quién puede resolver un problema. En unos 200 casos pasados, la persona correcta estuvo entre las tres primeras sugerencias el 85 % de las veces.',
    ],
    detail: [
      'The tool ranked developers from code changes and review history. Related diagnostic tools analyzed support logs and matched known issues against SQL Server records. A separate Python workflow examined machine logs for early signs of failure.',
      'La herramienta ordenaba a los responsables según los cambios y las revisiones de código. Otras herramientas analizaban registros de soporte y buscaban fallos conocidos en SQL Server. Un proceso en Python examinaba los registros de las máquinas para detectar señales tempranas de avería.',
    ],
  },
  {
    id: 'automated-testing',
    art: 'testing',
    service: { hash: 'service-5', name: ['Quality engineering', 'Control de calidad'] },
    name: ['Automated Software Testing', 'Pruebas de software automatizadas'],
    question: ['Still repeating the same checks by hand?', '¿Aún repites las mismas comprobaciones a mano?'],
    plain: [
      'A person does the check once while it is recorded. AI turns the recording into a test, a person approves it, and from then on it can run again without AI.',
      'Una persona hace la comprobación una vez mientras se graba. La IA convierte la grabación en una prueba, alguien la aprueba y después puede repetirse sin IA.',
    ],
    detail: [
      'Each run produced an HTML report without another model call. A .NET client and server coordinated Python tests over SSH. In a separate QA project, AI helped turn more than 2,300 historical defects into 50 tests for risk-based checks across three product lines.',
      'Cada ejecución generaba un informe HTML sin volver a consultar al modelo. Un cliente y un servidor .NET coordinaban pruebas en Python por SSH. En otro proyecto, la IA ayudó a convertir más de 2.300 incidencias en 50 pruebas para evaluar riesgos en tres líneas de producto.',
    ],
  },
  {
    id: 'ai-systems',
    art: 'assistant',
    service: { hash: 'ai', name: ['AI solutions', 'Soluciones de IA'] },
    name: ['AI Systems for Teams', 'Sistemas de IA para equipos'],
    question: ['Checking five apps to answer one question?', '¿Cinco aplicaciones para responder una pregunta?'],
    plain: [
      'One request to an AI assistant gathers the answer from all of a team’s tools. People still approve every change and every message that goes out.',
      'Una sola petición a un asistente de IA reúne la respuesta de todas las herramientas del equipo. Las personas siguen aprobando cada cambio y cada mensaje que se envía.',
    ],
    detail: [
      'Claude Code pulled together a ticket, its code reviews and its build results. MCP connectors and REST APIs linked Jira, Confluence, Jenkins, Review Board, SVN and Microsoft 365. Custom skills, agents and scheduled reports ran with access limits, cost tracking and checks for missed jobs.',
      'Claude Code reunía una incidencia, sus revisiones de código y los resultados de compilación. Conectores MCP y API REST enlazaban Jira, Confluence, Jenkins, Review Board, SVN y Microsoft 365. Las habilidades, los agentes y los informes programados incluían límites de acceso, control de costes y detección de tareas pendientes.',
    ],
  },
  {
    id: 'embedded-software',
    service: { hash: 'service-0', name: ['Software engineering', 'Ingeniería de software'] },
    name: ['Embedded Software', 'Software embebido'],
    question: ['Does the software need to talk to a real machine?', '¿El software debe comunicarse con una máquina?'],
    plain: [
      'Games were connected to the parts inside the machine: the ticket printer, the bill reader and the accounting system.',
      'Los juegos se conectaban con las piezas de la máquina: la impresora de recibos, el lector de billetes y el sistema de contabilidad.',
    ],
    detail: [
      'C++ plugins and C# interfaces connected Unity games on embedded Linux to printers, bill validators, memory and accounting servers. The shared platform supported poker, bingo, slots and skill games. Field investigations traced failures across Unity logs, persistent memory, firmware and SAS device communications for studios worldwide.',
      'Complementos de C++ e interfaces de C# conectaban juegos de Unity en Linux embebido con impresoras, validadores de billetes, memoria y servidores de contabilidad. La plataforma común admitía póquer, bingo, tragamonedas y juegos de habilidad. El soporte a estudios de distintos países rastreaba fallos en registros de Unity, memoria persistente, firmware y comunicaciones SAS.',
    ],
  },
  {
    id: 'hardware-testing',
    service: { hash: 'service-5', name: ['Quality engineering', 'Control de calidad'] },
    name: ['Hardware Testing', 'Pruebas de hardware'],
    question: ['Will new equipment hold up?', '¿Resistirá el equipo nuevo?'],
    plain: [
      'New machine parts went through long tests on real equipment. The companies that make them saw the results before the parts went into production.',
      'Las piezas nuevas pasaban pruebas prolongadas en equipos reales. Los fabricantes veían los resultados antes de que entraran en producción.',
    ],
    detail: [
      'Tests covered operating system images, storage, card readers and printer firmware, driven by Python and Bash scripts on Linux. Printer integration also covered local currencies, ticket layouts, translations and accented characters for markets including France, Argentina and the Philippines.',
      'Las pruebas cubrían imágenes del sistema, almacenamiento, lectores de tarjetas y firmware de impresoras, con scripts de Python y Bash en Linux. La integración de impresoras también abarcaba monedas, formatos de recibos, traducciones y acentos para mercados como Francia, Argentina y Filipinas.',
    ],
  },
  {
    id: 'release-tools',
    service: { hash: 'service-4', name: ['Systems engineering', 'Ingeniería de sistemas'] },
    name: ['Tools for Release Teams', 'Herramientas para preparar versiones'],
    question: ['Need to see what is inside a file?', '¿Necesitas ver qué contiene un archivo?'],
    plain: [
      'Two tools let the release team look inside protected software files. Shared building blocks handled waiting jobs and email alerts.',
      'Dos herramientas permitían al equipo revisar archivos de software protegidos. Componentes comunes gestionaban las tareas en espera y los avisos por correo.',
    ],
    detail: [
      'The file-processing service used ASP.NET Core and the Windows desktop tool used WPF; both inspected encrypted build files. Shared .NET libraries handled queues and email notifications. Outside AGS, the studio’s own Linux lab runs virtual machines, databases and local AI models to test how services work together.',
      'El servicio de archivos usaba ASP.NET Core y la aplicación de Windows, WPF; ambos revisaban archivos de compilación cifrados. Bibliotecas de .NET gestionaban colas y avisos por correo. Fuera de AGS, el laboratorio Linux del estudio permite probar máquinas virtuales, bases de datos y modelos locales de IA en conjunto.',
    ],
  },
];
