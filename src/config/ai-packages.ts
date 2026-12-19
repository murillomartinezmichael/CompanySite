export const aiPackages = [
  {
    id: 'setup', usd: 750,
    name: ['Assistant setup', 'Configuración de asistente'],
    scope: ['Set up Claude or ChatGPT for one person or a small team.', 'Configuramos Claude o ChatGPT para una persona o un equipo pequeño.'],
    includes: [
      ['One workspace with access settings', 'Un espacio de trabajo con permisos'],
      ['One reusable skill or custom instruction set', 'Una habilidad o conjunto de instrucciones reutilizable'],
      ['Guided handoff with example tasks', 'Sesión de entrega con ejemplos']
    ]
  },
  {
    id: 'workflow', usd: 2500,
    name: ['Connected workflow', 'Flujo conectado'],
    scope: ['Connect an AI agent to your existing tools for one recurring workflow.', 'Conectamos un agente de IA a tus herramientas para un proceso recurrente.'],
    includes: [
      ['One bot or agent with up to two integrations', 'Un bot o agente con hasta dos integraciones'],
      ['Scheduled tasks and approval rules', 'Tareas programadas y reglas de aprobación'],
      ['Test cases, error alerts and team training', 'Pruebas, alertas de errores y formación']
    ]
  },
  {
    id: 'system', usd: 6000,
    name: ['Company AI system', 'Sistema de IA empresarial'],
    scope: ['Build an AI system across teams, on your servers, in the cloud or both.', 'Creamos un sistema para varios equipos, en servidores propios, en la nube o en ambos.'],
    includes: [
      ['Architecture, data connections and role-based access', 'Arquitectura, conexiones de datos y permisos por rol'],
      ['Custom agents, workflows and monitoring', 'Agentes personalizados, flujos y supervisión'],
      ['Staged rollout, documentation and handoff', 'Despliegue por etapas, documentación y entrega']
    ]
  }
] as const;
export function aiPrice(usd:number,es:boolean){
  return (es?'Desde ':'From ')+'$'+usd.toLocaleString('en-US')+' USD';
}
