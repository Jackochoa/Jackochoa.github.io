/* This module is imported by client components, so it must stay free of
 * runtime dependencies. The shape below is validated against a Zod schema in
 * `content.schema.ts`, which only the test suite loads. */

export type Locale = "en" | "es";

export type ProjectMedia = {
  path: string;
  type: string;
  alt: string;
  caption: string;
  aspectRatio: string;
};

export type ProjectCase = {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  outcome: string;
  category: string;
  stack: string[];
  scope: string;
  status: string;
  projectType: string;
  role: string;
  services: string[];
  proof: string[];
  media: ProjectMedia[];
  architectureSummary: string;
  privacyNotes: string;
  year: string;
  problem: string;
  decisions: string[];
  evidence: string[];
  lessons: string[];
};

type ProjectSlug = "e-grua" | "briquette-lms" | "rust-dashboard" | "mitocircos-studio";

const projectMedia = {
  en: {
    "e-grua": [
      { path: "/images/egrua-client-request.webp", type: "screenshot", alt: "E-Grúa customer request screen on mobile.", caption: "Customer request flow for field service.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-operator-panel.webp", type: "screenshot", alt: "E-Grúa operator panel on mobile.", caption: "Operator panel for reviewing and coordinating services.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-admin-dashboard.webp", type: "screenshot", alt: "E-Grúa administration dashboard.", caption: "Administration dashboard for operational oversight.", aspectRatio: "1440 / 900" },
    ],
    "briquette-lms": [
      { path: "/images/briquette-student-dashboard.webp", type: "screenshot", alt: "Briquette LMS student dashboard.", caption: "Student dashboard for modules and progress.", aspectRatio: "1588 / 729" },
      { path: "/images/briquette-login.webp", type: "screenshot", alt: "Briquette LMS login screen.", caption: "Role-aware access to the learning system.", aspectRatio: "1470 / 718" },
      { path: "/images/briquette-admin-dashboard.webp", type: "screenshot", alt: "Briquette LMS administration dashboard in a QA environment.", caption: "Administration panel in a QA environment.", aspectRatio: "1440 / 2337" },
      { path: "/images/briquette-teacher-dashboard.webp", type: "screenshot", alt: "Briquette LMS teacher dashboard in a QA environment.", caption: "Teacher dashboard role surface in QA.", aspectRatio: "1440 / 900" },
      { path: "/images/briquette-cover.webp", type: "brand", alt: "Briquette logo variants with the brick cat mark.", caption: "Brand mark variants.", aspectRatio: "16 / 9" },
    ],
    "rust-dashboard": [
      { path: "/images/rust-dashboard.webp", type: "screenshot", alt: "Rust Dashboard operational monitoring interface.", caption: "Operational dashboard for system and Docker signals.", aspectRatio: "1583 / 714" },
    ],
    "mitocircos-studio": [
      { path: "/images/mitocircos-studio.webp", type: "screenshot", alt: "MitoCircos Studio mitochondrial data visualization.", caption: "Interactive visual studio for mitochondrial data tracks.", aspectRatio: "1440 / 1000" },
    ],
  },
  es: {
    "e-grua": [
      { path: "/images/egrua-client-request.webp", type: "screenshot", alt: "Pantalla móvil de solicitud de cliente en E-Grúa.", caption: "Flujo de pedido del cliente para un servicio de campo.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-operator-panel.webp", type: "screenshot", alt: "Panel móvil del operador de E-Grúa.", caption: "Panel del operador para revisar y coordinar servicios.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-admin-dashboard.webp", type: "screenshot", alt: "Dashboard administrativo de E-Grúa.", caption: "Dashboard administrativo para supervisar operaciones.", aspectRatio: "1440 / 900" },
    ],
    "briquette-lms": [
      { path: "/images/briquette-student-dashboard.webp", type: "screenshot", alt: "Dashboard del estudiante de Briquette LMS.", caption: "Dashboard del estudiante para módulos y progreso.", aspectRatio: "1588 / 729" },
      { path: "/images/briquette-login.webp", type: "screenshot", alt: "Pantalla de acceso de Briquette LMS.", caption: "Acceso por rol al sistema de aprendizaje.", aspectRatio: "1470 / 718" },
      { path: "/images/briquette-admin-dashboard.webp", type: "screenshot", alt: "Dashboard administrativo de Briquette LMS en un entorno QA.", caption: "Panel administrativo en un entorno QA.", aspectRatio: "1440 / 2337" },
      { path: "/images/briquette-teacher-dashboard.webp", type: "screenshot", alt: "Dashboard docente de Briquette LMS en un entorno QA.", caption: "Superficie del rol docente en QA.", aspectRatio: "1440 / 900" },
      { path: "/images/briquette-cover.webp", type: "brand", alt: "Variantes del logo de Briquette con el gato de ladrillos.", caption: "Variantes de la marca.", aspectRatio: "16 / 9" },
    ],
    "rust-dashboard": [
      { path: "/images/rust-dashboard.webp", type: "screenshot", alt: "Interfaz operativa de Rust Dashboard.", caption: "Dashboard operativo para señales del sistema y Docker.", aspectRatio: "1583 / 714" },
    ],
    "mitocircos-studio": [
      { path: "/images/mitocircos-studio.webp", type: "screenshot", alt: "Visualización de datos mitocondriales en MitoCircos Studio.", caption: "Estudio visual interactivo para pistas de datos mitocondriales.", aspectRatio: "1440 / 1000" },
    ],
  },
} satisfies Record<Locale, Record<ProjectSlug, ProjectCase["media"]>>;

const copy = {
  en: {
    nav: { work: "Work", about: "About", process: "Process", contact: "Start a conversation" },
    home: {
      role: "Independent product engineer in Guayaquil, working remotely.",
      title: "Web products for problems that do not fit a template",
      intro: "I design, build, and ship software for operations, education, and science.",
      primary: "Discuss your project",
      secondary: "View work",
      processTitle: "How I work, from first conversation to handoff",
      processIntro: "I use AI agents to move faster. I review what they produce and answer for every decision.",
      stackTitle: "Tools I work with",
      aboutLink: "More about me",
      contact: ["Tell me what you need to build", "Use the form, or write by email or WhatsApp."],
    },
    work: { title: "Work", intro: "What problem each product had, what I decided, and why. Private client data stays out." },
    about: { title: "Understanding the problem matters as much as writing the code.", intro: "I’m Jackson Ochoa. I’m a fourth-year Medicine student, and in parallel I work across software engineering, bioinformatics, and operating systems.", body: "Medicine trains you to read a system you did not design — a body, an incomplete clinical history — and find what is wrong with partial information. I bring that same discipline to software: before touching code, I understand the domain, the data available, and what is at stake if I get it wrong. The stack changes with the problem; that discipline does not.", principles: [["Make the problem visible", "Good delivery starts before the first component. I name the users, constraints, and decision that matters."], ["Keep complexity useful", "Architecture should make the next change safer."], ["Test the hard cases", "Tests, accessibility, security, and honest content are part of the product."]], portrait: "Portrait of Jackson Ochoa, Medicine student and independent product engineer." },
    process: { title: "How I work", intro: "Five phases. Each one ends in something you can review.", artifactLabel: "You get", phases: [
      ["Discover", "Map the people, problem, constraints, and evidence before proposing a solution.", "Actor map", "Who decides, who uses the system day to day, and who pays if it fails."],
      ["Design", "Shape the content and interface around the decisions users actually need to make.", "Initial architecture", "The system's boundaries and the contracts between its parts, before the first screen gets built."],
      ["Build", "Deliver a small version that works end to end, then grow it.", "First working version", "A small part of the product running end to end, from the interface to the data."],
      ["Verify", "Review behavior, keyboard access, performance, security, and maintainability before calling it done.", "Risk matrix and tests", "What can fail, how bad it would be, and what automated or manual test covers it."],
      ["Evolve", "Document the reasoning so the product can keep moving after handoff.", "Handoff documentation", "Why each decision was made, so the work can continue without depending on me to explain it in person."],
    ] },
    contact: {
      title: "Tell me what you need to build",
      intro: "Who will use it, what limits you have, and where you are stuck. With that, my first reply can already be useful.",
    },
    privacy: { title: "Small site, small footprint.", intro: "This portfolio uses the least data needed to understand whether the work is reaching the right people.", points: ["Contact-form details are sent directly to Formspree so Jackson can reply; this site does not store them. Formspree processes that data under its own privacy policy.", "Email opens your own mail client. WhatsApp opens an external WhatsApp conversation and is subject to WhatsApp’s privacy policy.", "Optional Umami analytics measure anonymous page views and selected interface events without cookies or email addresses.", "GitHub Pages and connected services may process technical request data under their own policies.", "Case studies leave out private code and data."], updated: "Last reviewed July 2026." },
  },
  es: {
    nav: { work: "Proyectos", about: "Sobre mí", process: "Proceso", contact: "Hablemos" },
    home: {
      role: "Product engineer independiente en Guayaquil, trabajo en remoto.",
      title: "Productos web para problemas que no entran en una plantilla",
      intro: "Diseño, programo y pongo en marcha software para operaciones, educación y ciencia.",
      primary: "Hablemos de tu proyecto",
      secondary: "Ver proyectos",
      processTitle: "Cómo trabajo, de la primera conversación a la entrega",
      processIntro: "Uso agentes de IA para avanzar más rápido. Reviso lo que producen y respondo por cada decisión.",
      stackTitle: "Herramientas con las que trabajo",
      aboutLink: "Más sobre mí",
      contact: ["Cuéntame qué necesitas construir", "Usa el formulario o escríbeme por correo o WhatsApp."],
    },
    work: { title: "Proyectos", intro: "Qué problema tenía cada producto, qué decidí y por qué. No publico datos privados de clientes." },
    about: { title: "Comprender el problema importa tanto como escribir el código.", intro: "Soy Jackson Ochoa. Curso cuarto año de Medicina y, en paralelo, trabajo entre ingeniería de software, bioinformática y sistemas operativos.", body: "La medicina entrena a leer un sistema que no diseñaste —un cuerpo, una historia clínica incompleta— y encontrar qué falla con información parcial. Aplico el mismo criterio al software: antes de tocar código, entiendo el dominio, los datos disponibles y lo que está en juego si me equivoco. El stack cambia con el problema; ese criterio no.", principles: [["Hacer visible el problema", "La buena entrega empieza antes del primer componente. Primero nombro a los usuarios, las restricciones y la decisión que importa."], ["Mantener útil la complejidad", "La arquitectura debe volver más seguro el próximo cambio."], ["Probar los casos difíciles", "Tests, accesibilidad, seguridad y contenido honesto son parte del producto." ]], portrait: "Retrato de Jackson Ochoa, estudiante de Medicina y product engineer independiente." },
    process: { title: "Cómo trabajo", intro: "Cinco fases. Cada una termina en algo que puedes revisar.", artifactLabel: "Recibes", phases: [
      ["Descubrir", "Mapear personas, problema, restricciones y evidencia antes de proponer una solución.", "Mapa de actores", "Quién decide, quién usa el sistema día a día y quién paga si falla."],
      ["Diseñar", "Dar forma a contenido e interfaz alrededor de las decisiones reales del usuario.", "Arquitectura inicial", "Los límites del sistema y los contratos entre sus partes, antes de construir la primera pantalla."],
      ["Construir", "Entregar una versión pequeña que funcione de punta a punta y crecer desde ahí.", "Primera versión funcional", "Una parte pequeña del producto funcionando completa, desde la interfaz hasta los datos."],
      ["Verificar", "Revisar comportamiento, teclado, rendimiento, seguridad y mantenimiento antes de darlo por hecho.", "Matriz de riesgos y pruebas", "Qué puede fallar, qué tan grave sería y qué prueba automatizada o manual lo cubre."],
      ["Evolucionar", "Documentar las decisiones para que el producto siga avanzando después de la entrega.", "Documentación de entrega", "Por qué se tomó cada decisión, para que el trabajo pueda continuar sin depender de que yo lo explique en persona."],
    ] },
    contact: {
      title: "Cuéntame qué necesitas construir",
      intro: "Quién lo va a usar, qué límites tienes y dónde estás trabado. Con eso, mi primera respuesta ya puede servirte.",
    },
    privacy: { title: "Sitio pequeño, huella pequeña.", intro: "Este portafolio usa los datos mínimos para entender si el trabajo llega a las personas correctas.", points: ["Los datos del formulario se envían directamente a Formspree para que Jackson pueda responder; este sitio no los guarda. Formspree procesa esos datos según su propia política de privacidad.", "El email abre tu propio cliente de correo. WhatsApp abre una conversación externa y queda sujeto a la política de privacidad de WhatsApp.", "La analítica opcional de Umami mide vistas anónimas y eventos puntuales sin cookies ni correos.", "GitHub Pages y servicios conectados pueden procesar datos técnicos según sus propias políticas.", "Los casos no incluyen código ni datos privados."], updated: "Revisado en julio de 2026." },
  },
} as const;

const projects = {
  en: [
    { slug: "e-grua", eyebrow: "Operations platform", title: "E‑Grúa", summary: "A web platform for tow trucks and forklifts: customers request, operators respond, and administration oversees.", outcome: "A service request people can follow from the first tap to completion.", category: "Products", stack: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "Zod", "Tailwind CSS", "PWA", "pnpm", "Docker"], scope: "Product, shared contracts, and platform", year: "2026", problem: "A field service platform has different people, permissions, locations, documents, pricing rules, and moments of urgency. Each surface must stay clear while the system stays consistent.", decisions: ["Separate customer, operator, and admin responsibilities without duplicating the domain model.", "Use shared schemas to keep API, validation, and interfaces aligned.", "Design for mobile-first work while keeping administration legible on larger screens."], evidence: ["Customer and operator PWA surfaces plus an administration dashboard.", "Shared TypeScript and Zod contracts across client and API boundaries.", "Operational concepts including verification, documents, pricing, ratings, and reporting."], lessons: ["Multi-sided products become understandable when each role sees only the next useful decision.", "Shared contracts are a product tool: they keep promises consistent across surfaces."], status: "In development", projectType: "Client project", role: "Product design, architecture, and full-stack development", services: ["Product design", "Software architecture", "Full-stack development"], proof: ["Customer, operator, and administration workflows", "Shared TypeScript and Zod contracts across client and API boundaries"], media: projectMedia.en["e-grua"], architectureSummary: "A multi-sided web platform with shared contracts connecting customer, operator, and administration experiences.", privacyNotes: "No client operations, documents, pricing, or personal data are published." },
    { slug: "briquette-lms", eyebrow: "Education platform", title: "Briquette LMS", summary: "A multi-tenant learning system for a bioinformatics course, with roles, modules, submissions, and live communication.", outcome: "A demanding technical course that is easier to run and easier to follow.", category: "Products", stack: ["React", "TypeScript", "Vite", "Express", "Drizzle", "PostgreSQL", "Socket.io", "Tailwind CSS", "Playwright", "Docker"], scope: "Product, platform, and delivery", year: "2026", problem: "A technical course needed one dependable place for administrators, teachers, and students to move through content, work, feedback, and communication without losing the thread.", decisions: ["Model roles and tenant boundaries before polishing screens.", "Keep course modules, submissions, grading, and communication in one understandable flow.", "Treat security, backups, and operational runbooks as part of the product."], evidence: ["Distinct experiences for admin, teacher, and student responsibilities.", "Module-scoped communication, materials, assignments, submissions, and feedback.", "Typed full-stack architecture with tests, audits, and deployment documentation."], lessons: ["A learning product is an orchestration problem before it is a component problem.", "The most useful interface is often the one that makes the next responsibility obvious."], status: "In production", projectType: "Own product", role: "Founder and lead developer", services: ["Product strategy", "Product design", "Full-stack development"], proof: ["Multi-tenant learning workflows for administrators, teachers, and students", "Typed full-stack architecture with tests and operational documentation"], media: projectMedia.en["briquette-lms"], architectureSummary: "A multi-tenant learning platform that unifies roles, modules, submissions, feedback, and communication.", privacyNotes: "No learner, course, tenant, or operational data is published." },
    { slug: "rust-dashboard", eyebrow: "Systems dashboard", title: "Rust Dashboard", summary: "A Rust agent reads the host and its Docker containers; a Svelte interface shows their state.", outcome: "One screen to see which container failed and how loaded the host is.", category: "Operations", stack: ["Rust", "Axum", "Tokio", "Svelte", "TypeScript", "Vite", "SQLite", "Docker", "WebSockets"], scope: "Architecture, agent, and interface", year: "2026", problem: "System state is rich but rarely legible. Operators need a small, trustworthy surface that turns containers, resources, and events into action.", decisions: ["Keep collection and presentation separate so the agent remains useful beyond one UI.", "Use a typed contract at the boundary between Rust data and the Svelte surface.", "Design the dashboard around signal hierarchy, not a wall of metrics."], evidence: ["Rust agent architecture for system and Docker information.", "Svelte dashboard shell with typed data and operational states.", "Traefik-fronted deployment shape prepared for real environments."], lessons: ["Observability is a product design problem: signal without hierarchy is noise.", "A small contract can preserve freedom between a systems agent and its interfaces."], status: "In production", projectType: "Personal tool", role: "Architecture, Rust agent, and web dashboard", services: ["Systems architecture", "Rust development", "Dashboard development"], proof: ["Rust agent for system and Docker information", "Web dashboard with typed operational states"], media: projectMedia.en["rust-dashboard"], architectureSummary: "A Rust collection agent is separated from a typed web dashboard so system data can serve more than one interface.", privacyNotes: "Infrastructure details, hostnames, addresses, credentials, and live system data are not published." },
    { slug: "mitocircos-studio", eyebrow: "Scientific visualization", title: "MitoCircos Studio", summary: "Interactive circular charts for exploring mitochondrial datasets.", outcome: "Explore the data on screen before exporting the figure.", category: "Science", stack: ["React", "TypeScript", "Vite", "D3", "Tailwind CSS", "Vitest"], scope: "Product concept and visualization", year: "2026", problem: "Dense biological data asks users to hold too much structure in their heads. The interface needed to make relationships, patterns, and context visible together.", decisions: ["Treat visualization as a guided reading experience, not a chart catalog.", "Keep data transformations explicit so visual conclusions remain inspectable.", "Use interaction to reveal detail progressively rather than front-load every label."], evidence: ["React and D3 foundation for interactive scientific visuals.", "Reusable chart surface and icon language for a focused exploration tool.", "A visual direction that connects scientific rigor with approachable interaction."], lessons: ["Scientific tools earn trust when the visual story is inspectable.", "Good data UI leaves room for curiosity without hiding the underlying structure."], status: "Functional scientific project", projectType: "Scientific tool", role: "Tool design and development", services: ["Scientific tool design", "Data visualization", "Frontend development"], proof: ["Interactive React and D3 visualizations for mitochondrial datasets", "Explicit data transformations and progressive interaction"], media: projectMedia.en["mitocircos-studio"], architectureSummary: "A focused scientific interface combining explicit data transformations with interactive D3 visualization surfaces.", privacyNotes: "No unpublished research data or private datasets are included." }
  ],
  es: [
    { slug: "e-grua", eyebrow: "Plataforma operativa", title: "E‑Grúa", summary: "Una plataforma web de grúas y montacargas: el cliente pide, el operador responde y administración supervisa.", outcome: "Un pedido de servicio que se entiende desde el primer toque hasta la entrega.", category: "Productos", stack: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "Zod", "Tailwind CSS", "PWA", "pnpm", "Docker"], scope: "Producto, contratos compartidos y plataforma", year: "2026", problem: "Una plataforma de servicios de campo reúne personas, permisos, ubicaciones, documentos, reglas de precio y momentos urgentes. Cada superficie debe ser clara y el sistema consistente.", decisions: ["Separar responsabilidades de cliente, operador y administración sin duplicar dominio.", "Usar schemas compartidos para alinear API, validación e interfaces.", "Diseñar mobile-first para el trabajo y mantener administración legible en pantallas grandes."], evidence: ["Superficies PWA para clientes y operadores más dashboard administrativo.", "Contratos TypeScript y Zod compartidos entre cliente y API.", "Conceptos operativos de verificación, documentos, precios, calificaciones y reportes."], lessons: ["Los productos multi-lado se entienden cuando cada rol ve solo la próxima decisión útil.", "Los contratos compartidos son una herramienta de producto: mantienen promesas consistentes."], status: "En desarrollo", projectType: "Proyecto para cliente", role: "Diseño de producto, arquitectura y desarrollo full-stack", services: ["Diseño de producto", "Arquitectura de software", "Desarrollo full-stack"], proof: ["Flujos para cliente, operador y administración", "Contratos TypeScript y Zod compartidos entre cliente y API"], media: projectMedia.es["e-grua"], architectureSummary: "Una plataforma web multi-lado con contratos compartidos que conecta experiencias de cliente, operador y administración.", privacyNotes: "No se publican operaciones, documentos, precios ni datos personales del cliente." },
    { slug: "briquette-lms", eyebrow: "Plataforma educativa", title: "Briquette LMS", summary: "Un sistema de aprendizaje multi-tenant para un curso de bioinformática, con roles, módulos, entregas y comunicación en vivo.", outcome: "Un curso técnico exigente, más fácil de administrar y de seguir.", category: "Productos", stack: ["React", "TypeScript", "Vite", "Express", "Drizzle", "PostgreSQL", "Socket.io", "Tailwind CSS", "Playwright", "Docker"], scope: "Producto, plataforma y entrega", year: "2026", problem: "Un curso técnico necesitaba un lugar confiable para que administración, docentes y estudiantes recorrieran contenido, trabajo, feedback y comunicación sin perder el hilo.", decisions: ["Modelar roles y límites de tenant antes de pulir pantallas.", "Mantener módulos, entregas, calificaciones y comunicación en un flujo entendible.", "Tratar seguridad, backups y runbooks operativos como parte del producto."], evidence: ["Experiencias distintas para responsabilidades de administración, docencia y estudiantes.", "Comunicación por módulo, materiales, tareas, entregas y feedback.", "Arquitectura full-stack tipada con tests, auditorías y documentación de despliegue."], lessons: ["Un producto educativo es un problema de orquestación antes que de componentes.", "La interfaz más útil suele volver obvia la próxima responsabilidad."], status: "En producción", projectType: "Producto propio", role: "Fundador y lead developer", services: ["Estrategia de producto", "Diseño de producto", "Desarrollo full-stack"], proof: ["Flujos de aprendizaje multi-tenant para administración, docentes y estudiantes", "Arquitectura full-stack tipada con tests y documentación operativa"], media: projectMedia.es["briquette-lms"], architectureSummary: "Una plataforma de aprendizaje multi-tenant que unifica roles, módulos, entregas, feedback y comunicación.", privacyNotes: "No se publican datos de estudiantes, cursos, tenants ni operaciones." },
    { slug: "rust-dashboard", eyebrow: "Dashboard de sistemas", title: "Rust Dashboard", summary: "Un agente en Rust lee el servidor y sus contenedores Docker; una interfaz en Svelte muestra su estado.", outcome: "Una sola pantalla para ver qué contenedor falló y qué tan cargado está el servidor.", category: "Operaciones", stack: ["Rust", "Axum", "Tokio", "Svelte", "TypeScript", "Vite", "SQLite", "Docker", "WebSockets"], scope: "Arquitectura, agente e interfaz", year: "2026", problem: "El estado de un sistema es rico pero pocas veces legible. Operaciones necesita una superficie confiable que convierta contenedores, recursos y eventos en acción.", decisions: ["Separar colección y presentación para que el agente sirva más allá de una UI.", "Usar un contrato tipado entre datos Rust y la superficie Svelte.", "Diseñar alrededor de jerarquía de señales, no de una pared de métricas."], evidence: ["Arquitectura de agente Rust para información de sistema y Docker.", "Shell de dashboard Svelte con datos tipados y estados operativos.", "Forma de despliegue detrás de Traefik preparada para entornos reales."], lessons: ["La observabilidad es un problema de producto: señal sin jerarquía es ruido.", "Un contrato pequeño conserva libertad entre agente de sistemas e interfaces."], status: "En producción", projectType: "Herramienta personal", role: "Arquitectura, agente Rust y dashboard web", services: ["Arquitectura de sistemas", "Desarrollo en Rust", "Desarrollo de dashboards"], proof: ["Agente Rust para información de sistema y Docker", "Dashboard web con estados operativos tipados"], media: projectMedia.es["rust-dashboard"], architectureSummary: "Un agente Rust de recolección está separado de un dashboard web tipado para que los datos sirvan a más de una interfaz.", privacyNotes: "No se publican detalles de infraestructura, hostnames, direcciones, credenciales ni datos en vivo." },
    { slug: "mitocircos-studio", eyebrow: "Visualización científica", title: "MitoCircos Studio", summary: "Gráficos circulares interactivos para explorar datasets mitocondriales.", outcome: "Explorar los datos en pantalla antes de exportar la figura.", category: "Ciencia", stack: ["React", "TypeScript", "Vite", "D3", "Tailwind CSS", "Vitest"], scope: "Concepto de producto y visualización", year: "2026", problem: "Los datos biológicos densos exigen sostener demasiada estructura en la cabeza. La interfaz debía mostrar relaciones, patrones y contexto juntos.", decisions: ["Tratar la visualización como lectura guiada, no como catálogo de gráficos.", "Mantener transformaciones explícitas para que las conclusiones sean inspeccionables.", "Usar interacción para revelar detalle progresivamente."], evidence: ["Base React y D3 para visuales científicos interactivos.", "Superficie de gráficos e iconografía reutilizable para una herramienta enfocada.", "Dirección visual que conecta rigor científico con interacción cercana."], lessons: ["Las herramientas científicas generan confianza cuando su historia visual se puede inspeccionar.", "Una buena interfaz de datos deja lugar a la curiosidad sin ocultar la estructura."], status: "Proyecto científico funcional", projectType: "Herramienta científica", role: "Diseño y desarrollo de la herramienta", services: ["Diseño de herramientas científicas", "Visualización de datos", "Desarrollo frontend"], proof: ["Visualizaciones interactivas con React y D3 para datasets mitocondriales", "Transformaciones explícitas e interacción progresiva"], media: projectMedia.es["mitocircos-studio"], architectureSummary: "Una interfaz científica enfocada que combina transformaciones de datos explícitas con superficies de visualización D3 interactivas.", privacyNotes: "No se incluyen datos de investigación inéditos ni datasets privados." }
  ],
} satisfies Record<Locale, ProjectCase[]>;

/* Stack grouped by category. `icon` is a simple-icons slug (mapped in the
 * component), `asset` is a local brand mark when the icon set has no exact
 * match, and `badge` provides a compact wordmark fallback. `declared: true`
 * marks broader practice or local tooling that is not evidenced in the four
 * case studies. */
export type StackEntry = { name: string; icon: string | null; asset?: string; badge?: string; declared?: boolean };
export type StackGroup = { label: { en: string; es: string }; items: StackEntry[] };
export type StackProof = { title: { en: string; es: string }; detail: { en: string; es: string }; slug?: string };

export const stackGroups: StackGroup[] = [
  { label: { en: "Languages", es: "Lenguajes" }, items: [
    { name: "TypeScript", icon: "siTypescript" },
    { name: "Rust", icon: "siRust" },
    { name: "Python", icon: "siPython" },
    { name: "Bash", icon: "siGnubash" },
    { name: "R", icon: "siR" },
    { name: "Perl", icon: "siPerl" },
  ] },
  { label: { en: "Web foundations", es: "Fundamentos web" }, items: [
    { name: "HTML", icon: "siHtml5" },
    { name: "CSS", icon: "siCss" },
    { name: "JavaScript", icon: "siJavascript" },
  ] },
  { label: { en: "Frontend", es: "Frontend" }, items: [
    { name: "React", icon: "siReact" },
    { name: "Next.js", icon: "siNextdotjs" },
    { name: "Svelte", icon: "siSvelte" },
    { name: "Vite", icon: "siVite" },
    { name: "D3", icon: "siD3" },
    { name: "Tailwind CSS", icon: "siTailwindcss" },
    { name: "PWA", icon: null, badge: "PWA" },
  ] },
  { label: { en: "Backend", es: "Backend" }, items: [
    { name: "NestJS", icon: "siNestjs" },
    { name: "Express", icon: "siExpress" },
    { name: "Axum", icon: null, badge: "AX" },
    { name: "Tokio", icon: "siTokio" },
    { name: "Socket.io", icon: "siSocketdotio" },
    { name: "WebSockets", icon: null, badge: "WS" },
    { name: "Zod", icon: "siZod" },
  ] },
  { label: { en: "Data", es: "Datos" }, items: [
    { name: "PostgreSQL", icon: "siPostgresql" },
    { name: "SQLite", icon: "siSqlite" },
    { name: "Prisma", icon: "siPrisma" },
    { name: "Drizzle", icon: "siDrizzle" },
    { name: "Redis", icon: "siRedis", declared: true },
    { name: "MSSQL", icon: null, badge: "MSSQL", declared: true },
    { name: "MySQL", icon: "siMysql", declared: true },
  ] },
  { label: { en: "Delivery / collaboration", es: "Entrega / colaboración" }, items: [
    { name: "Git", icon: "siGit" },
    { name: "GitHub", icon: "siGithub" },
    { name: "GitLab", icon: "siGitlab", declared: true },
    { name: "GitHub Actions", icon: "siGithubactions" },
    { name: "Docker", icon: "siDocker" },
    { name: "Conda", icon: null, asset: "/conda-mark.svg" },
    { name: "Mamba", icon: null, asset: "/mamba-mark.png" },
    { name: "npm", icon: "siNpm" },
    { name: "pnpm", icon: "siPnpm" },
    { name: "Playwright", icon: null, badge: "PW" },
    { name: "Vitest", icon: null, badge: "VT" },
    { name: "Vercel", icon: "siVercel" },
  ] },
  { label: { en: "Cloud / Infra", es: "Cloud / Infra" }, items: [
    { name: "AWS", icon: null, badge: "AWS", declared: true },
    { name: "GCP", icon: "siGooglecloud", declared: true },
    { name: "Azure", icon: null, badge: "AZ", declared: true },
    { name: "OCI", icon: null, badge: "OCI", declared: true },
    { name: "Firebase", icon: "siFirebase", declared: true },
  ] },
];

export const stackProof: StackProof[] = [
  {
    title: { en: "E‑Grúa", es: "E‑Grúa" },
    detail: { en: "HTML · CSS · JavaScript · TypeScript · Next.js · React · NestJS · Prisma · Zod · Tailwind CSS · pnpm · Docker", es: "HTML · CSS · JavaScript · TypeScript · Next.js · React · NestJS · Prisma · Zod · Tailwind CSS · pnpm · Docker" },
    slug: "e-grua",
  },
  {
    title: { en: "Briquette LMS", es: "Briquette LMS" },
    detail: { en: "HTML · CSS · JavaScript · TypeScript · React · Vite · Express · Drizzle · PostgreSQL · Socket.io · Tailwind CSS · Playwright · Docker", es: "HTML · CSS · JavaScript · TypeScript · React · Vite · Express · Drizzle · PostgreSQL · Socket.io · Tailwind CSS · Playwright · Docker" },
    slug: "briquette-lms",
  },
  {
    title: { en: "Rust Dashboard", es: "Rust Dashboard" },
    detail: { en: "HTML · CSS · JavaScript · TypeScript · Rust · Axum · Tokio · Svelte · Vite · SQLite · Docker · WebSockets", es: "HTML · CSS · JavaScript · TypeScript · Rust · Axum · Tokio · Svelte · Vite · SQLite · Docker · WebSockets" },
    slug: "rust-dashboard",
  },
  {
    title: { en: "MitoCircos Studio", es: "MitoCircos Studio" },
    detail: { en: "HTML · CSS · JavaScript · TypeScript · React · Vite · D3 · Tailwind CSS · Vitest", es: "HTML · CSS · JavaScript · TypeScript · React · Vite · D3 · Tailwind CSS · Vitest" },
    slug: "mitocircos-studio",
  },
  {
    title: { en: "Bioinformatics pipelines", es: "Pipelines bioinformáticos" },
    detail: { en: "BP-SBS and FungaPlasmidDetect · Python · Bash · Conda · Mamba · Perl · R", es: "BP-SBS y FungaPlasmidDetect · Python · Bash · Conda · Mamba · Perl · R" },
  },
  {
    title: { en: "Delivery workflow", es: "Flujo de entrega" },
    detail: { en: "Git · GitHub · GitHub Actions · Docker · npm · pnpm · Vercel previews", es: "Git · GitHub · GitHub Actions · Docker · npm · pnpm · previews de Vercel" },
  },
];

export const stackNote = {
  en: "The evidence map links the projects and pipelines where the stack is demonstrated. * Broader practice or local tooling, not a claim about the four public cases.",
  es: "El mapa de evidencia enlaza los proyectos y pipelines donde se demuestra el stack. * Práctica más amplia o tooling local, no una afirmación sobre los cuatro casos públicos.",
};

export function getCopy(locale: Locale) {
  return copy[locale];
}

export function getProjects(locale: Locale) {
  return projects[locale];
}

export function getProject(locale: Locale, slug: string) {
  return projects[locale].find((project) => project.slug === slug);
}

export function isPhoneCapture(media: ProjectMedia) {
  const [width, height] = media.aspectRatio.split("/").map(Number);
  return height > width;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

export function getLocalizedPath(locale: Locale, path: string) {
  if (locale === "es") {
    if (path === "/") return "/";
    if (path.startsWith("/en/work/")) return path.replace("/en/work/", "/proyectos/");
    if (path.startsWith("/work/")) return path.replace("/work/", "/proyectos/");
    if (path === "/work/") return "/proyectos/";
    if (path === "/about/") return "/sobre-mi/";
    if (path === "/process/") return "/proceso/";
    if (path === "/privacy/") return "/privacidad/";
    if (path === "/contact/") return "/contacto/";
    return path;
  }
  return path.startsWith("/en/") ? path : (path === "/" ? "/en/" : `/en${path}`);
}

export function getEnglishPathFromSpanish(path: string) {
  if (path.startsWith("/es/")) path = path.slice(3);
  if (path === "/" || path === "") return "/en/";
  if (path.startsWith("/proyectos/")) return path.replace("/proyectos/", "/en/work/");
  if (path === "/proyectos/" || path === "/proyectos") return "/en/work/";
  if (path === "/sobre-mi/" || path === "/sobre-mi") return "/en/about/";
  if (path === "/proceso/" || path === "/proceso") return "/en/process/";
  if (path === "/privacidad/" || path === "/privacidad") return "/en/privacy/";
  if (path === "/contacto/" || path === "/contacto") return "/en/contact/";
  return `/en${path}`;
}
