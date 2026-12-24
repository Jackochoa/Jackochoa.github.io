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
export type FrameKind = "fan" | "device" | "windows" | "bleed" | "terminal" | "phone" | "figure" | "plate";

export type ProjectCase = {
  slug: string;
  frame: FrameKind;
  /** Public site of the product, when it has one. */
  liveUrl?: string;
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

type ProjectSlug = "campaign-platform" | "medical-brigade" | "restaurant-menu" | "microbiota-reports" | "catering-erp" | "server-watch" | "fungaplasmid" | "e-grua" | "kimiento" | "rust-dashboard" | "mitocircos-studio";

const projectMedia = {
  en: {
    "campaign-platform": [
      { path: "/images/campaign-site.webp", type: "screenshot", alt: "Landing page of a sample campaign, with a large headline beside a photo of a beach.", caption: "Landing page. The team edits its text, photos, and colors.", aspectRatio: "1400 / 875" },
      { path: "/images/campaign-report.webp", type: "screenshot", alt: "First step of a form to report a problem: garbage, water, safety, streets, or other.", caption: "Neighbors report a problem in four steps, with a photo.", aspectRatio: "640 / 1385" },
      { path: "/images/campaign-tracker.webp", type: "screenshot", alt: "Landing page of a garbage truck tracker, in green, with an arrival estimate.", caption: "Demo of a garbage truck tracker, with its own landing page.", aspectRatio: "1400 / 875" },
      { path: "/images/campaign-truck.webp", type: "screenshot", alt: "Phone map with the route of a truck and its arrival in eight minutes.", caption: "The demo warns when the truck is 300 m away.", aspectRatio: "640 / 1254" },
      { path: "/images/campaign-bingo.webp", type: "screenshot", alt: "Bingo card on a phone with the last number called.", caption: "Live bingo: the numbers reach every phone at once.", aspectRatio: "640 / 1385" },
      { path: "/images/campaign-bingo-panel.webp", type: "screenshot", alt: "Bingo operator panel with the 75 numbers and the ones already called.", caption: "Operator panel for the bingo.", aspectRatio: "1400 / 875" },
      { path: "/images/campaign-count.webp", type: "screenshot", alt: "Vote count dashboard with fictional candidates, trend, seats, and alerts.", caption: "Internal vote count, with fictional data. It flags tally sheets that do not add up.", aspectRatio: "1400 / 875" },
    ],
    "medical-brigade": [
      { path: "/images/brigade-queue.webp", type: "screenshot", alt: "Doctor's queue with six fictional patients, vital signs, and waiting time.", caption: "The doctor's queue, with vital signs taken at triage.", aspectRatio: "1400 / 875" },
      { path: "/images/brigade-phone.webp", type: "screenshot", alt: "Visit on a phone with patient data, vital signs, and prescription.", caption: "The same visit on a phone.", aspectRatio: "640 / 1385" },
      { path: "/images/brigade-visit.webp", type: "screenshot", alt: "Visit screen with diagnosis, prescription, and referral to ultrasound.", caption: "Diagnosis, prescription, and referral on one screen.", aspectRatio: "1400 / 875" },
      { path: "/images/brigade-triage.webp", type: "screenshot", alt: "Triage form with identification and vital signs.", caption: "Triage registers the patient, with or without an ID.", aspectRatio: "1400 / 875" },
      { path: "/images/brigade-pharmacy.webp", type: "screenshot", alt: "Pharmacy stock with levels and minimums for each medicine.", caption: "Pharmacy stock with a minimum for each medicine.", aspectRatio: "1400 / 875" },
    ],
    "restaurant-menu": [
      { path: "/images/menu-coral.webp", type: "screenshot", alt: "Landing page of a sample restaurant in coral.", caption: "The template in coral.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-blue.webp", type: "screenshot", alt: "The same landing page in blue and pink.", caption: "The same template in blue.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-green.webp", type: "screenshot", alt: "The same landing page in green.", caption: "The same template in green.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-violet.webp", type: "screenshot", alt: "The same landing page in violet and lime.", caption: "The same template in violet.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-phone.webp", type: "screenshot", alt: "Digital menu on a phone with categories, prices, and add buttons.", caption: "The menu opens from the QR code on the table.", aspectRatio: "640 / 1385" },
      { path: "/images/menu-item.webp", type: "screenshot", alt: "Dish with optional extras and the total price on the button.", caption: "Extras update the price, and the order goes out by WhatsApp.", aspectRatio: "640 / 1385" },
      { path: "/images/menu-panel.webp", type: "screenshot", alt: "Panel to change prices and mark dishes as sold out.", caption: "The restaurant changes prices and marks what ran out.", aspectRatio: "640 / 894" },
    ],
    "microbiota-reports": [
      { path: "/images/microbiota-summary.webp", type: "screenshot", alt: "Interactive report: table of eight indicators with their status next to a radar chart.", caption: "Interactive report with a synthetic sample. It shows levels in words, not raw numbers.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-phone.webp", type: "screenshot", alt: "The interactive report on a phone, with the radar chart and the diversity scale.", caption: "The same report on a phone.", aspectRatio: "780 / 1578" },
      { path: "/images/microbiota-composition.webp", type: "screenshot", alt: "Bacterial composition compared with the reference range, and the most abundant species.", caption: "Composition of the sample against the usual range.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-indicators.webp", type: "screenshot", alt: "Metabolic indicator with the bacteria behind it, what can help, and what to limit.", caption: "Each indicator shows the bacteria behind it and what to do about it.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-groups.webp", type: "screenshot", alt: "Functional groups against their favourable zone and a grid of the species that support each group.", caption: "Functional groups and the species that support them.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-lab.webp", type: "screenshot", alt: "Lab interface with the five steps from samples to signed PDF and the reports for each patient.", caption: "Lab interface: from sequences to a signed PDF.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-report-patient.webp", type: "screenshot", alt: "First page of the printed patient report.", caption: "Printed patient report. Words only, no figures.", aspectRatio: "745 / 1053" },
      { path: "/images/microbiota-report-doctor.webp", type: "screenshot", alt: "Page of the doctor report with recommendations grouped by indicator.", caption: "Doctor report: recommendations first, then each section.", aspectRatio: "745 / 1053" },
    ],
    "catering-erp": [
      { path: "/images/catering-erp-kitchen.webp", type: "screenshot", alt: "Kitchen board with orders in three columns: planned, in preparation, and ready.", caption: "Kitchen board with demo orders.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-dashboard.webp", type: "screenshot", alt: "Main panel with sales, deposits, orders, and the delivery schedule.", caption: "Main panel with demo data.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-reheating.webp", type: "screenshot", alt: "Editor for reheating instructions next to a preview of what the customer sees.", caption: "Reheating guide: the kitchen writes it and sees what the customer will get.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-card.webp", type: "screenshot", alt: "Public card on a phone with steps to store and reheat an order.", caption: "The customer opens the card from a QR code.", aspectRatio: "430 / 900" },
    ],
    "server-watch": [
      { path: "/images/server-watch-alert.webp", type: "screenshot", alt: "Terminal showing a critical power supply alert and the metrics behind it.", caption: "A power supply fault, simulated with the bundled mock server.", aspectRatio: "1000 / 620" },
      { path: "/images/server-watch-metrics.webp", type: "screenshot", alt: "Terminal listing processor, disk, memory, network, and hardware readings.", caption: "One collection cycle on a demo setup.", aspectRatio: "1000 / 620" },
    ],
    "fungaplasmid": [
      { path: "/images/fungaplasmid-maps.webp", type: "figure", alt: "Gene maps of three fungal elements: a linear plasmid with inverted repeats, another linear plasmid, and a putative retroplasmid.", caption: "Maps the pipeline drew from public sequencing data.", aspectRatio: "1600 / 1130" },
      { path: "/images/fungaplasmid-report.webp", type: "screenshot", alt: "Interactive chart of coverage against GC content, colored by the class of each fragment.", caption: "Interactive report: each point is a fragment of a public genome.", aspectRatio: "1440 / 900" },
    ],
    "e-grua": [
      { path: "/images/egrua-client-request.webp", type: "screenshot", alt: "E-Grúa customer request screen on mobile.", caption: "Customer request flow for field service.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-operator-panel.webp", type: "screenshot", alt: "E-Grúa operator panel on mobile.", caption: "Operator panel for reviewing and coordinating services.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-admin-dashboard.webp", type: "screenshot", alt: "E-Grúa administration dashboard.", caption: "Administration dashboard for operational oversight.", aspectRatio: "1440 / 900" },
    ],
    "kimiento": [
      { path: "/images/kimiento-school-today.webp", type: "screenshot", alt: "Teacher's day in a sample school: week view, work to grade, and students falling behind.", caption: "A sample school. Teachers start with what needs grading today.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-academy-course.webp", type: "screenshot", alt: "Course page of a sample language academy, in blue.", caption: "A language academy, with its own color and address.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-institute-register.webp", type: "screenshot", alt: "Course register of a sample trade institute, in green, with grades and overdue work.", caption: "The course register: grades, pending work, and overdue work in one table.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-company-today.webp", type: "screenshot", alt: "Daily view of a sample company training space, in purple.", caption: "Company training: the same product, with other words and another brand.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-family.webp", type: "screenshot", alt: "Family portal on a phone, with progress and recent work of one student.", caption: "Family portal on the phone.", aspectRatio: "780 / 1600" },
      { path: "/images/kimiento-grades.webp", type: "screenshot", alt: "Student grades on a phone.", caption: "A student checks grades from the browser, with nothing to install.", aspectRatio: "780 / 1600" },
      { path: "/images/kimiento-brand.webp", type: "screenshot", alt: "Brand settings with name, address, logo, and preview.", caption: "Each institution sets its name, logo, and color.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-certificate.webp", type: "screenshot", alt: "Public page confirming that a certificate is valid.", caption: "Anyone can verify a certificate with its code.", aspectRatio: "1000 / 720" },
    ],
    "rust-dashboard": [
      { path: "/images/rust-dashboard.webp", type: "screenshot", alt: "Rust Dashboard operational monitoring interface.", caption: "Operational dashboard for system and Docker signals.", aspectRatio: "1583 / 714" },
    ],
    "mitocircos-studio": [
      { path: "/images/mitocircos-studio.webp", type: "screenshot", alt: "ChondriView mitochondrial data visualization.", caption: "Interactive visual studio for mitochondrial data tracks.", aspectRatio: "1440 / 938" },
    ],
  },
  es: {
    "campaign-platform": [
      { path: "/images/campaign-site.webp", type: "screenshot", alt: "Portada de una campaña de ejemplo, con un titular grande junto a la foto de una playa.", caption: "Landing. El equipo edita textos, fotos y colores.", aspectRatio: "1400 / 875" },
      { path: "/images/campaign-report.webp", type: "screenshot", alt: "Primer paso de un formulario para reportar un problema: basura, agua, seguridad, calles u otro.", caption: "Los vecinos reportan un problema en cuatro pasos, con foto.", aspectRatio: "640 / 1385" },
      { path: "/images/campaign-tracker.webp", type: "screenshot", alt: "Landing de un rastreador de camiones de basura, en verde, con hora estimada de llegada.", caption: "Demo de un rastreador de camiones de basura, con su propia landing.", aspectRatio: "1400 / 875" },
      { path: "/images/campaign-truck.webp", type: "screenshot", alt: "Mapa en el celular con la ruta de un camión y su llegada en ocho minutos.", caption: "La demo avisa cuando el camión está a 300 m.", aspectRatio: "640 / 1254" },
      { path: "/images/campaign-bingo.webp", type: "screenshot", alt: "Tabla de bingo en el celular con el último número cantado.", caption: "Bingo en vivo: los números llegan a todos los celulares a la vez.", aspectRatio: "640 / 1385" },
      { path: "/images/campaign-bingo-panel.webp", type: "screenshot", alt: "Panel del operador del bingo con los 75 números y los ya cantados.", caption: "Panel del operador del bingo.", aspectRatio: "1400 / 875" },
      { path: "/images/campaign-count.webp", type: "screenshot", alt: "Tablero de conteo de votos con candidaturas ficticias, tendencia, escaños y alertas.", caption: "Conteo interno de votos, con datos ficticios. Señala las actas que no cuadran.", aspectRatio: "1400 / 875" },
    ],
    "medical-brigade": [
      { path: "/images/brigade-queue.webp", type: "screenshot", alt: "Cola del médico con seis pacientes ficticios, signos vitales y tiempo de espera.", caption: "La cola del médico, con los signos vitales tomados en triaje.", aspectRatio: "1400 / 875" },
      { path: "/images/brigade-phone.webp", type: "screenshot", alt: "Consulta en el celular con datos del paciente, signos vitales y receta.", caption: "La misma consulta en el celular.", aspectRatio: "640 / 1385" },
      { path: "/images/brigade-visit.webp", type: "screenshot", alt: "Pantalla de consulta con diagnóstico, receta y derivación a ecografía.", caption: "Diagnóstico, receta y derivación en una pantalla.", aspectRatio: "1400 / 875" },
      { path: "/images/brigade-triage.webp", type: "screenshot", alt: "Formulario de triaje con identificación y signos vitales.", caption: "Triaje registra al paciente, con o sin documento.", aspectRatio: "1400 / 875" },
      { path: "/images/brigade-pharmacy.webp", type: "screenshot", alt: "Inventario de farmacia con nivel y mínimo de cada medicamento.", caption: "Inventario de farmacia con un mínimo por medicamento.", aspectRatio: "1400 / 875" },
    ],
    "restaurant-menu": [
      { path: "/images/menu-coral.webp", type: "screenshot", alt: "Landing de un restaurante de ejemplo en coral.", caption: "La plantilla en coral.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-blue.webp", type: "screenshot", alt: "La misma landing en azul y rosado.", caption: "La misma plantilla en azul.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-green.webp", type: "screenshot", alt: "La misma landing en verde.", caption: "La misma plantilla en verde.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-violet.webp", type: "screenshot", alt: "La misma landing en violeta y lima.", caption: "La misma plantilla en violeta.", aspectRatio: "1400 / 875" },
      { path: "/images/menu-phone.webp", type: "screenshot", alt: "Menú digital en el celular con categorías, precios y botones para agregar.", caption: "El menú se abre desde el QR de la mesa.", aspectRatio: "640 / 1385" },
      { path: "/images/menu-item.webp", type: "screenshot", alt: "Plato con extras opcionales y el precio total en el botón.", caption: "Los extras actualizan el precio y el pedido sale por WhatsApp.", aspectRatio: "640 / 1385" },
      { path: "/images/menu-panel.webp", type: "screenshot", alt: "Panel para cambiar precios y marcar platos agotados.", caption: "El local cambia precios y marca lo que se agotó.", aspectRatio: "640 / 894" },
    ],
    "microbiota-reports": [
      { path: "/images/microbiota-summary.webp", type: "screenshot", alt: "Reporte interactivo: tabla de ocho indicadores con su estado junto a un gráfico de radar.", caption: "Reporte interactivo con una muestra sintética. Muestra niveles en palabras, no números crudos.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-phone.webp", type: "screenshot", alt: "El reporte interactivo en el celular, con el radar y la escala de diversidad.", caption: "El mismo reporte en el celular.", aspectRatio: "780 / 1578" },
      { path: "/images/microbiota-composition.webp", type: "screenshot", alt: "Composición bacteriana comparada con el rango de referencia y especies más abundantes.", caption: "Composición de la muestra frente al rango habitual.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-indicators.webp", type: "screenshot", alt: "Indicador metabólico con las bacterias que lo componen, qué puede ayudar y qué limitar.", caption: "Cada indicador muestra las bacterias que lo componen y qué se puede hacer.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-groups.webp", type: "screenshot", alt: "Grupos funcionales frente a su zona favorable y cuadrícula de especies que sostienen cada grupo.", caption: "Grupos funcionales y las especies que los sostienen.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-lab.webp", type: "screenshot", alt: "Interfaz de laboratorio con los cinco pasos, de muestras a PDF firmado, y los reportes por paciente.", caption: "Interfaz de laboratorio: de las secuencias al PDF firmado.", aspectRatio: "1600 / 1025" },
      { path: "/images/microbiota-report-patient.webp", type: "screenshot", alt: "Primera página del reporte impreso del paciente.", caption: "Reporte impreso del paciente. Solo palabras, sin cifras.", aspectRatio: "745 / 1053" },
      { path: "/images/microbiota-report-doctor.webp", type: "screenshot", alt: "Página del reporte médico con recomendaciones agrupadas por indicador.", caption: "Reporte médico: primero las recomendaciones, luego cada sección.", aspectRatio: "745 / 1053" },
    ],
    "catering-erp": [
      { path: "/images/catering-erp-kitchen.webp", type: "screenshot", alt: "Tablero de cocina con pedidos en tres columnas: planificado, en preparación y listo.", caption: "Tablero de cocina con pedidos de demostración.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-dashboard.webp", type: "screenshot", alt: "Panel principal con ventas, abonos, pedidos y cronograma de entregas.", caption: "Panel principal con datos de demostración.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-reheating.webp", type: "screenshot", alt: "Editor de instrucciones de recalentado junto a la vista previa del cliente.", caption: "Guía de recalentado: la cocina la escribe y ve lo que recibirá el cliente.", aspectRatio: "1440 / 900" },
      { path: "/images/catering-erp-card.webp", type: "screenshot", alt: "Tarjeta pública en el celular con pasos para guardar y recalentar un pedido.", caption: "El cliente abre la tarjeta desde un código QR.", aspectRatio: "430 / 900" },
    ],
    "server-watch": [
      { path: "/images/server-watch-alert.webp", type: "screenshot", alt: "Terminal con una alerta crítica de fuente de poder y las métricas que la explican.", caption: "Falla de una fuente de poder, simulada con el servidor de prueba incluido.", aspectRatio: "1000 / 620" },
      { path: "/images/server-watch-metrics.webp", type: "screenshot", alt: "Terminal con lecturas de procesador, disco, memoria, red y hardware.", caption: "Un ciclo de recolección en un entorno de demostración.", aspectRatio: "1000 / 620" },
    ],
    "fungaplasmid": [
      { path: "/images/fungaplasmid-maps.webp", type: "figure", alt: "Mapas de genes de tres elementos de hongos: un plásmido lineal con repeticiones invertidas, otro plásmido lineal y un posible retroplásmido.", caption: "Mapas que dibujó el pipeline a partir de datos públicos de secuenciación.", aspectRatio: "1600 / 1130" },
      { path: "/images/fungaplasmid-report.webp", type: "screenshot", alt: "Gráfico interactivo de cobertura frente a contenido GC, coloreado por clase de fragmento.", caption: "Reporte interactivo: cada punto es un fragmento de un genoma público.", aspectRatio: "1440 / 900" },
    ],
    "e-grua": [
      { path: "/images/egrua-client-request.webp", type: "screenshot", alt: "Pantalla móvil de solicitud de cliente en E-Grúa.", caption: "Flujo de pedido del cliente para un servicio de campo.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-operator-panel.webp", type: "screenshot", alt: "Panel móvil del operador de E-Grúa.", caption: "Panel del operador para revisar y coordinar servicios.", aspectRatio: "390 / 844" },
      { path: "/images/egrua-admin-dashboard.webp", type: "screenshot", alt: "Dashboard administrativo de E-Grúa.", caption: "Dashboard administrativo para supervisar operaciones.", aspectRatio: "1440 / 900" },
    ],
    "kimiento": [
      { path: "/images/kimiento-school-today.webp", type: "screenshot", alt: "Día de una docente en un colegio de ejemplo: semana, entregas por corregir y estudiantes atrasados.", caption: "Un colegio de ejemplo. El docente empieza por lo que debe corregir hoy.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-academy-course.webp", type: "screenshot", alt: "Página de un curso en una academia de idiomas de ejemplo, en azul.", caption: "Una academia de idiomas, con su propio color y dirección.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-institute-register.webp", type: "screenshot", alt: "Registro de un instituto técnico de ejemplo, en verde, con notas y entregas vencidas.", caption: "El registro del curso: notas, pendientes y vencidas en una sola tabla.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-company-today.webp", type: "screenshot", alt: "Vista del día en un espacio de capacitación de empresa de ejemplo, en morado.", caption: "Capacitación de empresa: el mismo producto, con otras palabras y otra marca.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-family.webp", type: "screenshot", alt: "Portal de familias en el celular, con avance y entregas de una estudiante.", caption: "Portal de familias en el celular.", aspectRatio: "780 / 1600" },
      { path: "/images/kimiento-grades.webp", type: "screenshot", alt: "Notas de un estudiante en el celular.", caption: "El estudiante revisa sus notas desde el navegador, sin instalar nada.", aspectRatio: "780 / 1600" },
      { path: "/images/kimiento-brand.webp", type: "screenshot", alt: "Ajustes de marca con nombre, dirección, logo y vista previa.", caption: "Cada institución define su nombre, logo y color.", aspectRatio: "1400 / 875" },
      { path: "/images/kimiento-certificate.webp", type: "screenshot", alt: "Página pública que confirma que un certificado es válido.", caption: "Cualquiera puede verificar un certificado con su código.", aspectRatio: "1000 / 720" },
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
    tagline: "medicine and software",
    nav: { work: "Work", about: "About", process: "Process", contact: "Start a conversation" },
    home: {
      title: "I build software for schools, labs, kitchens, and servers.",
      intro: "I’m Jackson. I study Medicine in Guayaquil and, in parallel, I design and build landing pages, platforms, and the systems other people work with.",
      audiences: { schools: "kimiento", labs: "microbiota-reports", kitchens: "catering-erp", servers: "server-watch" },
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
    tagline: "medicina y software",
    nav: { work: "Proyectos", about: "Sobre mí", process: "Proceso", contact: "Hablemos" },
    home: {
      title: "Hago software para colegios, laboratorios, cocinas y servidores.",
      intro: "Soy Jackson. Estudio Medicina en Guayaquil y, en paralelo, diseño y programo landings, plataformas y los sistemas con los que otros trabajan.",
      audiences: { colegios: "kimiento", laboratorios: "microbiota-reports", cocinas: "catering-erp", servidores: "server-watch" },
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
    { slug: "kimiento", frame: "fan", liveUrl: "https://briquette.cc/lms/", eyebrow: "Education platform", title: "Kimiento", category: "Products", status: "In production", projectType: "Own product", year: "2026", summary: "One platform for courses, grades, attendance, and families. Each institution uses it with its own name, colors, and address.", outcome: "Teachers open one list and know what to grade today.", scope: "Product, brand, platform, and landing page", role: "Founder and lead developer", problem: "Schools run on spreadsheets, chat groups, and folders. Teachers lose track of what is left to grade, and families find out late.", decisions: ["Start each role with what is due today instead of a panel of charts.", "Calculate the final grade in one place, so the report card, certificate, and register always agree.", "Let each institution set its brand, vocabulary, and grade scale without separate versions of the code."], evidence: ["Schools, academies, institutes, and companies use the same code with different words and colors.", "Works on the phone from the browser, in Spanish, English, and Portuguese.", "Family portal, weighted grades, attendance, report cards, and certificates anyone can verify."], lessons: ["In education, the most useful screen is the one that says what comes next.", "A platform for many institutions needs clear limits between them from the first day."], services: ["Product and brand", "Product design", "Full-stack development"], proof: ["Each institution with its own brand and address", "Family portal and verifiable certificates"], architectureSummary: "React on the front, Express and PostgreSQL on the back. Redis handles live updates and background jobs, and each institution's data stays separate.", privacyNotes: "The institutions and people in the screenshots are examples.", stack: ["React", "TypeScript", "Vite", "Express", "Drizzle", "PostgreSQL", "Redis", "BullMQ", "Socket.io", "Tailwind CSS", "Playwright", "Docker"], media: projectMedia.en.kimiento },
    { slug: "microbiota-reports", frame: "device", stack: ["R", "Shiny", "Typst", "Bash", "Conda"], year: "2026", eyebrow: "Health and bioinformatics", title: "Microbiota Reports", category: "Science", status: "Functional", projectType: "Client project", summary: "From gut microbiota sequencing to a report the patient understands and another the doctor can use.", outcome: "One sample, two reports: each reader gets what they can act on.", scope: "Pipeline, reports, lab interface, and portal", role: "Bioinformatics, report design, and development", problem: "A 16S sequencing result is a table of bacteria. The patient needs plain language, the doctor needs detail, and the lab needs to produce both without editing files by hand.", decisions: ["Write two reports instead of one: the patient version uses words only, and a check rejects any figure in it.", "Keep every clinical threshold in one rules file the lab can edit, with an audit trail.", "Never overwrite approved rules or texts; changes go to a separate profile."], evidence: ["R pipeline from raw reads to diversity, inflammation, fibre, and pathogen indicators.", "PDF reports for patient and doctor, plus an interactive version.", "Lab interface and a login portal where doctors see only their assigned patients."], lessons: ["The same data needs different words for each reader.", "Clinical rules belong where the lab can read them, not buried in code."], services: ["Bioinformatics", "Report design", "Web development"], proof: ["Pipeline from raw reads to a finished PDF", "Portal with separate access for patients and doctors"], architectureSummary: "An R pipeline (DADA2 and phyloseq) feeds report templates in Typst; two Shiny applications cover the lab interface and the portal.", privacyNotes: "The client is not named. Every image uses a synthetic sample; no patient data is published.", media: projectMedia.en["microbiota-reports"] },
    { slug: "catering-erp", frame: "windows", stack: ["TypeScript", "Angular", "NestJS", "Nx", "Prisma", "PostgreSQL", "Zod", "Docker", "pnpm"], year: "2026", eyebrow: "Business management", title: "Catering ERP", category: "Operations", status: "In production", projectType: "Client project", summary: "A management system for a catering company: quotes, orders, kitchen, deliveries, and payments in one place.", outcome: "An order moves from quote to kitchen to delivery without being typed again.", scope: "Architecture, API, web application, and operations", role: "Architecture and full-stack development", problem: "A catering order touches sales, kitchen, delivery, and finance. When each area keeps its own list, dates, deposits, and quantities stop matching.", decisions: ["Track fulfillment, payment, and invoicing separately, because they do not move at the same pace.", "Freeze prices in the order so later catalog changes do not rewrite past sales.", "Define what each module owns before building it, and connect modules only through explicit contracts."], evidence: ["Quoting, orders, kitchen board, schedule, suppliers, and bank reconciliation.", "More than 300 test files across the API and the web application.", "Separate staging and production environments, with encrypted backups and restore drills."], lessons: ["In an ERP the hard part is agreeing on who owns each piece of data.", "A backup only counts once you have restored it."], services: ["Software architecture", "Full-stack development", "Infrastructure"], proof: ["Quotes, orders, kitchen, and finance connected", "More than 300 test files"], architectureSummary: "A modular monorepo with an Angular web application, a NestJS API, and PostgreSQL. Modules talk through application ports and never read each other's tables.", privacyNotes: "The client is not named and its brand is masked. The screenshots use demo data.", media: projectMedia.en["catering-erp"] },
    { slug: "campaign-platform", frame: "device", eyebrow: "Landing pages and web tools", title: "Campaign platform", category: "Landing pages", status: "In production", projectType: "Client project", year: "2026", summary: "A campaign landing page that its own team edits, and the tools that grew around it: neighbor reports, live bingo, a truck tracker, and a vote count.", outcome: "The team publishes changes without calling a developer.", scope: "Landing page, editor, forms, panels, and hosting", role: "Design and full-stack development", problem: "A local campaign needed to explain its proposals, listen to neighbors, and change content every day, with most visits coming from phones.", decisions: ["Generate static pages, so the site loads fast and holds traffic peaks.", "Give the team an editor with a live preview for text, photos, and colors.", "Build each tool as a small separate service, so one failure does not take down the site."], evidence: ["The site is online, with subscribers, notices to the team, backups, and privacy-friendly analytics.", "Neighbor reports are sent with a photo in four steps.", "The bingo and the truck tracker were delivered as working demos."], lessons: ["A landing page lasts when the people who use it can change it.", "On a busy day, a simple tool that works without signal beats a complete one."], services: ["Landing page design", "Full-stack development", "Hosting and analytics"], proof: ["Landing page edited by the client's team", "Reports, bingo, truck tracker, and vote count"], stack: ["Astro", "TypeScript", "Node.js", "Go", "React", "SQLite", "PWA", "Docker", "Traefik", "Umami"], architectureSummary: "Astro generates the site and rebuilds it when the team saves. Small Node.js and Go services with SQLite handle forms and the bingo. The vote count works offline on the phone.", privacyNotes: "The client is not named. Names, logos, faces, and colors were replaced, and all figures are fictional.", media: projectMedia.en["campaign-platform"] },
    { slug: "server-watch", frame: "terminal", stack: ["Rust", "SQLite", "Bash"], year: "2026", eyebrow: "Infrastructure", title: "Briquette Server Watch", category: "Operations", status: "Functional", projectType: "Own product", summary: "A small Linux monitor that sends a Telegram message when something changes, not every 15 seconds while it stays broken.", outcome: "Knowing whether the server went down or only the network did.", scope: "Product, Rust daemon, and documentation", role: "Product design and Rust development", problem: "Most monitors repeat the same alert until people mute it, and go silent when the internet drops, which is when they matter most.", decisions: ["Notify only on state changes, with a margin so a metric at the limit does not flap.", "Store alerts before sending them, so they survive restarts and internet outages.", "Ship one binary with its database inside, so there is nothing else to install."], evidence: ["Alerts delivered once after a simulated outage and a restart.", "Tells a clean reboot from a power loss or a crash.", "Reads Dell hardware health, with a mock server to test it without the machine."], lessons: ["An alert nobody reads is worse than none.", "Missing data does not mean everything is fine."], services: ["Rust development", "Systems architecture", "Technical documentation"], proof: ["Alerts that survive restarts and outages", "A single binary, no external database"], architectureSummary: "Collectors feed a rules engine that writes state and pending messages to SQLite in one transaction; a separate worker delivers each channel.", privacyNotes: "The captures come from a demo setup with simulated hardware. No real hosts are shown.", media: projectMedia.en["server-watch"] },
    { slug: "medical-brigade", frame: "device", eyebrow: "Rural health", title: "Medical brigade", category: "Health", status: "Functional", projectType: "Client project", year: "2026", summary: "Triage, visits, and pharmacy for rural health brigades. It runs on a laptop and the team connects over local Wi-Fi, with no internet.", outcome: "Each patient moves from triage to pharmacy without paper.", scope: "Database, web application, and deployment", role: "Full-stack development", problem: "Rural brigades see many patients in one day where there is no signal. On paper, vital signs, prescriptions, and medicine stock end up in different places.", decisions: ["Run everything on one laptop, with every asset stored locally.", "Give triage, doctors, and pharmacy their own screen and color.", "Register patients who have no ID, with a written reason."], evidence: ["Triage, doctor, pharmacy, volunteer, and coordinator roles.", "Medicine stock with a minimum level for each item.", "Installable on phones and tablets, in Spanish and English."], lessons: ["In the field, the network is the first thing to design for.", "Fewer fields at triage mean a shorter line."], services: ["Full-stack development", "Workflow design", "Deployment"], proof: ["Works on local Wi-Fi, without internet", "Triage, visits, ultrasound, and pharmacy"], stack: ["Node.js", "Express", "PostgreSQL", "PWA", "JavaScript", "Docker"], architectureSummary: "A single Express application with PostgreSQL serves the pages on the local network. When there is a connection, it can sync with a server.", privacyNotes: "All patients in the screenshots are fictional.", media: projectMedia.en["medical-brigade"] },
    { slug: "restaurant-menu", frame: "fan", eyebrow: "Landing page and menu", title: "Restaurant menu", category: "Landing pages", status: "Demo", projectType: "Template", year: "2026", summary: "A landing page with a digital menu, QR codes for the tables, and orders by WhatsApp. The same template changes color for each restaurant.", outcome: "The restaurant changes a price or marks a dish as sold out from the phone.", scope: "Landing page, menu, and panel", role: "Design and front-end development", problem: "Many restaurants only have social media: the menu is an old photo, and customers ask for prices by message.", decisions: ["Design for the phone first, because the menu opens from a QR code.", "Send orders by WhatsApp, which the restaurant already uses.", "Keep color separate from structure, so the template can change brand."], evidence: ["Landing page, menu, cart, table QR codes, and panel work in the demo.", "Four color versions from the same code."], lessons: ["A menu that is easy to update is worth more than a perfect photo.", "Each table opens the menu on a different phone, so it has to be light."], services: ["Landing page design", "Front-end development"], proof: ["Menu by QR code and orders by WhatsApp", "One template, several brands"], stack: ["Astro", "React", "TypeScript"], architectureSummary: "Astro generates the landing page and React runs the menu, the cart, and the panel. In the demo, changes are saved in the browser.", privacyNotes: "It started as a proposal for a local business. Its brand, photos, and mascot were removed.", media: projectMedia.en["restaurant-menu"] },
    { slug: "e-grua", frame: "phone", eyebrow: "Operations platform", title: "E‑Grúa", summary: "A web platform for tow trucks and forklifts: customers request, operators respond, and administration oversees.", outcome: "A service request people can follow from the first tap to completion.", category: "Products", stack: ["Next.js", "React", "TypeScript", "NestJS", "Prisma", "Zod", "Tailwind CSS", "PWA", "pnpm", "Docker"], scope: "Product, shared contracts, and platform", year: "2026", problem: "A field service platform has different people, permissions, locations, documents, pricing rules, and moments of urgency. Each surface must stay clear while the system stays consistent.", decisions: ["Separate customer, operator, and admin responsibilities without duplicating the domain model.", "Use shared schemas to keep API, validation, and interfaces aligned.", "Design for mobile-first work while keeping administration legible on larger screens."], evidence: ["Customer and operator PWA surfaces plus an administration dashboard.", "Shared TypeScript and Zod contracts across client and API boundaries.", "Operational concepts including verification, documents, pricing, ratings, and reporting."], lessons: ["Multi-sided products become understandable when each role sees only the next useful decision.", "Shared contracts are a product tool: they keep promises consistent across surfaces."], status: "In development", projectType: "Client project", role: "Product design, architecture, and full-stack development", services: ["Product design", "Software architecture", "Full-stack development"], proof: ["Customer, operator, and administration workflows", "Shared TypeScript and Zod contracts across client and API boundaries"], media: projectMedia.en["e-grua"], architectureSummary: "A multi-sided web platform with shared contracts connecting customer, operator, and administration experiences.", privacyNotes: "No client operations, documents, pricing, or personal data are published." },
    { slug: "mitocircos-studio", frame: "figure", eyebrow: "Scientific visualization", title: "ChondriView", summary: "Interactive circular charts for exploring mitochondrial datasets.", outcome: "Explore the data on screen before exporting the figure.", category: "Science", stack: ["React", "TypeScript", "Vite", "D3", "Tailwind CSS", "Vitest"], scope: "Product concept and visualization", year: "2026", problem: "Dense biological data asks users to hold too much structure in their heads. The interface needed to make relationships, patterns, and context visible together.", decisions: ["Treat visualization as a guided reading experience, not a chart catalog.", "Keep data transformations explicit so visual conclusions remain inspectable.", "Use interaction to reveal detail progressively rather than front-load every label."], evidence: ["React and D3 foundation for interactive scientific visuals.", "Reusable chart surface and icon language for a focused exploration tool.", "A visual direction that connects scientific rigor with approachable interaction."], lessons: ["Scientific tools earn trust when the visual story is inspectable.", "Good data UI leaves room for curiosity without hiding the underlying structure."], status: "Functional scientific project", projectType: "Scientific tool", role: "Tool design and development", services: ["Scientific tool design", "Data visualization", "Frontend development"], proof: ["Interactive React and D3 visualizations for mitochondrial datasets", "Explicit data transformations and progressive interaction"], media: projectMedia.en["mitocircos-studio"], architectureSummary: "A focused scientific interface combining explicit data transformations with interactive D3 visualization surfaces.", privacyNotes: "No unpublished research data or private datasets are included." },
    { slug: "rust-dashboard", frame: "terminal", eyebrow: "Systems dashboard", title: "Rust Dashboard", summary: "A Rust agent reads the host and its Docker containers; a Svelte interface shows their state.", outcome: "One screen to see which container failed and how loaded the host is.", category: "Operations", stack: ["Rust", "Axum", "Tokio", "Svelte", "TypeScript", "Vite", "SQLite", "Docker", "WebSockets"], scope: "Architecture, agent, and interface", year: "2026", problem: "System state is rich but rarely legible. Operators need a small, trustworthy surface that turns containers, resources, and events into action.", decisions: ["Keep collection and presentation separate so the agent remains useful beyond one UI.", "Use a typed contract at the boundary between Rust data and the Svelte surface.", "Design the dashboard around signal hierarchy, not a wall of metrics."], evidence: ["Rust agent architecture for system and Docker information.", "Svelte dashboard shell with typed data and operational states.", "Traefik-fronted deployment shape prepared for real environments."], lessons: ["Observability is a product design problem: signal without hierarchy is noise.", "A small contract can preserve freedom between a systems agent and its interfaces."], status: "In production", projectType: "Personal tool", role: "Architecture, Rust agent, and web dashboard", services: ["Systems architecture", "Rust development", "Dashboard development"], proof: ["Rust agent for system and Docker information", "Web dashboard with typed operational states"], media: projectMedia.en["rust-dashboard"], architectureSummary: "A Rust collection agent is separated from a typed web dashboard so system data can serve more than one interface.", privacyNotes: "Infrastructure details, hostnames, addresses, credentials, and live system data are not published." },
    { slug: "fungaplasmid", frame: "plate", stack: ["Python", "Conda", "Docker"], year: "2026", eyebrow: "Bioinformatics", title: "FungaPlasmid", category: "Science", status: "Beta", projectType: "Scientific tool", summary: "A pipeline that finds plasmids and other mobile elements in fungal genomes, where bacterial tools often fail.", outcome: "Every call comes with the evidence behind it.", scope: "Method, pipeline, and validation", role: "Method design and development", problem: "Common plasmid detectors rely on bacterial databases. Fungal plasmids have other signals, and assemblers often split or drop them.", decisions: ["Combine several signals: inverted repeats, marker genes, and copy number.", "Keep all the evidence in the output so each researcher can apply their own criteria.", "Say clearly what is validated and what is still experimental."], evidence: ["Each class of element tested on one real public sample, with negative controls.", "Gene maps ready for publication, and an interactive report.", "An automated test that repeats a known case on simulated reads."], lessons: ["A method borrowed from bacteria can fail silently in fungi.", "One sample per class calibrates a tool; it does not prove how well it performs."], services: ["Bioinformatics", "Python development", "Scientific visualization"], proof: ["Tested on public data, with negative controls", "Gene maps ready for publication"], architectureSummary: "A Snakemake workflow cleans and assembles the reads, looks for structure and marker genes, and classifies each fragment with its evidence.", privacyNotes: "Only public sequencing data is shown.", media: projectMedia.en["fungaplasmid"] }
  ],
  es: [
    { slug: "kimiento", frame: "fan", liveUrl: "https://briquette.cc/lms/", eyebrow: "Plataforma educativa", title: "Kimiento", category: "Productos", status: "En producción", projectType: "Producto propio", year: "2026", summary: "Una plataforma para cursos, notas, asistencia y familias. Cada institución la usa con su nombre, sus colores y su dirección.", outcome: "El docente abre una lista y sabe qué corregir hoy.", scope: "Producto, marca, plataforma y landing", role: "Fundador y desarrollador principal", problem: "Las escuelas funcionan con hojas de cálculo, grupos de chat y carpetas. El docente pierde de vista lo que falta corregir y las familias se enteran tarde.", decisions: ["Empezar cada rol con lo que vence hoy, no con un panel de gráficos.", "Calcular la nota final en un solo lugar, para que boletín, certificado y registro siempre coincidan.", "Permitir que cada institución defina marca, vocabulario y escala de notas sin versiones separadas del código."], evidence: ["Colegios, academias, institutos y empresas usan el mismo código con otras palabras y colores.", "Funciona en el celular desde el navegador, en español, inglés y portugués.", "Portal de familias, notas ponderadas, asistencia, boletines y certificados que cualquiera puede verificar."], lessons: ["En educación, la pantalla más útil es la que dice qué sigue.", "Una plataforma para muchas instituciones necesita límites claros entre ellas desde el primer día."], services: ["Producto y marca", "Diseño de producto", "Desarrollo full-stack"], proof: ["Cada institución con su marca y su dirección", "Portal de familias y certificados verificables"], architectureSummary: "React en el frente, Express y PostgreSQL detrás. Redis lleva las actualizaciones en vivo y las tareas en segundo plano, y los datos de cada institución quedan separados.", privacyNotes: "Las instituciones y personas de las capturas son ejemplos.", stack: ["React", "TypeScript", "Vite", "Express", "Drizzle", "PostgreSQL", "Redis", "BullMQ", "Socket.io", "Tailwind CSS", "Playwright", "Docker"], media: projectMedia.es.kimiento },
    { slug: "microbiota-reports", frame: "device", stack: ["R", "Shiny", "Typst", "Bash", "Conda"], year: "2026", eyebrow: "Salud y bioinformática", title: "Reportes de microbiota", category: "Ciencia", status: "Funcional", projectType: "Proyecto para cliente", summary: "De la secuenciación de la microbiota intestinal a un reporte que el paciente entiende y otro que el médico puede usar.", outcome: "Una muestra, dos reportes: cada lector recibe lo que le sirve.", scope: "Pipeline, reportes, interfaz de laboratorio y portal", role: "Bioinformática, diseño de reportes y desarrollo", problem: "El resultado de una secuenciación 16S es una tabla de bacterias. El paciente necesita lenguaje claro, el médico necesita detalle y el laboratorio necesita producir ambos sin editar archivos a mano.", decisions: ["Hacer dos reportes en vez de uno: el del paciente usa solo palabras y un control rechaza cualquier cifra.", "Guardar cada umbral clínico en un archivo de reglas que el laboratorio puede editar, con registro de cambios.", "No sobrescribir nunca reglas o textos aprobados; los cambios van a un perfil aparte."], evidence: ["Pipeline en R desde las lecturas crudas hasta indicadores de diversidad, inflamación, fibra y patógenos.", "Reportes PDF para paciente y médico, más una versión interactiva.", "Interfaz de laboratorio y portal con acceso, donde cada médico ve solo a sus pacientes asignados."], lessons: ["Los mismos datos necesitan palabras distintas para cada lector.", "Las reglas clínicas deben estar donde el laboratorio pueda leerlas, no escondidas en el código."], services: ["Bioinformática", "Diseño de reportes", "Desarrollo web"], proof: ["Pipeline desde lecturas crudas hasta el PDF final", "Portal con acceso separado para pacientes y médicos"], architectureSummary: "Un pipeline en R (DADA2 y phyloseq) alimenta plantillas de reporte en Typst; dos aplicaciones Shiny cubren la interfaz de laboratorio y el portal.", privacyNotes: "No se nombra al cliente. Todas las imágenes usan una muestra sintética; no se publican datos de pacientes.", media: projectMedia.es["microbiota-reports"] },
    { slug: "catering-erp", frame: "windows", stack: ["TypeScript", "Angular", "NestJS", "Nx", "Prisma", "PostgreSQL", "Zod", "Docker", "pnpm"], year: "2026", eyebrow: "Gestión empresarial", title: "ERP para catering", category: "Operaciones", status: "En producción", projectType: "Proyecto para cliente", summary: "Un sistema de gestión para una empresa de catering: cotizaciones, pedidos, cocina, entregas y pagos en un solo lugar.", outcome: "Un pedido pasa de cotización a cocina y a entrega sin volver a escribirse.", scope: "Arquitectura, API, aplicación web y operación", role: "Arquitectura y desarrollo full-stack", problem: "Un pedido de catering pasa por ventas, cocina, entregas y finanzas. Cuando cada área lleva su propia lista, las fechas, los abonos y las cantidades dejan de coincidir.", decisions: ["Seguir entrega, pago y facturación por separado, porque no avanzan al mismo ritmo.", "Congelar los precios en el pedido para que un cambio de catálogo no altere ventas pasadas.", "Definir de qué datos es dueño cada módulo antes de construirlo, y conectarlos solo con contratos explícitos."], evidence: ["Cotizador, pedidos, tablero de cocina, agenda, proveedores y conciliación bancaria.", "Más de 300 archivos de pruebas entre la API y la aplicación web.", "Entornos separados de pruebas y producción, con respaldos cifrados y simulacros de restauración."], lessons: ["En un ERP lo difícil es acordar quién es dueño de cada dato.", "Un respaldo solo cuenta cuando ya lo restauraste."], services: ["Arquitectura de software", "Desarrollo full-stack", "Infraestructura"], proof: ["Cotizaciones, pedidos, cocina y finanzas conectados", "Más de 300 archivos de pruebas"], architectureSummary: "Un monorepo modular con aplicación web en Angular, API en NestJS y PostgreSQL. Los módulos se comunican por puertos de aplicación y nunca leen las tablas de otro.", privacyNotes: "No se nombra al cliente y su marca está tapada. Las capturas usan datos de demostración.", media: projectMedia.es["catering-erp"] },
    { slug: "campaign-platform", frame: "device", eyebrow: "Landings y herramientas web", title: "Plataforma de campaña", category: "Landings", status: "En producción", projectType: "Proyecto para cliente", year: "2026", summary: "Una landing de campaña que edita su propio equipo, y las herramientas que crecieron a su alrededor: reportes de vecinos, bingo en vivo, rastreo de camiones y conteo de votos.", outcome: "El equipo publica cambios sin llamar a un desarrollador.", scope: "Landing, editor, formularios, paneles y hosting", role: "Diseño y desarrollo full-stack", problem: "Una campaña local necesitaba explicar sus propuestas, escuchar a los vecinos y cambiar contenido a diario, con la mayoría de visitas desde el celular.", decisions: ["Generar páginas estáticas, para que el sitio cargue rápido y aguante picos de visitas.", "Dar al equipo un editor con vista previa para textos, fotos y colores.", "Construir cada herramienta como un servicio pequeño y separado, para que una falla no tumbe el sitio."], evidence: ["El sitio está en línea, con suscriptores, avisos al equipo, respaldos y analítica respetuosa de la privacidad.", "Los vecinos envían reportes con foto en cuatro pasos.", "El bingo y el rastreo de camiones se entregaron como demos funcionales."], lessons: ["Una landing dura cuando quienes la usan pueden cambiarla.", "En un día intenso, una herramienta simple que funciona sin señal vale más que una completa."], services: ["Diseño de landing", "Desarrollo full-stack", "Hosting y analítica"], proof: ["Landing editada por el equipo del cliente", "Reportes, bingo, rastreo de camiones y conteo de votos"], stack: ["Astro", "TypeScript", "Node.js", "Go", "React", "SQLite", "PWA", "Docker", "Traefik", "Umami"], architectureSummary: "Astro genera el sitio y lo reconstruye cuando el equipo guarda. Servicios pequeños en Node.js y Go con SQLite atienden los formularios y el bingo. El conteo de votos funciona sin conexión en el celular.", privacyNotes: "No se nombra al cliente. Se reemplazaron nombres, logos, rostros y colores, y todas las cifras son ficticias.", media: projectMedia.es["campaign-platform"] },
    { slug: "server-watch", frame: "terminal", stack: ["Rust", "SQLite", "Bash"], year: "2026", eyebrow: "Infraestructura", title: "Briquette Server Watch", category: "Operaciones", status: "Funcional", projectType: "Producto propio", summary: "Un monitor pequeño para Linux que avisa por Telegram cuando algo cambia, no cada 15 segundos mientras sigue roto.", outcome: "Saber si se cayó el servidor o solo la red.", scope: "Producto, servicio en Rust y documentación", role: "Diseño de producto y desarrollo en Rust", problem: "Muchos monitores repiten la misma alerta hasta que la gente la silencia, y callan cuando se cae internet, que es cuando más importan.", decisions: ["Avisar solo cuando cambia el estado, con un margen para que una métrica al límite no oscile.", "Guardar las alertas antes de enviarlas, para que sobrevivan reinicios y cortes de internet.", "Entregar un solo binario con la base de datos adentro, sin nada más que instalar."], evidence: ["Alertas entregadas una sola vez tras simular un corte y un reinicio.", "Distingue un reinicio normal de un corte de energía o una caída.", "Lee el estado del hardware Dell, con un servidor simulado para probarlo sin el equipo."], lessons: ["Una alerta que nadie lee es peor que ninguna.", "Que falten datos no significa que todo esté bien."], services: ["Desarrollo en Rust", "Arquitectura de sistemas", "Documentación técnica"], proof: ["Alertas que sobreviven reinicios y cortes", "Un solo binario, sin base de datos externa"], architectureSummary: "Los recolectores alimentan un motor de reglas que guarda estado y mensajes pendientes en SQLite en una sola transacción; un proceso aparte entrega cada canal.", privacyNotes: "Las capturas salen de un entorno de demostración con hardware simulado. No se muestran servidores reales.", media: projectMedia.es["server-watch"] },
    { slug: "medical-brigade", frame: "device", eyebrow: "Salud rural", title: "Brigada médica", category: "Salud", status: "Funcional", projectType: "Proyecto para cliente", year: "2026", summary: "Triaje, consultas y farmacia para brigadas de salud rural. Corre en una laptop y el equipo se conecta por Wi-Fi local, sin internet.", outcome: "Cada paciente pasa de triaje a farmacia sin papel.", scope: "Base de datos, aplicación web y despliegue", role: "Desarrollo full-stack", problem: "Las brigadas rurales atienden a muchos pacientes en un día y sin señal. En papel, los signos vitales, las recetas y el inventario terminan en lugares distintos.", decisions: ["Correr todo en una laptop, con todos los recursos guardados localmente.", "Dar a triaje, médicos y farmacia su propia pantalla y color.", "Registrar a pacientes sin documento, con un motivo escrito."], evidence: ["Roles de triaje, médico, farmacia, voluntario y coordinación.", "Inventario de medicamentos con un nivel mínimo por producto.", "Instalable en celulares y tablets, en español e inglés."], lessons: ["En territorio, la red es lo primero que hay que diseñar.", "Menos campos en triaje significan una fila más corta."], services: ["Desarrollo full-stack", "Diseño de flujo de trabajo", "Despliegue"], proof: ["Funciona con Wi-Fi local, sin internet", "Triaje, consulta, ecografía y farmacia"], stack: ["Node.js", "Express", "PostgreSQL", "PWA", "JavaScript", "Docker"], architectureSummary: "Una sola aplicación Express con PostgreSQL sirve las páginas en la red local. Cuando hay conexión, puede sincronizarse con un servidor.", privacyNotes: "Todos los pacientes de las capturas son ficticios.", media: projectMedia.es["medical-brigade"] },
    { slug: "restaurant-menu", frame: "fan", eyebrow: "Landing y menú", title: "Menú para restaurantes", category: "Landings", status: "Demo", projectType: "Plantilla", year: "2026", summary: "Una landing con menú digital, códigos QR para las mesas y pedidos por WhatsApp. La misma plantilla cambia de color para cada local.", outcome: "El local cambia un precio o marca un plato agotado desde el celular.", scope: "Landing, menú y panel", role: "Diseño y desarrollo front-end", problem: "Muchos locales solo tienen redes sociales: el menú es una foto vieja y los clientes preguntan precios por mensaje.", decisions: ["Diseñar primero para el celular, porque el menú se abre desde un QR.", "Enviar los pedidos por WhatsApp, que el local ya usa.", "Separar el color de la estructura, para que la plantilla cambie de marca."], evidence: ["Landing, menú, carrito, QR de mesa y panel funcionan en la demo.", "Cuatro versiones de color con el mismo código."], lessons: ["Un menú fácil de actualizar vale más que una foto perfecta.", "Cada mesa abre el menú en un celular distinto, así que debe ser liviano."], services: ["Diseño de landing", "Desarrollo front-end"], proof: ["Menú por QR y pedidos por WhatsApp", "Una plantilla, varias marcas"], stack: ["Astro", "React", "TypeScript"], architectureSummary: "Astro genera la landing y React mueve el menú, el carrito y el panel. En la demo, los cambios se guardan en el navegador.", privacyNotes: "Nació como propuesta para un negocio local. Se retiraron su marca, sus fotos y su mascota.", media: projectMedia.es["restaurant-menu"] },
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
export type StackEntry = { name: string; icon: string | null; badge?: string; declared?: boolean };
export type StackGroup = { label: { en: string; es: string }; items: StackEntry[] };
export type StackProof = { title: { en: string; es: string }; detail: { en: string; es: string }; slug?: string };

export const stackGroups: StackGroup[] = [
  { label: { en: "Languages", es: "Lenguajes" }, items: [
    { name: "TypeScript", icon: "siTypescript" },
    { name: "Rust", icon: "siRust" },
    { name: "Python", icon: "siPython" },
    { name: "Go", icon: "siGo" },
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
    { name: "Astro", icon: "siAstro" },
    { name: "Vite", icon: "siVite" },
    { name: "D3", icon: "siD3" },
    { name: "Tailwind CSS", icon: "siTailwindcss" },
    { name: "TanStack Query", icon: "siReactquery" },
    { name: "Motion", icon: "siFramer" },
    { name: "PWA", icon: "siPwa" },
  ] },
  { label: { en: "Backend", es: "Backend" }, items: [
    { name: "Node.js", icon: "siNodedotjs" },
    { name: "NestJS", icon: "siNestjs" },
    { name: "Express", icon: "siExpress" },
    { name: "Axum", icon: null, badge: "AX" },
    { name: "Tokio", icon: "siTokio" },
    { name: "Socket.io", icon: "siSocketdotio" },
    { name: "WebSockets", icon: "websocket" },
    { name: "BullMQ", icon: null, badge: "BMQ" },
    { name: "Zod", icon: "siZod" },
    { name: "Shiny", icon: "shiny" },
    { name: "Typst", icon: "siTypst" },
  ] },
  { label: { en: "Data", es: "Datos" }, items: [
    { name: "PostgreSQL", icon: "siPostgresql" },
    { name: "SQLite", icon: "siSqlite" },
    { name: "Prisma", icon: "siPrisma" },
    { name: "Drizzle", icon: "siDrizzle" },
    { name: "Redis", icon: "siRedis" },
    { name: "MSSQL", icon: "mssql", declared: true },
    { name: "MySQL", icon: "siMysql", declared: true },
  ] },
  { label: { en: "Delivery / collaboration", es: "Entrega / colaboración" }, items: [
    { name: "Git", icon: "siGit" },
    { name: "GitHub", icon: "siGithub" },
    { name: "GitLab", icon: "siGitlab", declared: true },
    { name: "GitHub Actions", icon: "siGithubactions" },
    { name: "Docker", icon: "siDocker" },
    { name: "Conda", icon: "conda" },
    { name: "Mamba", icon: "mamba" },
    { name: "Nx", icon: "siNx" },
    { name: "npm", icon: "siNpm" },
    { name: "pnpm", icon: "siPnpm" },
    { name: "Playwright", icon: "playwright" },
    { name: "Vitest", icon: "siVitest" },
    { name: "Vercel", icon: "siVercel" },
  ] },
  { label: { en: "Servers", es: "Servidores" }, items: [
    { name: "Linux", icon: "siLinux" },
    { name: "Traefik", icon: "siTraefikproxy" },
    { name: "Nginx", icon: "siNginx" },
    { name: "Prometheus", icon: "siPrometheus" },
    { name: "Sentry", icon: "siSentry" },
    { name: "Restic", icon: null, badge: "RS" },
    { name: "Gitea", icon: "siGitea", declared: true },
    { name: "Umami", icon: "siUmami" },
  ] },
  { label: { en: "Cloud", es: "Cloud" }, items: [
    { name: "AWS", icon: "aws", declared: true },
    { name: "GCP", icon: "siGooglecloud" },
    { name: "Azure", icon: "azure", declared: true },
    { name: "OCI", icon: "oracle" },
    { name: "Firebase", icon: "siFirebase", declared: true },
  ] },
  { label: { en: "AI", es: "IA" }, items: [
    { name: "Claude Code", icon: "siClaude" },
    { name: "OpenCode", icon: "siOpencode", declared: true },
    { name: "Ollama", icon: "siOllama", declared: true },
  ] },
];

export const stackProof: StackProof[] = [
  {
    title: { en: "E‑Grúa", es: "E‑Grúa" },
    detail: { en: "HTML · CSS · JavaScript · TypeScript · Next.js · React · NestJS · Prisma · Zod · Tailwind CSS · pnpm · Docker", es: "HTML · CSS · JavaScript · TypeScript · Next.js · React · NestJS · Prisma · Zod · Tailwind CSS · pnpm · Docker" },
    slug: "e-grua",
  },
  {
    title: { en: "Kimiento", es: "Kimiento" },
    detail: { en: "HTML · CSS · JavaScript · TypeScript · React · Vite · Express · Drizzle · PostgreSQL · Redis · Socket.io · Tailwind CSS · Playwright · Docker", es: "HTML · CSS · JavaScript · TypeScript · React · Vite · Express · Drizzle · PostgreSQL · Redis · Socket.io · Tailwind CSS · Playwright · Docker" },
    slug: "kimiento",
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
