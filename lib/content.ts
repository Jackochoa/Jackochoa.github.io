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

/** Composition used to show the captures; see components/project-frame.tsx. */
export type FrameKind = "pages" | "windows" | "bleed" | "terminal" | "phone" | "figure" | "plate";

export type ProjectCase = {
  slug: string;
  frame: FrameKind;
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

type ProjectSlug = "microbiota-reports" | "catering-erp" | "server-watch" | "fungaplasmid" | "e-grua" | "briquette-lms" | "rust-dashboard" | "mitocircos-studio";

const projectMedia = {
  en: {
    "microbiota-reports": [
      { path: "/images/microbiota-report-patient.webp", type: "screenshot", alt: "First page of the patient report: a table of indicators with their status and a radar chart.", caption: "Patient report with a synthetic sample. Words only, no figures.", aspectRatio: "745 / 1053" },
      { path: "/images/microbiota-report-doctor.webp", type: "screenshot", alt: "Page of the doctor report with recommendations grouped by indicator.", caption: "Doctor report: recommendations first, then each section.", aspectRatio: "745 / 1053" },
      { path: "/images/microbiota-report-editor.webp", type: "screenshot", alt: "Lab screen for editing the report texts by indicator and level.", caption: "Text editor for the lab. Approved texts are never overwritten.", aspectRatio: "744 / 826" },
    ],
    "catering-erp": [
      { path: "/images/catering-erp-kitchen.webp", type: "screenshot", alt: "Kitchen board with orders in three columns: planned, in preparation, and ready.", caption: "Kitchen board with demo orders.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-dashboard.webp", type: "screenshot", alt: "Main panel with sales, deposits, orders, and the delivery schedule.", caption: "Main panel with demo data.", aspectRatio: "1440 / 900" },
    ],
    "server-watch": [
      { path: "/images/server-watch-alert.webp", type: "screenshot", alt: "Terminal showing a critical power supply alert and the metrics behind it.", caption: "A power supply fault, simulated with the bundled mock server.", aspectRatio: "1000 / 620" },
      { path: "/images/server-watch-metrics.webp", type: "screenshot", alt: "Terminal listing processor, disk, memory, network, and hardware readings.", caption: "One collection cycle on a demo setup.", aspectRatio: "1000 / 620" },
    ],
    "fungaplasmid": [
      { path: "/images/fungaplasmid-maps.webp", type: "figure", alt: "Gene maps of three fungal elements: a linear plasmid with inverted repeats, another linear plasmid, and a putative retroplasmid.", caption: "Maps the pipeline drew from public sequencing data.", aspectRatio: "1600 / 1130" },
    ],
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
      { path: "/images/mitocircos-studio.webp", type: "screenshot", alt: "ChondriView mitochondrial data visualization.", caption: "Interactive visual studio for mitochondrial data tracks.", aspectRatio: "1440 / 938" },
    ],
  },
  es: {
    "microbiota-reports": [
      { path: "/images/microbiota-report-patient.webp", type: "screenshot", alt: "Primera página del reporte del paciente: tabla de indicadores con su estado y gráfico de radar.", caption: "Reporte del paciente con una muestra sintética. Solo palabras, sin cifras.", aspectRatio: "745 / 1053" },
      { path: "/images/microbiota-report-doctor.webp", type: "screenshot", alt: "Página del reporte médico con recomendaciones agrupadas por indicador.", caption: "Reporte médico: primero las recomendaciones, luego cada sección.", aspectRatio: "745 / 1053" },
      { path: "/images/microbiota-report-editor.webp", type: "screenshot", alt: "Pantalla del laboratorio para editar los textos del reporte por indicador y nivel.", caption: "Editor de textos para el laboratorio. Los textos aprobados nunca se sobrescriben.", aspectRatio: "744 / 826" },
    ],
    "catering-erp": [
      { path: "/images/catering-erp-kitchen.webp", type: "screenshot", alt: "Tablero de cocina con pedidos en tres columnas: planificado, en preparación y listo.", caption: "Tablero de cocina con pedidos de demostración.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-dashboard.webp", type: "screenshot", alt: "Panel principal con ventas, abonos, pedidos y cronograma de entregas.", caption: "Panel principal con datos de demostración.", aspectRatio: "1440 / 900" },
    ],
    "server-watch": [
      { path: "/images/server-watch-alert.webp", type: "screenshot", alt: "Terminal con una alerta crítica de fuente de poder y las métricas que la explican.", caption: "Falla de una fuente de poder, simulada con el servidor de prueba incluido.", aspectRatio: "1000 / 620" },
      { path: "/images/server-watch-metrics.webp", type: "screenshot", alt: "Terminal con lecturas de procesador, disco, memoria, red y hardware.", caption: "Un ciclo de recolección en un entorno de demostración.", aspectRatio: "1000 / 620" },
    ],
    "fungaplasmid": [
      { path: "/images/fungaplasmid-maps.webp", type: "figure", alt: "Mapas de genes de tres elementos de hongos: un plásmido lineal con repeticiones invertidas, otro plásmido lineal y un posible retroplásmido.", caption: "Mapas que dibujó el pipeline a partir de datos públicos de secuenciación.", aspectRatio: "1600 / 1130" },
    ],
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
      { path: "/images/mitocircos-studio.webp", type: "screenshot", alt: "Visualización de datos mitocondriales en ChondriView.", caption: "Estudio visual interactivo para pistas de datos mitocondriales.", aspectRatio: "1440 / 938" },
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
    about: { title: "Understanding the problem matters as much as writing the code.", intro: "I’m Jackson Ochoa. I’m a fourth-year Medicine student, and in parallel I work across software engineering, bioinformatics, and operating systems.", body: "Medicine trains you to read a system you did not design — a body, an incomplete clinical history — and find what is wrong with partial information. I bring that same discipline to software: before touching code, I understand the domain, the data available, and what is at stake if I get it wrong. The stack changes with the problem; that discipline does not.", principles: [["Make the problem visible", "Good delivery starts before the first component. I name the users, constraints, and decision that matters."], ["Keep complexity useful", "Architecture should make the next change safer."], ["Test the hard cases", "Tests, accessibility, security, and honest content are part of the product."]] },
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
    about: { title: "Comprender el problema importa tanto como escribir el código.", intro: "Soy Jackson Ochoa. Curso cuarto año de Medicina y, en paralelo, trabajo entre ingeniería de software, bioinformática y sistemas operativos.", body: "La medicina entrena a leer un sistema que no diseñaste —un cuerpo, una historia clínica incompleta— y encontrar qué falla con información parcial. Aplico el mismo criterio al software: antes de tocar código, entiendo el dominio, los datos disponibles y lo que está en juego si me equivoco. El stack cambia con el problema; ese criterio no.", principles: [["Hacer visible el problema", "La buena entrega empieza antes del primer componente. Primero nombro a los usuarios, las restricciones y la decisión que importa."], ["Mantener útil la complejidad", "La arquitectura debe volver más seguro el próximo cambio."], ["Probar los casos difíciles", "Tests, accesibilidad, seguridad y contenido honesto son parte del producto." ]] },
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
    { slug: "microbiota-reports", frame: "pages", stack: ["R", "Bash", "Conda"], year: "2026", eyebrow: "Health and bioinformatics", title: "Microbiota Reports", category: "Science", status: "Functional", projectType: "Client project", summary: "From gut microbiota sequencing to a report the patient understands and another the doctor can use.", outcome: "One sample, two reports: each reader gets what they can act on.", scope: "Pipeline, reports, lab interface, and portal", role: "Bioinformatics, report design, and development", problem: "A 16S sequencing result is a table of bacteria. The patient needs plain language, the doctor needs detail, and the lab needs to produce both without editing files by hand.", decisions: ["Write two reports instead of one: the patient version uses words only, and a check rejects any figure in it.", "Keep every clinical threshold in one rules file the lab can edit, with an audit trail.", "Never overwrite approved rules or texts; changes go to a separate profile."], evidence: ["R pipeline from raw reads to diversity, inflammation, fibre, and pathogen indicators.", "PDF reports for patient and doctor, plus an interactive version.", "Lab interface and a login portal where doctors see only their assigned patients."], lessons: ["The same data needs different words for each reader.", "Clinical rules belong where the lab can read them, not buried in code."], services: ["Bioinformatics", "Report design", "Web development"], proof: ["Pipeline from raw reads to a finished PDF", "Portal with separate access for patients and doctors"], architectureSummary: "An R pipeline (DADA2 and phyloseq) feeds report templates in Typst; two Shiny applications cover the lab interface and the portal.", privacyNotes: "The client is not named. Every image uses a synthetic sample; no patient data is published.", media: projectMedia.en["microbiota-reports"] },
    { slug: "catering-erp", frame: "windows", stack: ["TypeScript", "Angular", "NestJS", "Prisma", "PostgreSQL", "Zod", "Docker", "pnpm"], year: "2026", eyebrow: "Business management", title: "Catering ERP", category: "Operations", status: "In development", projectType: "Client project", summary: "A management system for a catering company: quotes, orders, kitchen, deliveries, and payments in one place.", outcome: "An order moves from quote to kitchen to delivery without being typed again.", scope: "Architecture, API, web application, and operations", role: "Architecture and full-stack development", problem: "A catering order touches sales, kitchen, delivery, and finance. When each area keeps its own list, dates, deposits, and quantities stop matching.", decisions: ["Track fulfillment, payment, and invoicing separately, because they do not move at the same pace.", "Freeze prices in the order so later catalog changes do not rewrite past sales.", "Define what each module owns before building it, and connect modules only through explicit contracts."], evidence: ["Quoting, orders, kitchen board, schedule, suppliers, and bank reconciliation.", "More than 300 test files across the API and the web application.", "Separate staging and production environments, with encrypted backups and restore drills."], lessons: ["In an ERP the hard part is agreeing on who owns each piece of data.", "A backup only counts once you have restored it."], services: ["Software architecture", "Full-stack development", "Infrastructure"], proof: ["Quotes, orders, kitchen, and finance connected", "More than 300 test files"], architectureSummary: "A modular monorepo with an Angular web application, a NestJS API, and PostgreSQL. Modules talk through application ports and never read each other's tables.", privacyNotes: "The client is not named and its brand is masked. The screenshots use demo data.", media: projectMedia.en["catering-erp"] },
    { slug: "briquette-lms", frame: "bleed", eyebrow: "Education platform", title: "Briquette LMS", summary: "A multi-tenant learning system for a bioinformatics course, with roles, modules, submissions, and live communication.", outcome: "A demanding technical course that is easier to run and easier to follow.", category: "Products", stack: ["React", "TypeScript", "Vite", "Express", "Drizzle", "PostgreSQL", "Socket.io", "Tailwind CSS", "Playwright", "Docker"], scope: "Product, platform, and delivery", year: "2026", problem: "A technical course needed one dependable place for administrators, teachers, and students to move through content, work, feedback, and communication without losing the thread.", decisions: ["Model roles and tenant boundaries before polishing screens.", "Keep course modules, submissions, grading, and communication in one understandable flow.", "Treat security, backups, and operational runbooks as part of the product."], evidence: ["Distinct experiences for admin, teacher, and student responsibilities.", "Module-scoped communication, materials, assignments, submissions, and feedback.", "Typed full-stack architecture with tests, audits, and deployment documentation."], lessons: ["A learning product is an orchestration problem before it is a component problem.", "The most useful interface is often the one that makes the next responsibility obvious."], status: "In production", projectType: "Own product", role: "Founder and lead developer", services: ["Product strategy", "Product design", "Full-stack development"], proof: ["Multi-tenant learning workflows for administrators, teachers, and students", "Typed full-stack architecture with tests and operational documentation"], media: projectMedia.en["briquette-lms"], architectureSummary: "A multi-tenant learning platform that unifies roles, modules, submissions, feedback, and communication.", privacyNotes: "No learner, course, tenant, or operational data is published." },
    { slug: "server-watch", frame: "terminal", stack: ["Rust", "SQLite", "Bash"], year: "2026", eyebrow: "Infrastructure", title: "Briquette Server Watch", category: "Operations", status: "Functional", projectType: "Own product", summary: "A small Linux monitor that sends a Telegram message when something changes, not every 15 seconds while it stays broken.", outcome: "Knowing whether the server went down or only the network did.", scope: "Product, Rust daemon, and documentation", role: "Product design and Rust development", problem: "Most monitors repeat the same alert until people mute it, and go silent when the internet drops, which is when they matter most.", decisions: ["Notify only on state changes, with a margin so a metric at the limit does not flap.", "Store alerts before sending them, so they survive restarts and internet outages.", "Ship one binary with its database inside, so there is nothing else to install."], evidence: ["Alerts delivered once after a simulated outage and a restart.", "Tells a clean reboot from a power loss or a crash.", "Reads Dell hardware health, with a mock server to test it without the machine."], lessons: ["An alert nobody reads is worse than none.", "Missing data does not mean everything is fine."], services: ["Rust development", "Systems architecture", "Technical documentation"], proof: ["Alerts that survive restarts and outages", "A single binary, no external database"], architectureSummary: "Collectors feed a rules engine that writes state and pending messages to SQLite in one transaction; a separate worker delivers each channel.", privacyNotes: "The captures come from a demo setup with simulated hardware. No real hosts are shown.", media: projectMedia.en["server-watch"] },
    { slug: "e-grua", frame: "phone", eyebrow: "Operations platform", title: "E‑Grúa", summary: "A web platform for tow trucks and forklifts: customers request, operators respond, and administration oversees.", outcome: "A service request people can follow from the first tap to completion.", category: "Products", stack: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "Zod", "Tailwind CSS", "PWA", "pnpm", "Docker"], scope: "Product, shared contracts, and platform", year: "2026", problem: "A field service platform has different people, permissions, locations, documents, pricing rules, and moments of urgency. Each surface must stay clear while the system stays consistent.", decisions: ["Separate customer, operator, and admin responsibilities without duplicating the domain model.", "Use shared schemas to keep API, validation, and interfaces aligned.", "Design for mobile-first work while keeping administration legible on larger screens."], evidence: ["Customer and operator PWA surfaces plus an administration dashboard.", "Shared TypeScript and Zod contracts across client and API boundaries.", "Operational concepts including verification, documents, pricing, ratings, and reporting."], lessons: ["Multi-sided products become understandable when each role sees only the next useful decision.", "Shared contracts are a product tool: they keep promises consistent across surfaces."], status: "In development", projectType: "Client project", role: "Product design, architecture, and full-stack development", services: ["Product design", "Software architecture", "Full-stack development"], proof: ["Customer, operator, and administration workflows", "Shared TypeScript and Zod contracts across client and API boundaries"], media: projectMedia.en["e-grua"], architectureSummary: "A multi-sided web platform with shared contracts connecting customer, operator, and administration experiences.", privacyNotes: "No client operations, documents, pricing, or personal data are published." },
    { slug: "mitocircos-studio", frame: "figure", eyebrow: "Scientific visualization", title: "ChondriView", summary: "Interactive circular charts for exploring mitochondrial datasets.", outcome: "Explore the data on screen before exporting the figure.", category: "Science", stack: ["React", "TypeScript", "Vite", "D3", "Tailwind CSS", "Vitest"], scope: "Product concept and visualization", year: "2026", problem: "Dense biological data asks users to hold too much structure in their heads. The interface needed to make relationships, patterns, and context visible together.", decisions: ["Treat visualization as a guided reading experience, not a chart catalog.", "Keep data transformations explicit so visual conclusions remain inspectable.", "Use interaction to reveal detail progressively rather than front-load every label."], evidence: ["React and D3 foundation for interactive scientific visuals.", "Reusable chart surface and icon language for a focused exploration tool.", "A visual direction that connects scientific rigor with approachable interaction."], lessons: ["Scientific tools earn trust when the visual story is inspectable.", "Good data UI leaves room for curiosity without hiding the underlying structure."], status: "Functional scientific project", projectType: "Scientific tool", role: "Tool design and development", services: ["Scientific tool design", "Data visualization", "Frontend development"], proof: ["Interactive React and D3 visualizations for mitochondrial datasets", "Explicit data transformations and progressive interaction"], media: projectMedia.en["mitocircos-studio"], architectureSummary: "A focused scientific interface combining explicit data transformations with interactive D3 visualization surfaces.", privacyNotes: "No unpublished research data or private datasets are included." },
    { slug: "rust-dashboard", frame: "terminal", eyebrow: "Systems dashboard", title: "Rust Dashboard", summary: "A Rust agent reads the host and its Docker containers; a Svelte interface shows their state.", outcome: "One screen to see which container failed and how loaded the host is.", category: "Operations", stack: ["Rust", "Axum", "Tokio", "Svelte", "TypeScript", "Vite", "SQLite", "Docker", "WebSockets"], scope: "Architecture, agent, and interface", year: "2026", problem: "System state is rich but rarely legible. Operators need a small, trustworthy surface that turns containers, resources, and events into action.", decisions: ["Keep collection and presentation separate so the agent remains useful beyond one UI.", "Use a typed contract at the boundary between Rust data and the Svelte surface.", "Design the dashboard around signal hierarchy, not a wall of metrics."], evidence: ["Rust agent architecture for system and Docker information.", "Svelte dashboard shell with typed data and operational states.", "Traefik-fronted deployment shape prepared for real environments."], lessons: ["Observability is a product design problem: signal without hierarchy is noise.", "A small contract can preserve freedom between a systems agent and its interfaces."], status: "In production", projectType: "Personal tool", role: "Architecture, Rust agent, and web dashboard", services: ["Systems architecture", "Rust development", "Dashboard development"], proof: ["Rust agent for system and Docker information", "Web dashboard with typed operational states"], media: projectMedia.en["rust-dashboard"], architectureSummary: "A Rust collection agent is separated from a typed web dashboard so system data can serve more than one interface.", privacyNotes: "Infrastructure details, hostnames, addresses, credentials, and live system data are not published." },
    { slug: "fungaplasmid", frame: "plate", stack: ["Python", "Conda", "Docker"], year: "2026", eyebrow: "Bioinformatics", title: "FungaPlasmid", category: "Science", status: "Beta", projectType: "Scientific tool", summary: "A pipeline that finds plasmids and other mobile elements in fungal genomes, where bacterial tools often fail.", outcome: "Every call comes with the evidence behind it.", scope: "Method, pipeline, and validation", role: "Method design and development", problem: "Common plasmid detectors rely on bacterial databases. Fungal plasmids have other signals, and assemblers often split or drop them.", decisions: ["Combine several signals: inverted repeats, marker genes, and copy number.", "Keep all the evidence in the output so each researcher can apply their own criteria.", "Say clearly what is validated and what is still experimental."], evidence: ["Each class of element tested on one real public sample, with negative controls.", "Gene maps ready for publication, and an interactive report.", "An automated test that repeats a known case on simulated reads."], lessons: ["A method borrowed from bacteria can fail silently in fungi.", "One sample per class calibrates a tool; it does not prove how well it performs."], services: ["Bioinformatics", "Python development", "Scientific visualization"], proof: ["Tested on public data, with negative controls", "Gene maps ready for publication"], architectureSummary: "A Snakemake workflow cleans and assembles the reads, looks for structure and marker genes, and classifies each fragment with its evidence.", privacyNotes: "Only public sequencing data is shown.", media: projectMedia.en["fungaplasmid"] }
  ],
  es: [
    { slug: "microbiota-reports", frame: "pages", stack: ["R", "Bash", "Conda"], year: "2026", eyebrow: "Salud y bioinformática", title: "Reportes de microbiota", category: "Ciencia", status: "Funcional", projectType: "Proyecto para cliente", summary: "De la secuenciación de la microbiota intestinal a un reporte que el paciente entiende y otro que el médico puede usar.", outcome: "Una muestra, dos reportes: cada lector recibe lo que le sirve.", scope: "Pipeline, reportes, interfaz de laboratorio y portal", role: "Bioinformática, diseño de reportes y desarrollo", problem: "El resultado de una secuenciación 16S es una tabla de bacterias. El paciente necesita lenguaje claro, el médico necesita detalle y el laboratorio necesita producir ambos sin editar archivos a mano.", decisions: ["Hacer dos reportes en vez de uno: el del paciente usa solo palabras y un control rechaza cualquier cifra.", "Guardar cada umbral clínico en un archivo de reglas que el laboratorio puede editar, con registro de cambios.", "No sobrescribir nunca reglas o textos aprobados; los cambios van a un perfil aparte."], evidence: ["Pipeline en R desde las lecturas crudas hasta indicadores de diversidad, inflamación, fibra y patógenos.", "Reportes PDF para paciente y médico, más una versión interactiva.", "Interfaz de laboratorio y portal con acceso, donde cada médico ve solo a sus pacientes asignados."], lessons: ["Los mismos datos necesitan palabras distintas para cada lector.", "Las reglas clínicas deben estar donde el laboratorio pueda leerlas, no escondidas en el código."], services: ["Bioinformática", "Diseño de reportes", "Desarrollo web"], proof: ["Pipeline desde lecturas crudas hasta el PDF final", "Portal con acceso separado para pacientes y médicos"], architectureSummary: "Un pipeline en R (DADA2 y phyloseq) alimenta plantillas de reporte en Typst; dos aplicaciones Shiny cubren la interfaz de laboratorio y el portal.", privacyNotes: "No se nombra al cliente. Todas las imágenes usan una muestra sintética; no se publican datos de pacientes.", media: projectMedia.es["microbiota-reports"] },
    { slug: "catering-erp", frame: "windows", stack: ["TypeScript", "Angular", "NestJS", "Prisma", "PostgreSQL", "Zod", "Docker", "pnpm"], year: "2026", eyebrow: "Gestión empresarial", title: "ERP para catering", category: "Operaciones", status: "En desarrollo", projectType: "Proyecto para cliente", summary: "Un sistema de gestión para una empresa de catering: cotizaciones, pedidos, cocina, entregas y pagos en un solo lugar.", outcome: "Un pedido pasa de cotización a cocina y a entrega sin volver a escribirse.", scope: "Arquitectura, API, aplicación web y operación", role: "Arquitectura y desarrollo full-stack", problem: "Un pedido de catering pasa por ventas, cocina, entregas y finanzas. Cuando cada área lleva su propia lista, las fechas, los abonos y las cantidades dejan de coincidir.", decisions: ["Seguir entrega, pago y facturación por separado, porque no avanzan al mismo ritmo.", "Congelar los precios en el pedido para que un cambio de catálogo no altere ventas pasadas.", "Definir de qué datos es dueño cada módulo antes de construirlo, y conectarlos solo con contratos explícitos."], evidence: ["Cotizador, pedidos, tablero de cocina, agenda, proveedores y conciliación bancaria.", "Más de 300 archivos de pruebas entre la API y la aplicación web.", "Entornos separados de pruebas y producción, con respaldos cifrados y simulacros de restauración."], lessons: ["En un ERP lo difícil es acordar quién es dueño de cada dato.", "Un respaldo solo cuenta cuando ya lo restauraste."], services: ["Arquitectura de software", "Desarrollo full-stack", "Infraestructura"], proof: ["Cotizaciones, pedidos, cocina y finanzas conectados", "Más de 300 archivos de pruebas"], architectureSummary: "Un monorepo modular con aplicación web en Angular, API en NestJS y PostgreSQL. Los módulos se comunican por puertos de aplicación y nunca leen las tablas de otro.", privacyNotes: "No se nombra al cliente y su marca está tapada. Las capturas usan datos de demostración.", media: projectMedia.es["catering-erp"] },
    { slug: "briquette-lms", frame: "bleed", eyebrow: "Plataforma educativa", title: "Briquette LMS", summary: "Un sistema de aprendizaje multi-tenant para un curso de bioinformática, con roles, módulos, entregas y comunicación en vivo.", outcome: "Un curso técnico exigente, más fácil de administrar y de seguir.", category: "Productos", stack: ["React", "TypeScript", "Vite", "Express", "Drizzle", "PostgreSQL", "Socket.io", "Tailwind CSS", "Playwright", "Docker"], scope: "Producto, plataforma y entrega", year: "2026", problem: "Un curso técnico necesitaba un lugar confiable para que administración, docentes y estudiantes recorrieran contenido, trabajo, feedback y comunicación sin perder el hilo.", decisions: ["Modelar roles y límites de tenant antes de pulir pantallas.", "Mantener módulos, entregas, calificaciones y comunicación en un flujo entendible.", "Tratar seguridad, backups y runbooks operativos como parte del producto."], evidence: ["Experiencias distintas para responsabilidades de administración, docencia y estudiantes.", "Comunicación por módulo, materiales, tareas, entregas y feedback.", "Arquitectura full-stack tipada con tests, auditorías y documentación de despliegue."], lessons: ["Un producto educativo es un problema de orquestación antes que de componentes.", "La interfaz más útil suele volver obvia la próxima responsabilidad."], status: "En producción", projectType: "Producto propio", role: "Fundador y lead developer", services: ["Estrategia de producto", "Diseño de producto", "Desarrollo full-stack"], proof: ["Flujos de aprendizaje multi-tenant para administración, docentes y estudiantes", "Arquitectura full-stack tipada con tests y documentación operativa"], media: projectMedia.es["briquette-lms"], architectureSummary: "Una plataforma de aprendizaje multi-tenant que unifica roles, módulos, entregas, feedback y comunicación.", privacyNotes: "No se publican datos de estudiantes, cursos, tenants ni operaciones." },
    { slug: "server-watch", frame: "terminal", stack: ["Rust", "SQLite", "Bash"], year: "2026", eyebrow: "Infraestructura", title: "Briquette Server Watch", category: "Operaciones", status: "Funcional", projectType: "Producto propio", summary: "Un monitor pequeño para Linux que avisa por Telegram cuando algo cambia, no cada 15 segundos mientras sigue roto.", outcome: "Saber si se cayó el servidor o solo la red.", scope: "Producto, servicio en Rust y documentación", role: "Diseño de producto y desarrollo en Rust", problem: "Muchos monitores repiten la misma alerta hasta que la gente la silencia, y callan cuando se cae internet, que es cuando más importan.", decisions: ["Avisar solo cuando cambia el estado, con un margen para que una métrica al límite no oscile.", "Guardar las alertas antes de enviarlas, para que sobrevivan reinicios y cortes de internet.", "Entregar un solo binario con la base de datos adentro, sin nada más que instalar."], evidence: ["Alertas entregadas una sola vez tras simular un corte y un reinicio.", "Distingue un reinicio normal de un corte de energía o una caída.", "Lee el estado del hardware Dell, con un servidor simulado para probarlo sin el equipo."], lessons: ["Una alerta que nadie lee es peor que ninguna.", "Que falten datos no significa que todo esté bien."], services: ["Desarrollo en Rust", "Arquitectura de sistemas", "Documentación técnica"], proof: ["Alertas que sobreviven reinicios y cortes", "Un solo binario, sin base de datos externa"], architectureSummary: "Los recolectores alimentan un motor de reglas que guarda estado y mensajes pendientes en SQLite en una sola transacción; un proceso aparte entrega cada canal.", privacyNotes: "Las capturas salen de un entorno de demostración con hardware simulado. No se muestran servidores reales.", media: projectMedia.es["server-watch"] },
    { slug: "e-grua", frame: "phone", eyebrow: "Plataforma operativa", title: "E‑Grúa", summary: "Una plataforma web de grúas y montacargas: el cliente pide, el operador responde y administración supervisa.", outcome: "Un pedido de servicio que se entiende desde el primer toque hasta la entrega.", category: "Productos", stack: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "Zod", "Tailwind CSS", "PWA", "pnpm", "Docker"], scope: "Producto, contratos compartidos y plataforma", year: "2026", problem: "Una plataforma de servicios de campo reúne personas, permisos, ubicaciones, documentos, reglas de precio y momentos urgentes. Cada superficie debe ser clara y el sistema consistente.", decisions: ["Separar responsabilidades de cliente, operador y administración sin duplicar dominio.", "Usar schemas compartidos para alinear API, validación e interfaces.", "Diseñar mobile-first para el trabajo y mantener administración legible en pantallas grandes."], evidence: ["Superficies PWA para clientes y operadores más dashboard administrativo.", "Contratos TypeScript y Zod compartidos entre cliente y API.", "Conceptos operativos de verificación, documentos, precios, calificaciones y reportes."], lessons: ["Los productos multi-lado se entienden cuando cada rol ve solo la próxima decisión útil.", "Los contratos compartidos son una herramienta de producto: mantienen promesas consistentes."], status: "En desarrollo", projectType: "Proyecto para cliente", role: "Diseño de producto, arquitectura y desarrollo full-stack", services: ["Diseño de producto", "Arquitectura de software", "Desarrollo full-stack"], proof: ["Flujos para cliente, operador y administración", "Contratos TypeScript y Zod compartidos entre cliente y API"], media: projectMedia.es["e-grua"], architectureSummary: "Una plataforma web multi-lado con contratos compartidos que conecta experiencias de cliente, operador y administración.", privacyNotes: "No se publican operaciones, documentos, precios ni datos personales del cliente." },
    { slug: "mitocircos-studio", frame: "figure", eyebrow: "Visualización científica", title: "ChondriView", summary: "Gráficos circulares interactivos para explorar datasets mitocondriales.", outcome: "Explorar los datos en pantalla antes de exportar la figura.", category: "Ciencia", stack: ["React", "TypeScript", "Vite", "D3", "Tailwind CSS", "Vitest"], scope: "Concepto de producto y visualización", year: "2026", problem: "Los datos biológicos densos exigen sostener demasiada estructura en la cabeza. La interfaz debía mostrar relaciones, patrones y contexto juntos.", decisions: ["Tratar la visualización como lectura guiada, no como catálogo de gráficos.", "Mantener transformaciones explícitas para que las conclusiones sean inspeccionables.", "Usar interacción para revelar detalle progresivamente."], evidence: ["Base React y D3 para visuales científicos interactivos.", "Superficie de gráficos e iconografía reutilizable para una herramienta enfocada.", "Dirección visual que conecta rigor científico con interacción cercana."], lessons: ["Las herramientas científicas generan confianza cuando su historia visual se puede inspeccionar.", "Una buena interfaz de datos deja lugar a la curiosidad sin ocultar la estructura."], status: "Proyecto científico funcional", projectType: "Herramienta científica", role: "Diseño y desarrollo de la herramienta", services: ["Diseño de herramientas científicas", "Visualización de datos", "Desarrollo frontend"], proof: ["Visualizaciones interactivas con React y D3 para datasets mitocondriales", "Transformaciones explícitas e interacción progresiva"], media: projectMedia.es["mitocircos-studio"], architectureSummary: "Una interfaz científica enfocada que combina transformaciones de datos explícitas con superficies de visualización D3 interactivas.", privacyNotes: "No se incluyen datos de investigación inéditos ni datasets privados." },
    { slug: "rust-dashboard", frame: "terminal", eyebrow: "Dashboard de sistemas", title: "Rust Dashboard", summary: "Un agente en Rust lee el servidor y sus contenedores Docker; una interfaz en Svelte muestra su estado.", outcome: "Una sola pantalla para ver qué contenedor falló y qué tan cargado está el servidor.", category: "Operaciones", stack: ["Rust", "Axum", "Tokio", "Svelte", "TypeScript", "Vite", "SQLite", "Docker", "WebSockets"], scope: "Arquitectura, agente e interfaz", year: "2026", problem: "El estado de un sistema es rico pero pocas veces legible. Operaciones necesita una superficie confiable que convierta contenedores, recursos y eventos en acción.", decisions: ["Separar colección y presentación para que el agente sirva más allá de una UI.", "Usar un contrato tipado entre datos Rust y la superficie Svelte.", "Diseñar alrededor de jerarquía de señales, no de una pared de métricas."], evidence: ["Arquitectura de agente Rust para información de sistema y Docker.", "Shell de dashboard Svelte con datos tipados y estados operativos.", "Forma de despliegue detrás de Traefik preparada para entornos reales."], lessons: ["La observabilidad es un problema de producto: señal sin jerarquía es ruido.", "Un contrato pequeño conserva libertad entre agente de sistemas e interfaces."], status: "En producción", projectType: "Herramienta personal", role: "Arquitectura, agente Rust y dashboard web", services: ["Arquitectura de sistemas", "Desarrollo en Rust", "Desarrollo de dashboards"], proof: ["Agente Rust para información de sistema y Docker", "Dashboard web con estados operativos tipados"], media: projectMedia.es["rust-dashboard"], architectureSummary: "Un agente Rust de recolección está separado de un dashboard web tipado para que los datos sirvan a más de una interfaz.", privacyNotes: "No se publican detalles de infraestructura, hostnames, direcciones, credenciales ni datos en vivo." },
    { slug: "fungaplasmid", frame: "plate", stack: ["Python", "Conda", "Docker"], year: "2026", eyebrow: "Bioinformática", title: "FungaPlasmid", category: "Ciencia", status: "Beta", projectType: "Herramienta científica", summary: "Un pipeline que encuentra plásmidos y otros elementos móviles en genomas de hongos, donde las herramientas para bacterias suelen fallar.", outcome: "Cada resultado viene con la evidencia que lo sostiene.", scope: "Método, pipeline y validación", role: "Diseño del método y desarrollo", problem: "Los detectores de plásmidos más usados dependen de bases de datos bacterianas. Los plásmidos de hongos tienen otras señales, y los ensambladores suelen partirlos o descartarlos.", decisions: ["Combinar varias señales: repeticiones invertidas, genes marcadores y número de copias.", "Conservar toda la evidencia en la salida para que cada investigador aplique su criterio.", "Decir con claridad qué está validado y qué sigue siendo experimental."], evidence: ["Cada clase de elemento probada con una muestra pública real, con controles negativos.", "Mapas de genes listos para publicación y un reporte interactivo.", "Una prueba automática que repite un caso conocido con lecturas simuladas."], lessons: ["Un método prestado de bacterias puede fallar en silencio en hongos.", "Una muestra por clase calibra una herramienta; no demuestra qué tan bien rinde."], services: ["Bioinformática", "Desarrollo en Python", "Visualización científica"], proof: ["Probado con datos públicos y controles negativos", "Mapas de genes listos para publicación"], architectureSummary: "Un flujo en Snakemake limpia y ensambla las lecturas, busca estructura y genes marcadores, y clasifica cada fragmento con su evidencia.", privacyNotes: "Solo se muestran datos públicos de secuenciación.", media: projectMedia.es["fungaplasmid"] }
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
    { name: "Angular", icon: "siAngular" },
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
    title: { en: "ChondriView", es: "ChondriView" },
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
