export interface Project {
	title: string;
	category: string;
	description: string;
	tech: string[];
	/** Toda la tarjeta lleva a este repositorio */
	repo: string;
}

export interface FrontendProject extends Project {
	/** Captura en public/projects (1440×900) */
	image: string;
	/** Texto de la barra de direcciones del marco */
	address: string;
	/** Sitio publicado, si tiene */
	site?: string;
}

export const frontends: FrontendProject[] = [
	{
		title: 'LC Barber',
		category: 'En producción',
		description: 'Sistema de turnos online para una barbería, con reservas, pagos y recordatorios.',
		tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
		image: '/projects/lcbarber.webp',
		address: 'lcbarber.com.ar',
		site: 'https://lcbarber.com.ar',
		repo: 'https://github.com/castilloagus0/Turnero-Frontend',
	},
	{
		title: 'tymly',
		category: 'Landing page',
		description: 'Landing de una plataforma SaaS de gestión de turnos, con animaciones de scroll.',
		tech: ['Astro', 'React', 'Tailwind CSS', 'GSAP'],
		image: '/projects/tymly.webp',
		address: 'tymly',
		repo: 'https://github.com/castilloagus0/turnero-landing',
	},
	{
		title: 'ReclamApp',
		category: 'Proyecto en equipo',
		description: 'Plataforma ciudadana para reportar problemas del barrio y seguir su resolución.',
		tech: ['React', 'Vite', 'Leaflet', 'GSAP'],
		image: '/projects/reclamapp.webp',
		address: 'ReclamApp',
		repo: 'https://github.com/RingelmannP/reclamapp-front',
	},
];

export const backends: Project[] = [
	{
		title: 'Turnero API',
		category: 'LC Barber',
		description: 'API del sistema de turnos: autenticación, reservas, pagos con Mercado Pago y envío de correos.',
		tech: ['NestJS', 'TypeScript', 'TypeORM', 'MySQL', 'JWT'],
		repo: 'https://github.com/castilloagus0/Turnero-Backend',
	},
	{
		title: 'ReclamApp API',
		category: 'Proyecto en equipo',
		description: 'API para la gestión de reclamos ciudadanos, con migraciones y datos iniciales.',
		tech: ['NestJS', 'TypeScript', 'TypeORM', 'MySQL'],
		repo: 'https://github.com/RingelmannP/reclamapp-back',
	},
	{
		title: 'Pagos API',
		category: 'Colaboración',
		description: 'Backend de pagos para e-commerce: integración con Mercado Pago, Payway y Viumi, y envíos con Andreani.',
		tech: ['Node.js', 'Express', 'Mercado Pago', 'MySQL', 'SQL Server'],
		repo: 'https://github.com/Maser-Web/mp-integration-node',
	},
];
