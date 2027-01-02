/**
 * One list of site destinations, shared by every header and footer.
 *
 * The public site has two page sets (src/pages and studio/pages). Both read
 * this file, so a link added here shows up everywhere. Anything the footer
 * links to must also be reachable from `primaryNav`; tests/build/site-navigation
 * checks that.
 */
export interface NavLink { key: string; label: string; href: string }
export interface NavItem extends NavLink { children: NavLink[] }

export const INSTAGRAM_URL = 'https://www.instagram.com/m3mm.dev/';

/** Legal text lives on the policies page; the footer links straight to each part. */
export const legalLinks = (es = false): NavLink[] => es
  ? [
    { key: 'privacy', label: 'Política de privacidad', href: '/es/politicas/#privacy-policy' },
    { key: 'terms', label: 'Términos del servicio', href: '/es/politicas/#terms-of-service' },
    { key: 'accessibility', label: 'Accesibilidad', href: '/es/accesibilidad/' },
  ]
  : [
    { key: 'privacy', label: 'Privacy Policy', href: '/policies/#privacy-policy' },
    { key: 'terms', label: 'Terms of Service', href: '/policies/#terms-of-service' },
    { key: 'accessibility', label: 'Accessibility', href: '/accessibility/' },
  ];

export const primaryNav = (es = false): NavItem[] => es
  ? [
    { key: 'home', label: 'Inicio', href: '/es/', children: [
      { key: 'philosophy', label: 'Nuestra filosofía', href: '/es/#philosophy' },
      { key: 'services', label: 'Nuestros servicios', href: '/es/#home-services' },
      { key: 'projects', label: 'Proyectos destacados', href: '/es/#released' },
      { key: 'why', label: 'Por qué elegir M³MM', href: '/es/#why' },
      { key: 'how', label: 'Cómo funciona', href: '/es/#how-it-works' },
      { key: 'about', label: 'Sobre M³MM', href: '/es/#about' },
    ] },
    { key: 'services', label: 'Servicios', href: '/es/servicios/', children: [
      { key: 'web', label: 'Desarrollo web', href: '/es/servicios/#service-3' },
      { key: 'software', label: 'Software a medida', href: '/es/servicios/#service-0' },
      { key: 'ai', label: 'Soluciones de IA', href: '/es/servicios/#ai' },
      { key: 'systems', label: 'Ingeniería e infraestructura', href: '/es/servicios/#service-4' },
      { key: 'packages', label: 'Paquetes y precios', href: '/es/servicios/#packages' },
    ] },
    { key: 'projects', label: 'Proyectos', href: '/es/proyectos/', children: [
      { key: 'aries', label: 'Aries Outdoor Living', href: '/es/proyectos/#aries' },
      { key: 'big7', label: 'Big 7 Construction', href: '/es/proyectos/#big7' },
      { key: 'engineering', label: 'Proyectos de ingeniería', href: '/es/proyectos/#experience' },
      { key: 'ai', label: 'Sistemas de IA', href: '/es/proyectos/#ai-systems' },
      { key: 'roadmaps', label: 'Planes', href: '/es/planes/' },
      { key: 'roadmap-projects', label: 'Plan de proyectos', href: '/es/proyectos/plan/' },
      { key: 'roadmap-infrastructure', label: 'Plan de infraestructura', href: '/es/planes/infraestructura/' },
    ] },
    { key: 'about', label: 'Nosotros', href: '/es/nosotros/', children: [
      { key: 'studio', label: 'Sobre M³MM', href: '/es/nosotros/' },
      { key: 'approach', label: 'Cómo trabajamos (EN)', href: '/process/' },
      { key: 'resume', label: 'Currículum de ingeniería (EN)', href: '/resume/' },
      { key: 'policies', label: 'Políticas', href: '/es/politicas/' },
      { key: 'accessibility', label: 'Accesibilidad', href: '/es/accesibilidad/' },
    ] },
    { key: 'contact', label: 'Contacto', href: '/es/contacto/', children: [
      { key: 'form', label: 'Inicia tu proyecto', href: '/es/contacto/#intake' },
      { key: 'faq', label: 'Preguntas frecuentes', href: '/es/contacto/#faq' },
      { key: 'review', label: 'Revisión web gratuita', href: '/es/revision/' },
      { key: 'instagram', label: 'Instagram', href: INSTAGRAM_URL },
    ] },
  ]
  : [
    { key: 'home', label: 'Home', href: '/', children: [
      { key: 'philosophy', label: 'Our Philosophy', href: '/#philosophy' },
      { key: 'services', label: 'Our Services', href: '/#home-services' },
      { key: 'projects', label: 'Featured Projects', href: '/#released' },
      { key: 'why', label: 'Why Choose M³MM', href: '/#why' },
      { key: 'how', label: 'How It Works', href: '/#how-it-works' },
      { key: 'about', label: 'About M³MM', href: '/#about' },
    ] },
    { key: 'services', label: 'Services', href: '/services/', children: [
      { key: 'web', label: 'Website Development', href: '/services/#service-3' },
      { key: 'software', label: 'Custom Software', href: '/services/#service-0' },
      { key: 'ai', label: 'AI Solutions', href: '/services/#ai' },
      { key: 'systems', label: 'Engineering & Infrastructure', href: '/services/#service-4' },
      { key: 'packages', label: 'Packages & Pricing', href: '/services/#packages' },
    ] },
    { key: 'projects', label: 'Projects', href: '/projects/', children: [
      { key: 'aries', label: 'Aries Outdoor Living', href: '/projects/#aries' },
      { key: 'big7', label: 'Big 7 Construction', href: '/projects/#big7' },
      { key: 'engineering', label: 'Engineering Projects', href: '/projects/#experience' },
      { key: 'ai', label: 'AI Systems', href: '/projects/#ai-systems' },
      { key: 'roadmaps', label: 'Roadmaps', href: '/roadmaps/' },
      { key: 'roadmap-projects', label: 'Project Roadmap', href: '/roadmap/' },
      { key: 'roadmap-infrastructure', label: 'Infrastructure Roadmap', href: '/roadmaps/infrastructure/' },
    ] },
    { key: 'about', label: 'About', href: '/about/', children: [
      { key: 'studio', label: 'About M³MM', href: '/about/' },
      { key: 'approach', label: 'Our Approach', href: '/process/' },
      { key: 'resume', label: 'Engineering Résumé', href: '/resume/' },
      { key: 'policies', label: 'Policies', href: '/policies/' },
      { key: 'accessibility', label: 'Accessibility', href: '/accessibility/' },
    ] },
    { key: 'contact', label: 'Contact', href: '/contact/', children: [
      { key: 'form', label: 'Start a Project', href: '/contact/#intake' },
      { key: 'faq', label: 'FAQs', href: '/contact/#faq' },
      { key: 'review', label: 'Free Website Review', href: '/audit/' },
      { key: 'instagram', label: 'Instagram', href: INSTAGRAM_URL },
    ] },
  ];

export const footerColumns = (es = false): { title: string; links: NavLink[] }[] => es
  ? [
    { title: 'Empresa', links: [
      { key: 'about', label: 'Sobre nosotros', href: '/es/nosotros/' },
      { key: 'process', label: 'Cómo trabajamos (EN)', href: '/process/' },
    ] },
    { title: 'Explorar', links: [
      { key: 'services', label: 'Servicios', href: '/es/servicios/' },
      { key: 'projects', label: 'Proyectos', href: '/es/proyectos/' },
    ] },
    { title: 'Recursos', links: [
      { key: 'roadmaps', label: 'Planes', href: '/es/planes/' },
      { key: 'roadmap-projects', label: 'Plan de proyectos', href: '/es/proyectos/plan/' },
      { key: 'roadmap-infrastructure', label: 'Plan de infraestructura', href: '/es/planes/infraestructura/' },
    ] },
    { title: 'Contacto', links: [
      { key: 'contact', label: 'Contáctanos', href: '/es/contacto/' },
      { key: 'faq', label: 'Preguntas frecuentes', href: '/es/contacto/#faq' },
      { key: 'social', label: 'Instagram', href: INSTAGRAM_URL },
    ] },
  ]
  : [
    { title: 'Company', links: [
      { key: 'about', label: 'About Us', href: '/about/' },
      { key: 'process', label: 'Our Approach', href: '/process/' },
    ] },
    { title: 'Explore', links: [
      { key: 'services', label: 'Services', href: '/services/' },
      { key: 'projects', label: 'Projects', href: '/projects/' },
    ] },
    { title: 'Resources', links: [
      { key: 'roadmaps', label: 'Roadmaps', href: '/roadmaps/' },
      { key: 'roadmap-projects', label: 'Project Roadmap', href: '/roadmap/' },
      { key: 'roadmap-infrastructure', label: 'Infrastructure Roadmap', href: '/roadmaps/infrastructure/' },
    ] },
    { title: 'Get in Touch', links: [
      { key: 'contact', label: 'Contact Us', href: '/contact/' },
      { key: 'faq', label: 'FAQs', href: '/contact/#faq' },
      { key: 'social', label: 'Instagram', href: INSTAGRAM_URL },
    ] },
  ];

/** Which top-level item a page belongs to. Accepts either language, with or without a trailing slash. */
export function activeSection(path: string): string {
  const p = '/' + path.replace(/^\/(es(?=\/|$))?\/?/, '').replace(/\/$/, '');
  const within = (...roots: string[]) => roots.some(root => p === root || p.startsWith(root + '/'));
  if (p === '/') return 'home';
  if (within('/services', '/servicios', '/compare', '/start', '/for')) return 'services';
  if (within('/projects', '/proyectos', '/roadmap', '/roadmaps', '/planes', '/release-directory')) return 'projects';
  if (within('/about', '/nosotros', '/process', '/policies', '/politicas', '/accessibility', '/accesibilidad', '/resume')) return 'about';
  if (within('/contact', '/contacto', '/audit', '/revision')) return 'contact';
  return '';
}
