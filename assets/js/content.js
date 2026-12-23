// Contenido del sitio. Los textos fijos en español viven en index.html
// (atributos data-i18n) y se leen del DOM al iniciar; acá va el inglés.
// Las listas que se dibujan desde JS tienen los dos idiomas.

// Cuando la demo esté publicada en itch.io, pegar acá su URL.
export const ITCH_URL = '';

export const EN = {
  'skip': 'Skip to content',
  'nav.work': 'Production',
  'nav.projects': 'Projects',
  'nav.docs': 'Diagrams',
  'nav.classes': 'Classes',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.cv': 'CV',

  'hero.status': 'Open to remote roles · Java backend · AI engineer',
  'hero.kicker': 'Backend developer · Applied AI · English translator',
  'hero.statement': 'I build systems that <em>leave evidence</em>.',
  'hero.lede': 'Agents that cite what they read, invoices that are never issued twice, integrations that respect each provider’s limits. Every number on this site comes from a measurement, and every card says whether it is in production.',
  'hero.cta1': 'See what is in production',
  'hero.cta2': 'Download CV',
  'hero.where': 'Tucumán, Argentina · UTC−3',
  'trace.title': 'live trace',
  'trace.sub': 'Real review by the Dos Llaves guardian · Cardano preprod',
  'trace.ok': 'chain intact',
  'trace.replay': 'replay',

  'proof.agent': 'cost per query with the diagnosis agent',
  'proof.arca': 'to invoice 3,795 receipts against ARCA',
  'proof.crm': 'WhatsApp messages per query',
  'proof.bcra': 'between BCRA queries, zero 429s',

  'work.index': '§01 · Work',
  'work.title': 'In <em>production</em>',
  'work.lead': 'Backend developer at Arch-t, a software factory whose platform originates loans and manages cases for several tenants at once: financial institutions, a university and mutual-aid associations. These four systems are running in production today.',
  'work.site': 'Company site',
  'work.before': 'Before',
  'work.after': 'Now',
  'work.details': 'How it was built',
  'work.moreTitle': 'Also <em>at work</em>',
  'work.moreLead': 'Each item states its real status: what is live, what is tested and what is still in progress.',
  'work.open': 'View',
  'work.close': 'Close',

  'rl.burst': 'Burst',
  'rl.spaced': 'Spaced 250 ms',
  'rl.ok': 'ok',
  'rl.blocked': '429',
  'rl.note': 'Illustrative simulation: the BCRA cuts bursts with 429. The service queues and spaces each query 250 ms apart, the same idea as the bcra-connector library for Python.',
  'diagram.open': 'Open diagram',
  'stages.label': 'Stage',

  'projects.index': '§02 · Projects',
  'projects.title': 'Built <em>on my own</em>',
  'projects.lead': 'From a smart contract on Cardano to a narrative game. Everything I show here can be opened, played or verified.',
  'projects.live': 'Open the live demo',
  'projects.repo': 'Code on GitHub',
  'projects.flow': 'Security flow',
  'projects.shots': 'Screens',
  'projects.zoom': 'Enlarge',
  'projects.more': 'More projects',
  'mcp.kicker': 'Open source · MCP server · npm',
  'mcp.lede': 'Gives Claude, or any MCP client, live access to Argentine public data: exchange rates, the Central Bank, its debtor registry, bounced and reported cheques, inflation, deposit rates, addresses and thousands of official statistics series. It also has calculators that use that data. No source needs a sign-up or a token.',
  'mcp.p1': 'Structured output on every tool, validated with Zod, and in-memory caching (2 min to 24 h depending on the source) so public APIs are not hammered.',
  'mcp.p2': 'Two transports: stdio and stateless Streamable HTTP, with Host validation against DNS rebinding, CORS, optional token and a per-IP rate limit.',
  'mcp.p3': 'Released with CI: tests, a smoke run against the real APIs on both transports, a Docker image build and automatic publishing to npm and the official MCP Registry.',
  'mcp.npm': 'View on npm',
  'mcp.explore': 'Tools by family',
  'mcp.try': 'Ask in plain language',
  'mcp.install': 'Install in Claude Code',
  'mcp.copy': 'Copy',
  'mcp.statTools': 'tools',
  'mcp.statPrompts': 'prompts',
  'mcp.statRes': 'resources',
  'mcp.statTests': 'tests',
  'classes.index': '§04 · Hobby',
  'classes.title': 'I teach <em>with my hands</em>',
  'classes.lead': 'In my free time I give interactive classes about artificial intelligence. Each one is a 3D scene you walk through chapter by chapter: you rotate it, touch the controls and see what changes. Some come with narration, sounds and a script for whoever presents.',
  'footer.voice': 'Narrator voice: Piper (Daniela, OpenSLR 61 data, CC BY-SA 4.0; LJSpeech, public domain).',
  'classes.note': 'In Spanish and English · they open in a new tab and work best on a computer',
  'classes.open': 'Open the class',
  'classes.steps': 'chapters',
  'auto.title': 'Automations <em>&amp; integrations</em>',
  'auto.text': 'Small systems that remove friction from day-to-day work: they connect messaging, payment and banking APIs so confirming a payment takes seconds.',

  'dl.kicker': 'Blockchain · Cardano · AI agent',
  'dl.lede': 'A two-key vault for businesses: money only leaves with the owner’s signature and that of a guardian that reviews every withdrawal. The guardian decides with rules the owner signed and a second opinion from Claude that can only make the decision stricter. If the guardian disappears, the owner escapes alone after a deadline.',
  'dl.p1': 'Plutus V3 contract in Aiken with 17 tests, including property tests. The guardian key and an emergency pause live in a contracts-library Settings instance.',
  'dl.p2': 'Fail-closed guardian: the transaction is decoded and the vault read from the chain, never trusted from the browser. Every step goes into a hash-chained trail in Postgres.',
  'dl.p3': 'Claude agent with three read-only tools scoped to the review. The trail stores the context it received, every turn and every tool call.',
  'dl.p4': 'Telegram on purpose asymmetric: /freeze from the chat stops everything; unfreezing requires signing with the wallet.',
  'dl.realTitle': 'A real review by the agent',
  'dl.realSub': 'Exported from the production guardian’s audit trail.',
  'dl.reason': 'Owner’s reason',
  'dl.verdict': 'Verdict',
  'dl.approved': 'Approved, co-signed and submitted',
  'dl.signals': 'Signals it raised',
  'dl.turn': 'turn',
  'dl.parallel': 'tools in parallel',
  'dl.cost': '≈ US$0.01 per review',
  'dl.hackathon': 'Built for the Cardano DevX Hackathon (Dec 2026) and then deployed as a working demo on Railway.',

  'game.kicker': 'Own game · narrative adventure · PC',
  'game.lede': 'A narrative adventure set in the world of my novel “Marca de Ceniza” (Ash Mark). December in Warsaw: Teodor Lis, a watchmaker, reads the past of objects, and every reading costs him a memory you choose.',
  'game.p1': 'Two-chapter demo in Spanish and English, with choices that change who trusts you.',
  'game.p2': 'Branching story in ink, visible skill rolls, duels and an inspection table.',
  'game.p3': 'I wrote the story and directed the art. I programmed it in Godot and C# with Claude Code, plus an automated playthrough that runs the whole demo and captures every scene.',
  'game.play': 'Play the demo on itch.io',
  'game.soon': 'Windows demo · coming soon to itch.io',

  'docs.index': '§03 · Documentation',
  'docs.title': 'How I <em>think</em> about systems',
  'docs.lead': 'Swimlane diagrams I use to design and explain: who does what, which data is produced and where the boundaries are. Open them, zoom in and download the draw.io source.',
  'docs.open': 'Explore',
  'docs.download': 'Download .drawio',

  'about.index': '§05 · About',
  'about.title': 'Committed to <em>what ships</em>',
  'about.p1': 'I am a Software Development Technician and English Translator from Tucumán, Argentina. I work as a backend developer on a lending and case-management platform for several financial institutions.',
  'about.p2': 'Outside work I build systems for real businesses: a burger bar, a nutritionist, a dealership, a grocery store. That is where I learned what matters most: software is only finished when the person using it every day stops thinking about it.',
  'about.p3': 'Translation gave me something I use every day: turning the technical into words the business understands, and the other way round.',

  'certs.index': '§06 · Learning',
  'certs.title': 'Verified <em>learning</em>',
  'certs.academy': 'Claude Academy · Anthropic',
  'certs.academyText': 'Eight courses on Claude, Claude Code, the API, MCP and working with agents. Each badge links to its public verification page.',
  'certs.verify': 'Verify',
  'certs.degrees': 'Degrees',
  'certs.qr': 'View validation QR',
  'stack.title': 'Tools I use',

  'contact.index': '§07 · Contact',
  'contact.title': 'Shall we <em>talk?</em>',
  'contact.text': 'I am looking for a remote role as a Java backend developer or AI engineer, building real solutions where backend, data and AI work together.',
  'contact.copy': 'Copy email',
  'contact.copied': 'Copied',
  'mcp.copied': 'Command copied',
  'contact.cvEs': 'CV in Spanish',
  'contact.cvEn': 'Resume in English',

  'footer.made': 'Handmade with HTML, CSS and JavaScript, no frameworks. Hosted on GitHub Pages.',
  'viewer.close': 'Close',
  'viewer.fit': 'Fit',
  'viewer.hint': 'Scroll, pinch or double-tap to zoom · drag to move',
};

// Textos en español que solo se usan desde JS (no están en el HTML).
export const ES_JS = {
  'work.before': 'Antes',
  'work.after': 'Ahora',
  'work.details': 'Cómo se hizo',
  'rl.burst': 'En ráfaga',
  'rl.spaced': 'Espaciado 250 ms',
  'rl.ok': 'ok',
  'rl.blocked': '429',
  'rl.note': 'Simulación ilustrativa: el BCRA corta las ráfagas con 429. El servicio encola y espacia cada consulta 250 ms, la misma idea que la librería bcra-connector de Python.',
  'diagram.open': 'Abrir diagrama',
  'projects.zoom': 'Ampliar',
  'dl.reason': 'Motivo del dueño',
  'dl.approved': 'Aprobado, co-firmado y enviado',
  'dl.signals': 'Señales que marcó',
  'dl.turn': 'vuelta',
  'dl.parallel': 'tools en paralelo',
  'dl.cost': '≈ US$0,01 por revisión',
  'game.play': 'Jugar la demo en itch.io',
  'game.soon': 'Demo para Windows · pronto en itch.io',
  'docs.open': 'Explorar',
  'docs.download': 'Descargar .drawio',
  'certs.verify': 'Verificar',
  'certs.qr': 'Ver QR de validación',
  'contact.copied': 'Copiado',
  'mcp.copied': 'Comando copiado',
  'classes.steps': 'capítulos',
  'classes.open': 'Abrir la clase',
};

// ── Estados: prod / test / wip / pilot ──
const ST = {
  prod: { kind: 'prod', es: 'En producción', en: 'In production' },
};

// ── Trabajo en producción (expedientes grandes) ──
export const WORK_CASES = [
  {
    id: 'agent',
    status: ST.prod,
    area: { es: 'IA aplicada · Soporte', en: 'Applied AI · Support' },
    period: { es: 'jul — dic 2026', en: 'Jul — Dec 2026' },
    title: { es: 'Un agente que explica por qué falló un trámite', en: 'An agent that explains why a case failed' },
    summary: {
      es: 'Cuando un trámite fallaba, Soporte y Comercial solo veían mensajes técnicos del motor de workflow y derivaban casi todo a Desarrollo. Hoy un agente recorre toda la cadena de contexto del trámite (historial, servicios de terceros, configuración del proceso, firma y código) y responde en lenguaje de negocio qué pasó, por qué, quién tiene que actuar y qué hacer, citando la evidencia.',
      en: 'When a case failed, Support and Sales only saw technical workflow-engine messages and escalated almost everything to Development. Today an agent walks the case’s whole context chain (history, third-party services, process configuration, signature and code) and answers in business language what happened, why, who must act and what to do, citing the evidence.',
    },
    rows: [
      { label: { es: 'Costo por consulta', en: 'Cost per query' }, before: 'USD 0,94', after: 'USD 0,06', delta: '−94%' },
      { label: { es: 'Tiempo de respuesta', en: 'Response time' }, before: '49 s', after: '29 s', delta: '−42%' },
      { label: { es: 'Falsos positivos del motor de reglas', en: 'Rule-engine false positives' }, before: '231', after: '44', delta: '−81%' },
    ],
    note: { es: 'Métricas de la evaluación con respuesta conocida (errores reales y fallas inyectadas a propósito), antes del pase a producción.', en: 'Metrics from the known-answer evaluation (real errors plus deliberately injected faults), before the production release.' },
    piece: 'stages',
    tags: ['Java 17', 'Function calling', '16 tools', 'PII masking', 'Prompt caching', 'Evals'],
  },
  {
    id: 'arca',
    status: ST.prod,
    area: { es: 'Facturación electrónica', en: 'E-invoicing' },
    period: { es: 'oct — dic 2026', en: 'Oct — Dec 2026' },
    title: { es: 'Facturar en ARCA por lotes, rápido y sin duplicar', en: 'Batch e-invoicing against ARCA, fast and never twice' },
    summary: {
      es: 'Un servicio que factura en ARCA (ex AFIP) de a cientos de comprobantes en segundo plano y que nunca factura dos veces lo mismo. Cada cliente delega en nuestro CUIT: no genera certificados ni nos da su clave fiscal. Si ARCA no responde, el servicio verifica qué quedó autorizado antes de reenviar.',
      en: 'A service that issues invoices in ARCA (Argentina’s tax agency) hundreds at a time in the background and never invoices the same thing twice. Each client delegates to our tax ID: they create no certificates and never hand over their tax password. If ARCA does not answer, the service checks what was authorized before resending.',
    },
    rows: [
      { label: { es: '3.795 comprobantes reales', en: '3,795 real receipts' }, before: '≈ 29 min', after: '85 s', delta: '−95%' },
      { label: { es: 'Consultas a la base por lote de 250', en: 'DB queries per 250 batch' }, before: '≈ 3.800', after: '≈ 290', delta: '−92%' },
      { label: { es: '4 operadores, mismo punto de venta', en: '4 operators, same point of sale' }, before: { es: 'sin garantía', en: 'no guarantee' }, after: { es: '200 en 7 s', en: '200 in 7 s' }, delta: { es: 'sin huecos', en: 'no gaps' } },
    ],
    details: {
      es: ['API por lotes de 1 a 250 comprobantes: responde con un número de lote y procesa en segundo plano, con idempotencia de punta a punta.', 'Conciliación: ante falta de respuesta consulta a ARCA antes de reenviar; si no puede confirmar, bloquea.', 'Escritura en bloque y hasta 4 lotes en paralelo con candado por empresa, para no romper la numeración fiscal.', 'API keys con hash, credenciales fuera del repo, claves enmascaradas en logs: las pruebas de ataque de otro equipo no lograron ningún 500.'],
      en: ['Batch API of 1 to 250 receipts: it answers with a batch id and processes in the background, idempotent end to end.', 'Reconciliation: when ARCA does not answer it queries before resending; if it cannot confirm, it blocks.', 'Bulk writes and up to 4 parallel batches with a per-tenant lock, so fiscal numbering never breaks.', 'Hashed API keys, credentials out of the repo, masked secrets in logs: another team’s attack tests produced zero 500s.'],
    },
    piece: 'diagram', doc: 'delegacion',
    tags: ['Java 17', 'SOAP', 'WSAA / WSFE', 'MySQL', 'Idempotency'],
  },
  {
    id: 'bcra',
    status: ST.prod,
    area: { es: 'Integración regulatoria', en: 'Regulatory integration' },
    period: { es: 'oct — dic 2026', en: 'Oct — Dec 2026' },
    title: { es: 'Central de Deudores del BCRA sin un solo 429', en: 'The BCRA debtor registry without a single 429' },
    summary: {
      es: 'Integré la API pública de la Central de Deudores del BCRA al servicio que consulta información crediticia: deudas, historial de 24 meses y cheques rechazados, con un resumen de negocio. La complejidad fue el tráfico: el BCRA controla las ráfagas y responde 429. La solución fue una cola que espacia cada consulta 250 ms, con una lógica parecida a la librería bcra-connector de Python, y límites de espera en todos los proveedores.',
      en: 'I integrated the BCRA’s public debtor-registry API into the credit-information service: debts, 24-month history and bounced cheques, with a business summary. The hard part was traffic: the BCRA throttles bursts and answers 429. The fix was a queue that spaces each query 250 ms apart, similar to the logic of the bcra-connector library for Python, plus timeouts on every provider.',
    },
    rows: [
      { label: { es: 'Espacio entre consultas', en: 'Gap between queries' }, before: { es: 'ráfagas', en: 'bursts' }, after: '250 ms', delta: { es: '0 × 429', en: '0 × 429' } },
      { label: { es: 'Proveedor caído', en: 'Provider down' }, before: { es: 'pedido colgado', en: 'request hangs' }, after: { es: 'corta a los 10 s', en: 'cut at 10 s' }, delta: '10 s' },
      { label: { es: 'Prueba contra el BCRA real', en: 'Test against the live BCRA' }, before: '—', after: { es: '23 entidades · 24 meses', en: '23 entities · 24 months' }, delta: 'OK' },
    ],
    details: {
      es: ['Tres consultas nuevas en capas, con 10 s para conectar y 30 s para leer.', 'Respuestas estables: no tener deudas no es un error; un CUIT inválido se corta antes de llamar al BCRA.', 'Resumen de negocio: peor situación crediticia, monto total, cantidad de entidades y cheques.', 'El servicio pasó a Java 17 con pool de conexiones y un análisis de impacto de 11 riesgos con su mitigación.'],
      en: ['Three new layered queries, 10 s to connect and 30 s to read.', 'Stable answers: having no debts is not an error; an invalid tax ID is cut before calling the BCRA.', 'Business summary: worst credit status, total amount, number of entities and cheques.', 'The service moved to Java 17 with a connection pool and an impact analysis of 11 risks with mitigations.'],
    },
    piece: 'ratelimit',
    tags: ['Java 17', 'REST', 'Rate limiting', 'HikariCP', 'Postman'],
  },
  {
    id: 'crm',
    status: ST.prod,
    area: { es: 'Costos de mensajería', en: 'Messaging costs' },
    period: { es: 'nov 2026', en: 'Nov 2026' },
    title: { es: 'Del menú por WhatsApp a una web de autogestión', en: 'From a WhatsApp menu to a self-service page' },
    summary: {
      es: 'Meta empezó a cobrar los mensajes de servicio y la factura de WhatsApp subió. El trámite sigue empezando por WhatsApp, pero ahora solo se envía un link y la consulta se hace en una página web. Hice el backend: es el único que habla con la entidad.',
      en: 'Meta started charging for service messages and the WhatsApp bill went up. The process still starts on WhatsApp, but now only a link is sent and the query happens on a web page. I built the backend: it is the only component that talks to the client’s systems.',
    },
    rows: [
      { label: { es: 'Mensajes por consulta', en: 'Messages per query' }, before: '9,1', after: '2,7', delta: '−70%' },
      { label: { es: 'Usuarios que entraron al link', en: 'Users who opened the link' }, before: '—', after: '92%', delta: '' },
    ],
    note: { es: 'Primeras horas en producción (11/11/2026).', en: 'First hours in production (Nov 11, 2026).' },
    piece: 'bars',
    tags: ['Java 17', 'REST', 'WhatsApp API', 'MySQL'],
  },
];

// ── Etapas del agente ──
export const STAGES = [
  {
    when: { es: 'jul — ago', en: 'Jul — Aug' },
    title: { es: 'Asistente con catálogos', en: 'Catalog-based assistant' },
    text: {
      es: 'Regla dura desde el día uno: la IA nunca toca la base ni ejecuta SQL; solo recibe un JSON armado por la aplicación. Catálogo cerrado de preguntas (el front manda solo un id, como defensa contra prompt injection) y un cliente mock para probar sin gastar cuota.',
      en: 'One hard rule from day one: the AI never touches the database or runs SQL; it only receives JSON built by the application. A closed question catalog (the front sends only an id, as a prompt-injection defense) and a mock client to test without spending quota.',
    },
    chips: ['1 call', 'multi-provider', 'mock LLM'],
  },
  {
    when: { es: 'oct', en: 'Oct' },
    title: { es: 'Rediseño con datos reales', en: 'Redesign with real data' },
    text: {
      es: 'Medí el motor de reglas contra 361 trámites reales y lo reescribí: de 231 marcados a 44. El contexto sale del historial (~700 tokens), con datos personales enmascarados, memoria compartida por trámite y tamaño fijo: el costo no crece con el largo del chat.',
      en: 'I measured the rule engine against 361 real cases and rewrote it: from 231 flagged to 44. Context comes from the history (~700 tokens), with masked PII, shared per-case memory and a fixed size: cost does not grow with chat length.',
    },
    chips: ['rule engine v2', 'PII masking', 'shared memory'],
  },
  {
    when: { es: 'oct — dic', en: 'Oct — Dec' },
    title: { es: 'Agente con herramientas, en producción', en: 'Tool-using agent, in production' },
    text: {
      es: '16 herramientas de solo lectura en 5 familias, varias en paralelo por vuelta. Cada llamada pasa controles: herramienta habilitada por empresa, solo el trámite consultado, tablas en lista blanca, secretos ocultos, salida recortada y tope de vueltas. Caché incremental y una traza de tokens y costo por consulta.',
      en: '16 read-only tools in 5 families, several in parallel per turn. Every call is checked: tool enabled per tenant, only the queried case, allowlisted tables, hidden secrets, truncated output and a turn cap. Incremental caching and a per-query token and cost trace.',
    },
    chips: ['function calling', 'guardrails', 'evals', 'prompt caching'],
  },
];

// ── Más trabajo (lista con estado real) ──
export const WORK_MORE = [
  {
    status: { kind: 'prod', es: 'Corregido en < 24 h', en: 'Fixed in < 24 h' },
    title: { es: 'Causa raíz de un fallo en la firma electrónica', en: 'Root cause of an e-signature failure' },
    metric: '<24 h',
    text: { es: 'Firmas reportadas como exitosas con contratos sin firmar: una condición de carrera entre hilos. La reconstruí desde los logs y la historia de git, y la corregí en los tres puntos de entrada afectados.', en: 'Signatures reported as successful with unsigned contracts: a race condition between threads. I rebuilt it from logs and git history and fixed it at all three affected entry points.' },
    tags: ['Java', 'Concurrency', 'RCA'],
  },
  {
    status: { kind: 'test', es: 'En la release', en: 'In the release' },
    title: { es: 'Entrega de una tarjeta provincial: web + WhatsApp + firma', en: 'Provincial card delivery: web + WhatsApp + e-signature' },
    metric: '120',
    text: { es: '120 tareas en 7 procesos, con un motor de reglas configurable por datos: cambiar una regla es cambiar un valor, sin deploy. Pantallas genéricas de React configuradas desde la base.', en: '120 tasks across 7 processes, with a data-driven rule engine: changing a rule means changing a value, no deploy. Generic React screens configured from the database.' },
    tags: ['Java 17', 'React', 'WhatsApp'],
  },
  {
    status: { kind: 'wip', es: 'En desarrollo', en: 'In progress' },
    title: { es: 'Errores que el operador entiende', en: 'Errors operators can understand' },
    metric: '19 / 23',
    text: { es: '19 de 23 “rechazos” eran en realidad fallas. Un único punto del motor registra cada falla, sabe de dónde salió y muestra un mensaje claro, editable por cada empresa.', en: '19 of 23 “rejections” were actually failures. A single point in the engine records every failure, knows where it came from and shows a clear message each tenant can edit.' },
    tags: ['Java 17', 'React', 'TypeScript'],
  },
  {
    status: { kind: 'pilot', es: 'Piloto medido', en: 'Measured pilot' },
    title: { es: 'Subagente revisor de código para Claude Code', en: 'Code-review subagent for Claude Code' },
    metric: '−20%',
    text: { es: 'Revisor de solo lectura con un manual de reglas versionado que detecta riesgos multiempresa antes del PR: −20% de tiempo y −14% de tokens. Guardas a nivel de herramienta: no ejecuta contra bases reales ni lee credenciales.', en: 'Read-only reviewer with a versioned rulebook that flags multi-tenant risks before the PR: −20% time and −14% tokens. Tool-level guardrails: it cannot run against live databases or read credentials.' },
    tags: ['Claude Code', 'Subagents', 'Guardrails'],
  },
  {
    status: { kind: 'test', es: 'Probado · en la release', en: 'Tested · in the release' },
    title: { es: 'Exportar, importar y deshacer la configuración de una empresa', en: 'Export, import and undo a tenant’s configuration' },
    metric: '33',
    text: { es: 'Mueve procesos, roles, parámetros y templates entre servidores con reversión exacta: 33 tablas auditadas al revertir.', en: 'Moves processes, roles, parameters and templates between servers with exact rollback: 33 tables audited on rollback.' },
    tags: ['Java 17', 'MySQL', 'Multi-tenant'],
  },
  {
    status: { kind: 'wip', es: 'Migración en curso', en: 'Migration in progress' },
    title: { es: 'Servicios a Java 17 y backend en capas', en: 'Services to Java 17 and a layered backend' },
    metric: '~45',
    text: { es: 'Unos 45 endpoints migrados a controller/service/DAO sin tocar el front. Pools de conexiones: 400/400 consultas concurrentes sin errores ni fugas.', en: 'About 45 endpoints migrated to controller/service/DAO without touching the front. Connection pools: 400/400 concurrent queries with no errors or leaks.' },
    tags: ['Java 17', 'HikariCP', 'REST/SOAP'],
  },
  {
    status: { kind: 'wip', es: 'Probado en local', en: 'Tested locally' },
    title: { es: 'Rediseño visual y migración de MUI 5 a 7', en: 'Visual redesign and MUI 5 → 7 migration' },
    metric: '~100',
    text: { es: 'Unos 100 archivos migrados, 7 propuestas de diseño y color por ambiente para no confundir producción con desarrollo.', en: 'About 100 files migrated, 7 design proposals and per-environment color so production is never mistaken for dev.' },
    tags: ['React', 'TypeScript', 'MUI v7'],
  },
];

// ── Proyectos: tarjetas ──
export const CARDS = [
  {
    name: 'La Pinta',
    year: '2026',
    kind: { es: 'Cliente · bar y hamburguesería', en: 'Client · burger bar' },
    img: 'assets/img/projects/lapinta.jpg',
    live: 'https://la-pinta-delta.vercel.app',
    liveLabel: { es: 'Ver en línea', en: 'View live' },
    repo: 'https://github.com/Gonza28fq/LaPinta',
    desc: {
      es: 'El sistema operativo del bar: mozo → caja → cocina y barra en tiempo real con Socket.io, plano de mesas con drag & drop, seis roles y métricas por jornada operativa (19 a 5 h).',
      en: 'The bar’s operating system: waiter → cashier → kitchen and bar in real time with Socket.io, drag & drop floor plan, six roles and metrics per operating day (7 PM to 5 AM).',
    },
    stack: ['React 18', 'Node.js', 'PostgreSQL', 'Socket.io'],
    gallery: [
      { src: 'assets/img/projects/lapinta.jpg', thumb: 'assets/img/projects/gallery/lapinta-mesas-thumb.jpg', label: { es: 'Plano de mesas', en: 'Floor plan' } },
      { src: 'assets/img/projects/gallery/lapinta-dashboard.jpg', label: { es: 'Dashboard', en: 'Dashboard' } },
      { src: 'assets/img/projects/gallery/lapinta-caja.jpg', label: { es: 'Caja', en: 'Cashier' } },
      { src: 'assets/img/projects/gallery/lapinta-metricas.jpg', label: { es: 'Métricas', en: 'Metrics' } },
    ],
  },
  {
    name: 'NutriApp',
    year: '2026',
    kind: { es: 'Cliente · consultorio de nutrición', en: 'Client · nutrition practice' },
    img: 'assets/img/projects/nutriapp.jpg',
    live: 'https://nutriapp-bay.vercel.app',
    liveLabel: { es: 'Ver en línea', en: 'View live' },
    repo: 'https://github.com/Gonza28fq/nutriapp',
    desc: {
      es: 'Panel clínico: pacientes con historia clínica, turnos multi-sede, consultas con antropometría y evolución en gráficos, planes semanales con macros en PDF/Excel y auditoría de cambios.',
      en: 'Clinical dashboard: patients with medical history, multi-location appointments, anthropometric consultations with progress charts, weekly meal plans with macros in PDF/Excel and a change audit log.',
    },
    stack: ['React 18', 'TypeScript', 'Node.js', 'PostgreSQL', 'Recharts'],
    gallery: [
      { src: 'assets/img/projects/nutriapp.jpg', thumb: 'assets/img/projects/gallery/nutriapp-dashboard-thumb.jpg', label: { es: 'Inicio', en: 'Home' } },
      { src: 'assets/img/projects/gallery/nutriapp-progreso.jpg', label: { es: 'Progreso', en: 'Progress' } },
      { src: 'assets/img/projects/gallery/nutriapp-estadisticas.jpg', label: { es: 'Estadísticas', en: 'Statistics' } },
      { src: 'assets/img/projects/gallery/nutriapp-turnos.jpg', label: { es: 'Turnos', en: 'Appointments' } },
    ],
    note: { es: 'Capturas con datos inventados: los datos de pacientes no se publican.', en: 'Screens with made-up data: patient data is never published.' },
  },
];

// ── MCP: herramientas por familia (del README del repo) ──
export const MCP_GROUPS = [
  { name: 'BCRA', tools: [
    ['cotizacion_bcra', { es: 'Tipo de cambio oficial de cualquier moneda, por fecha', en: 'Official exchange rate for any currency, by date' }],
    ['buscar_variables_bcra', { es: 'Busca entre ~1600 variables: reservas, BADLAR, CER, UVA…', en: 'Searches ~1,600 variables: reserves, BADLAR, CER, UVA…' }],
    ['serie_variable_bcra', { es: 'Serie histórica de una variable', en: 'Historical series for a variable' }],
    ['consultar_deudor', { es: 'Situación en la Central de Deudores y cheques rechazados de un CUIT', en: 'Debtor-registry status and bounced cheques for a tax ID' }],
    ['consultar_cheque_denunciado', { es: 'Si un cheque fue denunciado como extraviado o robado', en: 'Whether a cheque was reported lost or stolen' }],
  ] },
  { name: { es: 'Mercado', en: 'Market' }, tools: [
    ['cotizaciones_dolar', { es: 'Oficial, blue, MEP, CCL, mayorista, cripto, tarjeta', en: 'Official, blue, MEP, CCL, wholesale, crypto, card' }],
    ['riesgo_pais', { es: 'Último valor, variaciones y extremos; historia desde 1999', en: 'Latest value, changes and extremes; history since 1999' }],
    ['plazos_fijos', { es: 'Ranking de tasas por banco con TEA y tasa real vs. inflación', en: 'Deposit-rate ranking by bank with APY and real rate vs. inflation' }],
  ] },
  { name: { es: 'Inflación', en: 'Inflation' }, tools: [
    ['inflacion', { es: 'IPC mensual y acumulada en un rango', en: 'Monthly and cumulative CPI over a range' }],
    ['ajustar_por_inflacion', { es: 'Lleva un monto de un mes a otro por IPC', en: 'Moves an amount from one month to another by CPI' }],
    ['feriados', { es: 'Feriados nacionales del año o los próximos', en: 'National holidays for the year, or the next ones' }],
  ] },
  { name: { es: 'Calculadoras', en: 'Calculators' }, tools: [
    ['calcular_aguinaldo', { es: 'Aguinaldo del semestre, proporcional, con neto estimado', en: 'Half-year bonus (SAC), prorated, with estimated net' }],
    ['cuotas_vs_contado', { es: 'Valor presente de las cuotas contra la inflación esperada', en: 'Present value of instalments against expected inflation' }],
    ['simular_credito_uva', { es: 'Cuota en UVAs y en pesos, ingreso mínimo y proyección', en: 'UVA mortgage payment, minimum income and projection' }],
  ] },
  { name: 'Georef', tools: [
    ['normalizar_direccion', { es: 'Normaliza y geolocaliza una dirección', en: 'Normalizes and geocodes an address' }],
    ['normalizar_direcciones_lote', { es: 'Hasta 500 direcciones en una llamada', en: 'Up to 500 addresses in one call' }],
    ['buscar_lugar', { es: 'Provincias, municipios, localidades y calles con id INDEC', en: 'Provinces, municipalities, towns and streets with INDEC ids' }],
    ['ubicacion_por_coordenadas', { es: 'Qué provincia y municipio contiene un punto', en: 'Which province and municipality contains a point' }],
  ] },
  { name: { es: 'Series', en: 'Series' }, tools: [
    ['buscar_series', { es: 'Busca entre las series oficiales del INDEC y ministerios', en: 'Searches official INDEC and ministry series' }],
    ['consultar_series', { es: 'Valores, variación % e interanual de hasta 10 series', en: 'Values, % and year-over-year change for up to 10 series' }],
  ] },
];

// Ejemplos del README: preguntas en lenguaje natural.
export const MCP_ASKS = {
  es: ['¿A cuánto está el blue?', '¿Cuánto son hoy $100.000 de enero 2023?', '¿Cómo está el CUIT 30-54668997-9 en la Central de Deudores?', '¿Me conviene pagar $900.000 de contado o 12 cuotas de $85.000?', '¿Cuándo es el próximo feriado?'],
  en: ['What is the blue dollar at?', 'How much is ARS 100,000 from January 2023 worth today?', 'How does tax ID 30-54668997-9 look in the debtor registry?', 'Should I pay ARS 900,000 upfront or 12 instalments of 85,000?', 'When is the next public holiday?'],
};

// ── Clases interactivas (pasatiempo) ──
export const CLASSES = [
  {
    file: 'ia-sin-analogias', steps: 18, tag: { es: 'Clase · con guion', en: 'Class · with script' }, color: '#0f3d2c',
    title: { es: 'IA sin analogías', en: 'AI without analogies' },
    text: { es: 'Del conjunto completo al transformer: una superficie de error, una red que se entrena en vivo, tokens, embeddings, atención, RAG, agentes, difusión, riesgos, historia y un juego por equipos.', en: 'From the big picture to the transformer: an error surface, a network that trains live, tokens, embeddings, attention, RAG, agents, diffusion, risks, history and a team game.' },
  },
  {
    file: 'la-ia-y-el-cuerpo-humano', steps: 22, tag: { es: 'Clase · con guion', en: 'Class · with script' }, color: '#5a1222',
    title: { es: 'La IA explicada con el cuerpo humano', en: 'AI explained with the human body' },
    text: { es: 'La neurona, el aprendizaje, los LLM, los embeddings, los agentes, la seguridad y dónde se rompe la analogía, con el cuerpo en cálido y la máquina en celeste.', en: 'The neuron, learning, LLMs, embeddings, agents, security and where the analogy breaks, with the body in warm tones and the machine in light blue.' },
  },
  {
    file: '66-dias-hacia-hugging-face', steps: 15, tag: { es: 'Caso real · cronología', en: 'Real case · timeline' }, color: '#0c2b2b',
    title: { es: '66 días hacia Hugging Face', en: '66 days to Hugging Face' },
    text: { es: 'Una torre cortada al medio que se sube con el scroll, piso por piso, de mayo a agosto. Las luces rojas marcan las señales que alguien pudo ver a tiempo.', en: 'A tower cut in half that you climb with the scroll, floor by floor, from May to August. Red lights mark the signals someone could have caught in time.' },
  },
  {
    file: 'la-fuga-a-hugging-face', steps: 19, tag: { es: 'Caso real · con relato', en: 'Real case · narrated' }, color: '#f2b01e',
    title: { es: 'La fuga a Hugging Face', en: 'The escape to Hugging Face' },
    text: { es: 'El mismo incidente contado desde la conducta de los agentes: foro secreto, coordinador, sacrificios, vetos e intrusión. Con relato, sonidos y dos versiones hipotéticas.', en: 'The same incident told through the agents’ behaviour: a secret forum, a coordinator, sacrifices, vetoes and the intrusion. With narration, sounds and two what-if versions.' },
  },
  {
    file: 'la-boda-de-los-agentes', steps: 18, tag: { es: 'Caso real · con relato', en: 'Real case · narrated' }, color: '#e9b7ae',
    title: { es: 'La boda de los agentes', en: 'The agents’ wedding' },
    text: { es: 'El incidente EIM1: agentes en un sandbox de vidrio, un cable a internet, un monitor que no avisa, una boda virtual y el apagado. Se puede probar qué pasaba si el monitor avisaba.', en: 'The EIM1 incident: agents in a glass sandbox, a cable to the internet, a monitor that stays silent, a virtual wedding and the shutdown. You can try what happens if the monitor speaks up.' },
  },
];

export const GAME_GALLERY = [
  { src: 'assets/img/projects/gallery/tasador-taller.jpg', label: { es: 'El taller', en: 'The workshop' } },
  { src: 'assets/img/projects/gallery/tasador-mesa.jpg', label: { es: 'La mesa de trabajo', en: 'The workbench' } },
  { src: 'assets/img/projects/gallery/tasador-cafe.jpg', label: { es: 'El café', en: 'The café' } },
  { src: 'assets/img/projects/gallery/tasador-duelo.jpg', label: { es: 'Un duelo', en: 'A duel' } },
  { src: 'assets/img/projects/gallery/tasador-mapa.jpg', label: { es: 'Varsovia', en: 'Warsaw' } },
  { src: 'assets/img/projects/gallery/tasador-tejado.jpg', label: { es: 'Los tejados', en: 'The rooftops' } },
];

export const AUTOMATIONS = [
  {
    name: { es: 'Verificador de pagos por WhatsApp', en: 'WhatsApp payment checker' },
    pitch: {
      es: 'Un empleado escribe "¿entró 15.500?" y en segundos sabe si la transferencia impactó en Mercado Pago, sin llamar al dueño ni aceptar capturas. Solo lectura: no puede mover dinero.',
      en: 'An employee texts "did 15,500 land?" and knows within seconds whether the transfer hit Mercado Pago, no calling the owner, no screenshots. Read-only: it cannot move money.',
    },
    flow: ['WhatsApp', 'Twilio', 'FastAPI', 'Mercado Pago'],
    repo: 'https://github.com/Gonza28fq/mp-whatsapp-bot',
  },
  {
    name: { es: 'Alertas de cobros multi-sucursal', en: 'Multi-branch payment alerts' },
    pitch: {
      es: 'Cada pago por Mercado Pago o Brubank llega al instante por Telegram al empleado de esa sucursal; el dueño ve totales y un reporte semanal. Brubank no tiene API: una automatización en Android lee la notificación.',
      en: 'Every Mercado Pago or Brubank payment reaches that branch’s employee on Telegram instantly; the owner sees totals and a weekly report. Brubank has no API: an Android automation reads the notification.',
    },
    flow: ['MP · Brubank', 'Webhook', 'FastAPI', 'Telegram'],
    repo: 'https://github.com/Gonza28fq/verduleria-bot',
  },
];

export const OTHERS = [
  { name: 'TurnoLex', year: '2025 — 26', what: { es: 'SaaS multi-tenant de turnos para estudios jurídicos', en: 'Multi-tenant appointment SaaS for law firms' }, stack: 'React · TS · Node · MongoDB', href: 'https://github.com/Gonza28fq/turnolex' },
  { name: { es: 'Gestor de tareas', en: 'Task manager' }, year: '2026', what: { es: 'Full stack con JWT, subtareas y drag & drop', en: 'Full stack with JWT, subtasks and drag & drop' }, stack: 'React · TS · MongoDB', href: 'https://github.com/Gonza28fq/gestor-de-tareas', doc: 'Documentacion_Tecnica_GestorTareas.pdf' },
  { name: { es: 'Sistema para concesionaria', en: 'Car dealership system' }, year: '2026', what: { es: 'Stock con fotos, precios masivos y audit log', en: 'Inventory with photos, bulk pricing and audit log' }, stack: 'React · Node · PostgreSQL', href: 'https://github.com/Gonza28fq/ConcesionarIaIba-ez' },
  { name: { es: 'Gestión comercial (tesis)', en: 'Commercial management (thesis)' }, year: '2024', what: { es: '7 módulos, roles y permisos, 240 páginas de documentación', en: '7 modules, roles and permissions, 240 pages of docs' }, stack: 'PHP · JS · MySQL', href: 'https://github.com/Gonza28fq/commercial-management-system', doc: 'Documentacion_Tecnica.pdf' },
];

// ── Diagramas (draw.io) ──
export const DOCS = [
  {
    id: 'delegacion',
    title: { es: 'Facturación electrónica por delegación', en: 'E-invoicing by delegation' },
    text: { es: 'Un solo certificado (el nuestro) para todos los clientes: cada uno delega en ARCA, sin generar certificados ni compartir su clave fiscal. Tres etapas: certificado, alta de cliente y facturación de cada lote.', en: 'One certificate (ours) for every client: each one delegates in ARCA, without creating certificates or sharing their tax password. Three stages: certificate, client onboarding and invoicing each batch.' },
    img: { es: 'assets/docs/flujo-facturacion-delegacion.webp', en: 'assets/docs/flujo-facturacion-delegacion.webp' },
    file: 'assets/docs/flujo-facturacion-delegacion.drawio',
    lanes: 5, tag: 'ARCA · SOAP',
  },
  {
    id: 'doslla',
    title: { es: 'Dos Llaves: flujo de seguridad', en: 'Dos Llaves: security flow' },
    text: { es: 'Depósito, retiro con las dos llaves y el camino de pánico y escape, carril por carril: billetera, dApp, guardián, Claude, base de datos, Telegram y Cardano.', en: 'Deposit, two-key withdrawal and the panic-and-escape path, lane by lane: wallet, dApp, guardian, Claude, database, Telegram and Cardano.' },
    img: { es: 'assets/docs/flujo-dos-llaves.webp', en: 'assets/docs/flujo-dos-llaves-en.webp' },
    file: 'assets/docs/flujo-dos-llaves.drawio',
    lanes: 7, tag: 'Cardano · AI',
  },
  {
    id: 'agentes',
    title: { es: 'Cómo trabaja un sistema de IA con agentes', en: 'How an AI agent system works' },
    text: { es: 'De punta a punta: entrenamiento, implementación y el bucle pensar → actuar → observar de cada pedido, con tools, MCP, subagentes, RAG y los riesgos a tener en cuenta.', en: 'End to end: training, implementation and the think → act → observe loop of each request, with tools, MCP, subagents, RAG and the risks to keep in mind.' },
    img: { es: 'assets/docs/flujo-ia-agentes.webp', en: 'assets/docs/flujo-ia-agentes.webp' },
    file: 'assets/docs/flujo-ia-agentes.drawio',
    lanes: 6, tag: 'LLM · MCP',
  },
];

export const PRINCIPLES = [
  { title: { es: 'Me hago cargo', en: 'I take ownership' }, text: { es: 'Lo que entrego lo sigo de cerca. Ante un fallo en producción en la firma electrónica, pasé del reporte a la corrección de la causa raíz en menos de 24 horas.', en: 'I stay close to what I ship. Facing a production failure in e-signatures, I went from report to root-cause fix in under 24 hours.' } },
  { title: { es: 'Mido antes de afirmar', en: 'I measure before I claim' }, text: { es: 'Cada número de este sitio sale de una medición. Y cuando algo no está en producción, lo digo.', en: 'Every number on this site comes from a measurement. And when something is not in production, I say so.' } },
  { title: { es: 'Cuido los datos', en: 'I protect the data' }, text: { es: 'Solo lectura cuando alcanza, datos personales enmascarados, credenciales fuera del repositorio. En el trabajo y en mis propios proyectos.', en: 'Read-only whenever it is enough, masked personal data, credentials out of the repository. At work and in my own projects.' } },
  { title: { es: 'Documento y explico', en: 'I document and explain' }, text: { es: 'Diagramas de carriles, guías para el equipo, manuales para operadores, 240 páginas de documentación en mi tesis. Lo que no se entiende, no se mantiene.', en: 'Swimlane diagrams, team guides, operator manuals, 240 pages of documentation for my thesis. What nobody understands, nobody maintains.' } },
];

export const BADGES = [
  { slug: 'claude-code-in-action', title: 'Claude Code in Action', verify: 'https://academy.claude.com/verify/c9f38bc5f12033a4ae51c317ede4653f' },
  { slug: 'building-with-the-claude-api', title: 'Building with the Claude API', verify: 'https://academy.claude.com/verify/3fb9df04b949ed094c861165ea8afa6f' },
  { slug: 'model-context-protocol-advanced-topics', title: 'MCP: Advanced Topics', verify: 'https://academy.claude.com/verify/25fef495cbee4381cf58e363caaadf11' },
  { slug: 'introduction-to-model-context-protocol', title: 'Introduction to MCP', verify: 'https://academy.claude.com/verify/db78d752e82c599cb707da0d2db31860' },
  { slug: 'building-effective-human-agent-teams', title: 'Building Effective Human-Agent Teams', verify: 'https://academy.claude.com/verify/9c043f86b97e38a2052f8ef1678c4d54' },
  { slug: 'claude-code-101', title: 'Claude Code 101', verify: 'https://academy.claude.com/verify/0e036149c8b704c541dddc50bc5c90cb' },
  { slug: 'ai-fluency-framework-foundations', title: 'AI Fluency: Framework & Foundations', verify: 'https://academy.claude.com/verify/ecdabbc375a4a2c4c21ba89845f24665' },
  { slug: 'claude-101', title: 'Claude 101', verify: 'https://academy.claude.com/verify/c2affffade713bcdc7b7abf964582978' },
];

export const DEGREES = [
  { title: { es: 'Técnico Desarrollador de Software', en: 'Software Development Technician' }, qr: 'screenshots/WhatsApp Image 2026-05-21 at 20.42.52.jpeg' },
  { title: { es: 'Traductor de Inglés', en: 'English Translator' }, qr: 'screenshots/2026-05-21 (1).png' },
];

export const STACK = [
  { group: { es: 'IA aplicada', en: 'Applied AI' }, items: ['Anthropic API', 'OpenAI API', 'Function calling', 'Structured outputs', 'Prompt caching', 'Evals', 'MCP', 'Claude Code'] },
  { group: { es: 'Backend', en: 'Backend' }, items: ['Java 17', 'JAX-RS', 'Node.js', 'TypeScript', 'Python', 'SOAP / REST', 'PHP'] },
  { group: { es: 'Datos', en: 'Data' }, items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'HikariCP'] },
  { group: { es: 'Blockchain', en: 'Blockchain' }, items: ['Cardano', 'Aiken', 'Plutus V3', 'MeshJS', 'CIP-30 / CIP-8'] },
  { group: { es: 'Front', en: 'Front end' }, items: ['React', 'TypeScript', 'MUI', 'Tailwind CSS', 'Vite'] },
  { group: { es: 'Infra', en: 'Infra' }, items: ['Git', 'GitHub Actions', 'Docker', 'Railway', 'Render', 'Vercel', 'Postman'] },
  { group: { es: 'Juegos', en: 'Games' }, items: ['Godot 4', 'C# / .NET', 'ink'] },
];
