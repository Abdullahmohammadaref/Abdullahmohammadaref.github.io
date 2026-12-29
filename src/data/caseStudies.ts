import type { CaseStudyItem } from '../types/caseStudy';

export const CASE_STUDIES: Record<string, CaseStudyItem> = {
  'code-chat': {
    slug: 'code-chat',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'Code Chat',
    hook: 'Serverless AWS codebase assistant built with Lambda and Amazon Bedrock (Nova Lite) that accepts a repository link and handles five developer tasks.',
    tags: ['AWS Lambda', 'Amazon Bedrock', 'S3', 'IAM', 'CloudWatch', 'LLMs'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/CodeChat',
    screenshots: [
      { src: '/assets/projects/code-chat/images/chat-home.png', alt: 'Code Chat landing page', caption: 'Submit a repository URL and prompt to run one of five analysis tasks.' },
      { src: '/assets/projects/code-chat/images/chat-response.png', alt: 'Code Chat tracing a repository execution flow', caption: 'A step-by-step execution flow generated through Amazon Bedrock and Nova Lite.' },
    ],
    problemParagraphs: [
      'Opening a GitHub repository written by someone else rarely starts with editing code. The first hour goes toward hunting for where an API route begins, following error handling across modules, sketching rough architecture notes, and checking whether a suspicious block hides a defect. Doing that locally requires cloning the project, spinning up an editor, and juggling separate tools.',
      'Code Chat brings those quick questions behind a single browser prompt paired with a repository URL. The target was an applied AI setup that explains logic, drafts diagrams, spots bugs, and summarizes structure on demand while keeping cloud infrastructure minimal, permissions narrow, and spending monitored through a zero-spend budget alert.',
    ],
    buildParagraphs: [
      'Started during a hands-on workshop at AWS Builder Loft Berlin and extended as a solo project afterward, Code Chat serves a static HTML interface from Amazon S3 backed by an AWS Lambda function invoking Amazon Nova Lite through Amazon Bedrock.',
      'Version one puts cloud wiring, prompt structure, and cost monitoring ahead of heavier infrastructure. A single system prompt directs Nova Lite across five requests: codebase Q&A, step-by-step tracing of a feature or API flow across files, Mermaid or ASCII architecture diagrams, bug detection with suggested fixes, and file role classification. Amazon CloudWatch records logs and runtime health, while a zero-spend budget alert in AWS Billing and Cost Management flags unexpected usage; AWS alerts notify but do not enforce a hard spending cap. Outside the workshop starter, I customized the Lambda handler and static HTML interface and checked responses with a custom Lambda test event alongside manual prompts reviewed in CloudWatch logs.',
    ],
    diagrams: [
      {
        id: 'code-chat-pipeline',
        title: 'Serverless Request Flow',
        caption: 'The browser sends repository context to Lambda and Lambda invokes Bedrock.',
      },
    ],
    highlights: [
      { index: '01', title: 'Serverless AWS Stack', body: 'Serves the HTML page from Amazon S3 and routes requests through AWS Lambda to Amazon Nova Lite on Amazon Bedrock, leaving idle compute costs at zero.' },
      { index: '02', title: 'Five-Task System Prompt', body: 'Directs one Bedrock endpoint across five workflows: codebase Q&A, cross-file API and data-flow walkthroughs, Mermaid or ASCII diagrams, bug spotting with fixes, and architectural role labeling.' },
      { index: '03', title: 'Scoped IAM Policy', body: 'Attaches a dedicated policy allowing only bedrock:InvokeModel so credentials stay off the client.' },
      { index: '04', title: 'Monitoring and Cost Controls', body: 'Captures invocation logs inside Amazon CloudWatch alongside an AWS Billing and Cost Management zero-spend budget alert. AWS budget alerts notify on spending; they do not enforce a hard cap.' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Serverless Lambda and Bedrock over self-hosted GPUs',
        body: 'Hosting a persistent container or GPU box for a low-traffic developer utility creates idle billing and patching overhead. Combining AWS Lambda with managed Bedrock keeps compute pay-per-request so work stayed focused on prompt behavior and service wiring.',
        tradeoff: 'Lambda cold starts add response delay after quiet periods, and model choice stays bound to Bedrock availability.',
      },
      {
        index: '02',
        title: 'Nova Lite over a larger frontier model',
        body: 'Interactive repository questions and diagram drafts need quick turnaround with predictable per-request pricing. Choosing Nova Lite keeps inference bills down to cents during testing instead of paying for a top-tier reasoning model right away.',
        tradeoff: 'Subtle multi-file bugs and complex cross-module traces are harder to catch compared to heavier reasoning models.',
      },
      {
        index: '03',
        title: 'One structured system prompt over separate chains',
        body: 'Routing all five tasks through a single instruction set made version one easier to test and adjust inside one Lambda handler without adding multi-step orchestration latency.',
        tradeoff: 'All five task modes share one prompt budget, and responses are not yet validated against per-mode JSON schemas.',
      },
      {
        index: '04',
        title: 'Direct prompting baseline before adding RAG',
        body: 'Holding off on a vector store in version one let me confirm prompt usefulness, IAM permissions, and end-to-end latency before taking on chunking, embedding generation, and index storage.',
        tradeoff: 'Large repositories hit context window ceilings, push inference cost higher per query, and risk leaving out files that never enter the prompt.',
      },
    ],
    challenges: [
      { num: '01', title: 'Context window limits vs. code completeness', body: 'Sending too little source omits cross-module links, whereas stuffing full repositories drives up cost, slows responses, and dilutes attention across the context window. To manage this, the GitHub zipball fetcher skips non-source and generated content (node_modules, .git, dist, build, lockfiles, tests, and binary files) and caps input at 40,000 characters per file and 100,000 characters total. Whenever files get skipped or truncated, the UI displays a warning banner upfront so the user knows the answer covers a partial repository.' },
      { num: '02', title: 'Unhandled Lambda errors breaking JSON parsing', body: 'During testing, an unhandled Lambda exception and an oversized maxTokens setting caused AWS to return a plain-text Internal Server Error instead of JSON, crashing res.json() in the browser with Unexpected token \'I\'. Wrapping the handler in try/except ensured every failure returns valid JSON, while lowering maxTokens to 4096 and slicing oversized inputs kept requests within Nova Lite limits. Setting the Lambda Function URL auth type to NONE also cleared 403 Forbidden responses that blocked requests before the handler ran.' },
      { num: '03', title: 'Keeping the model scoped to code tasks', body: 'Early prompts had weak boundaries, so the model answered off-topic questions like cake recipes instead of sticking to the five code-analysis workflows. I added explicit scope and refusal rules to the system prompt to reject unrelated requests and lowered temperature to 0.1 so answers stay focused and consistent.' },

    ],
    nextSteps: [
      { num: '01', title: 'Syntax-aware retrieval', body: 'Split source files on syntax boundaries and pair embeddings with keyword and symbol lookup so retrieved context reflects actual code structure.' },
      { num: '02', title: 'Tool-based context fetching and model routing', body: 'Use bounded tool calls to open targeted files or query Flow dependency graphs on demand, routing simple questions to Nova Lite and difficult debugging to a stronger model.' },
      { num: '03', title: 'Input security guardrails', body: 'Enforce GitHub URL allowlisting, archive and file size limits, secret redaction, rate limiting, and prompt-injection checks on README files and comments before accepting untrusted public links.' },
      { num: '04', title: 'Output schemas and context-budget warnings', body: 'Validate responses against per-mode schemas, estimate outgoing token usage before sending, and warn before long files or older turns drop out of the active window.' },
      { num: '05', title: 'Labeled evaluation benchmark', body: 'Build a fixed set of repository Q&A, flow-trace, and bug-audit prompts to measure citation accuracy, Mermaid validity, token spend, and latency before changing models or testing fine-tuning.' },
    ],
  },
  drivebase: {
    slug: 'drivebase',
    section: 'experience',
    breadcrumbParent: 'experience',
    backLabel: 'Back to ~/Experience',
    backHash: '#experience',
    title: 'DriveBase',
    statusLabel: 'Pre-launch staging · Part-time freelance',
    hook: 'Multi-tenant web and desktop platform built to replace a legacy custom Microsoft Access dealership application, centralizing inventory, bank-file ingestion, PDF documents, e-invoices, and mobile.de listing workflows.',
    tags: ['Django', 'Django Ninja', 'SQLite (WAL)', 'React', 'TypeScript', 'Tauri', 'ReportLab', 'API', 'Docker'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/DriveBase',
    screenshots: [
      { src: '/assets/projects/drivebase/images/vehicle-list.png', alt: 'DriveBase vehicle inventory dashboard', caption: 'Vehicle inventory, summaries, filters, and listing cards.' },
      { src: '/assets/projects/drivebase/images/vehicle-details.png', alt: 'DriveBase vehicle details and transaction editor', caption: 'Vehicle record editor with financials, media, and transactions.' },
      { src: '/assets/projects/drivebase/images/choices-management.png', alt: 'DriveBase choices management interface', caption: 'Centralized management of vehicle and business data choices.' },
      { src: '/assets/projects/drivebase/images/login.png', alt: 'DriveBase login type selection', caption: 'Manager and employee login entry point.' },
    ],
    problemParagraphs: [
      'A Berlin used-car dealership runs its vehicle stock, purchase history, financial tracking, and contract paperwork on an ageing custom Microsoft Access application that is no longer being supported. Running locally across desktop machines caused slow startups, intermittent errors, and fragile concurrent access, making financial reconciliation and marketplace listing work slow and hard to audit.',
      'Built part-time as a freelance engagement alongside my CS studies, DriveBase replaces that desktop-only tool with a multi-tenant platform that isolates every business by tenant ID and per-business record numbers, keeping the architecture reusable without mixing client data. Because the staff are non-technical, we mapped daily buying, pricing, key-tracking, reconciliation, and contract routines directly into normalized relational tables and dropdown-driven browser forms inspired by the Access layout they already know.',
    ],
    buildParagraphs: [
      'Before writing code, I sat down with the dealership manager to gather requirements and walk through how staff handle inventory, pricing, bank statements, and sales paperwork. The backend pairs Python, Django, and 12 Django Ninja REST routers with exact decimal math for financials, SQLite in WAL mode with write-lock safeguards, and strict tenant scoping. The frontend is a React and TypeScript single-page app built with Vite, Tailwind CSS, Radix UI, TanStack Query, React Hook Form, and Zod. It is also packaged as a Windows desktop app using Tauri v2 and Rust, adding auto-updates and a local folder watcher for bank files.',
      'Core modules cover vehicle lifecycle tracking from purchase through sale with auto-assigned physical key numbers, buyer and seller entities, activity logs, and editable dropdown choice tables across roughly 41 models. Financial and paperwork tools cover bank-file imports for CAMT XML and ZIP files, MT940, StarMoney CSV, and teachable custom CSV formats, along with transaction detail exports, cash book reports, and B2B e-invoices with embedded XML. A server-side document engine handles PDF contracts, uploaded PDF forms, hardened Word templates converted via headless LibreOffice, and branded invoices. Interface localization uses i18next and Django Rosetta with German as the default language and English supported.',
      'Production runs in Docker Compose on an Oracle Cloud Linux VM using Gunicorn with headless LibreOffice behind an Nginx reverse proxy handling SSL, login rate limiting, and IP-restricted admin and translation routes. Releases deploy through GitHub Actions, while dealership-specific PDF generator layouts stay in a separate private repository pulled during deployment.',
      'The platform is in pre-launch staging and has not yet been handed over or used in daily dealership operations. Early foundations were written manually; as the system grew, development shifted to spec-driven, AI-assisted workflows guided by explicit repository rule files, 16 Django backend test modules with shared fixtures, and 4 Playwright end-to-end specs. Because the app handles real money, taxes, and legal contracts, handover is intentionally held until manual auditing and the Access data export are complete.',
    ],
    diagrams: [
      {
        id: 'drivebase-architecture',
        title: 'System, Service & Deployment Architecture',
        caption: 'Web app and Tauri desktop client route through Nginx SSL into 12 Django Ninja routers, domain engines, SQLite, private PDF generators, and Oracle Cloud deployment pipelines.',
      },
      {
        id: 'drivebase-domain-map',
        title: 'Multi-Tenant Domain Model Map',
        caption: '41 domain models grouped into four areas in a conceptual Chen ERD.',
      },
    ],
    highlights: [
      {
        index: '01 / MULTI-TENANCY & SCHEMA',
        title: 'Normalized Multi-Tenant Domain Model',
        body: 'Scopes every query and update to the active business and exposes per-business record numbers instead of raw database IDs. Vehicle and accounting dropdown values live in editable per-business tables rather than hardcoded lists.',
      },
      {
        index: '02 / AUTH & UX',
        title: 'Dual Email-Verified Auth & Access-Like Forms',
        body: 'Uses CSRF-protected sessions backed by email verification polling: managers complete magic-link 2FA, while employees require manager approval by email. Forms include persistent pagination, locale routing, and debounced autosave drafts.',
      },
      {
        index: '03 / MONEY & DOCUMENTS',
        title: 'Exact Financials, Bank Imports & E-Invoices',
        body: 'Calculates prices, VAT and margin rules, cash book balances, and exports using exact decimal math instead of floating-point numbers. Parses CAMT, MT940, and custom CSV bank files, and generates PDF contracts, Word and PDF form outputs, immutable first-print copies, and B2B e-invoices with embedded XML.',
      },
      {
        index: '04 / DESKTOP, API & OPS',
        title: 'Tauri Desktop App, mobile.de Adapter & CI/CD',
        body: 'Packages the React frontend as a Windows Tauri v2 app that watches a local bank-files folder every 3 seconds and auto-updates from the server. Integrates the mobile.de REST schema behind a simulator and sandbox toggle, running in Docker Compose behind Nginx SSL on Oracle Cloud with GitHub Actions deployments.',
      },
    ],
    decisions: [
      {
        index: '01',
        title: 'Dynamic per-business choice tables over hardcoded enums',
        body: 'Dealerships constantly need custom makes, models, fuel and body types, tax rules, payment methods, and expense categories. Storing them as editable tenant-scoped tables avoids code changes and lets each option carry its mobile.de mapping code.',
        tradeoff: 'Expands the schema to roughly 41 models and requires seeding, deletion dependency checks, and soft deactivation for choices tied to older records.',
      },
      {
        index: '02',
        title: 'Server-side document engine and immutable snapshots over manual Word files',
        body: 'Compiling legal PDFs, branded invoices, and B2B e-invoices on the server guarantees printed paperwork matches exact database figures. Saving a locked copy of the first printed document prevents later edits from changing already-issued contracts.',
        tradeoff: 'Built-in PDF coordinate layouts require code edits in a separate private repo, and dealer-uploaded Word templates add headless LibreOffice overhead to the container image.',
      },
      {
        index: '03',
        title: 'Dual email-verified session auth over password-only or JWT logins',
        body: 'Dealership records mix purchase margins, bank statements, and customer IDs. Session cookies with CSRF protection, manager magic-link 2FA, manager-approved employee logins, and granular role permissions cut unauthorized access without JWT revocation complexity.',
        tradeoff: 'Adds an email approval polling step at login and requires extra cookie configuration for the desktop WebView.',
      },
      {
        index: '04',
        title: 'Autosaving vehicle forms over manual Save buttons',
        body: 'Staff edit multi-section vehicle records while answering calls and handling paperwork. Debounced autosave cuts lost work during interrupted entries.',
        tradeoff: 'Introduces draft-sync and validation edge cases when clearing required fields or switching pages.',
      },
      {
        index: '05',
        title: 'Docker Compose on an Oracle Cloud Linux VM over managed PaaS',
        body: 'Self-hosting Django, headless LibreOffice, compatible fonts, and Nginx SSL in Docker Compose keeps monthly costs predictable and gives full control over system packages, IP-restricted admin routes, and the private PDF generator repo.',
        tradeoff: 'OS patching, SSL renewal, backups, and container monitoring stay self-managed.',
      },
      {
        index: '06',
        title: 'Spec-driven AI-assisted development under explicit repo rules',
        body: 'After building the initial foundation manually, repository rule files guided AI-assisted expansion of bank imports, documents, e-invoices, and tests while enforcing tenant isolation, exact decimal math, and translation keys.',
        tradeoff: 'Fast feature delivery creates a manual audit backlog; critical financial, tax, and integration paths still need human review before client handover.',
      },
    ],
    challenges: [
      {
        num: '01',
        title: 'Validating realistic workflows without live Access or API access yet',
        body: 'Because the dealership\'s legacy Access export and live mobile.de credentials are held until handover, end-to-end checks used scraped public mobile.de listings, sample dealership transaction rows, personal StarMoney bank exports, and synthetic legal entities. Building strict attribute mappers from the official API docs and wiring a local schema-validating simulator lets listing workflows run cleanly before live key testing.',
      },
      {
        num: '02',
        title: 'Inconsistent bank-file formats and duplicate-row integrity',
        body: 'Real bank exports arrive as CAMT XML or ZIP files, MT940, StarMoney CSV, or arbitrary CSV headers where identical same-day bookings legitimately repeat. I built a format detector, a teachable CSV column mapper with live preview, safe archive parsing limits, hash-based import tracking that preserves legitimate duplicate rows, and formula-injection escaping on CSV exports.',
      },
      {
        num: '03',
        title: 'Preventing SQLite write locks and invoice-number clashes',
        body: 'Concurrent saves or long bank imports can trigger SQLite lock errors and duplicate sequential invoice numbers. Switching to WAL mode, immediate write transactions, a 20-second lock timeout, and a serialized invoice counter kept single-server writes predictable without deploying a separate database service.',
      },
      {
        num: '04',
        title: 'Securing confidential layouts and dealer-uploaded Word templates',
        body: 'Dealership-specific PDF layouts stay in a separate private repository pulled only during deploy, keeping proprietary contracts out of the main codebase. For uploaded Word templates, the backend enforces file and archive size limits, rejects unsafe external links and embedded objects, and renders through headless LibreOffice with metric-compatible fonts so page layouts match Microsoft Word.',
      },
      {
        num: '05',
        title: 'Fitting dense vehicle fields onto different screen sizes',
        body: 'Dealership staff wanted to see nearly every vehicle detail, price field, and action on the edit page at once without constant scrolling or extra clicks. I first tested a split-screen layout, but it ate up horizontal space and made fields cramped, so I removed it. Instead, I added plus and minus zoom controls right inside the page to scale elements up or down for different monitor sizes, and saved each user\'s zoom preference in browser storage so they only need to adjust it once.',
      },
      {
        num: '06',
        title: 'Scaling custom contracts beyond hardcoded private templates',
        body: 'I first built the dealership\'s confidential contract layouts manually in Python and stored them in a separate private repository pulled during deployment. That kept proprietary paperwork out of the main codebase, but it defeats a multi-tenant SaaS product where one business might need six documents and another might need twenty. To avoid hand-coding layouts for every client, I am experimenting with an in-app document builder while keeping the private repository active during the transition. It lets dealerships create as many templates as they need by uploading existing PDFs with mapped data fields, uploading Word files converted through headless LibreOffice, or configuring branded invoices, all tied to custom print buttons with version history.',
      },
    ],
    nextSteps: [
      {
        num: '01',
        title: 'Live dealership data export and mobile.de API cutover',
        body: 'Extract historical vehicle, transaction, and entity records from the dealership\'s Access storage, import them cleanly into DriveBase, verify real mobile.de credentials against sandbox and production endpoints, and switch off simulator mode.',
      },
      {
        num: '02',
        title: 'Final manual audit and handover walkthrough',
        body: 'Audit AI-generated financial, tax-margin, B2B e-invoice, and permission paths alongside the 16 Django backend test modules and 4 Playwright end-to-end specs, run full walkthroughs with dealership staff, and finish the remaining Turkish and Arabic translations.',
      },
      {
        num: '03',
        title: 'Off-site backup verification and container alerting',
        body: 'Enable and test scheduled off-site backups on top of the existing daily local snapshots, and add lightweight uptime and error alerting on the Oracle Cloud VM.',
      },
      {
        num: '04',
        title: 'PostgreSQL upgrade path for multi-dealership scale',
        body: 'Keep SQLite in WAL mode while serving one low-concurrency dealership; migrate to PostgreSQL only if concurrent multi-dealership onboarding outgrows single-file write throughput.',
      },
      {
        num: '05',
        title: 'First-time onboarding checklist for new dealerships',
        body: 'Add a guided setup flow that walks a new dealership through required business settings, tax and bank details, and starter dropdown choices on first login so staff can begin entering vehicles and generating valid contracts right away without missing a hidden configuration field.',
      },
    ],
  },

  flow: {
    slug: 'flow',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'Flow (codebase mapping tool)',
    hook: 'Reading unfamiliar Python repositories file by file takes too long. Flow turns zipped code into a directed dependency graph with predicted file roles.',
    statusLabel: 'MVP',
    tags: ['Python', 'Flask', 'NetworkX', 'Scikit-Learn', 'React', 'TypeScript'],
    demoUrl: 'https://flow-n52i.onrender.com/',
    demoLabel: 'Open Live App',
    videoUrl: 'https://youtu.be/Wdf27b1Ev-0',
    repoUrl: 'https://github.com/Abdullahmohammadaref/flow',
    reportUrl: '/assets/projects/flow/report.pdf',
    screenshots: [
      { src: '/assets/projects/flow/images/dependency-graph.png', alt: 'Flow interactive dependency graph with file roles and relationships', caption: 'Interactive codebase dependency graph with file-role classification and building blocks filters.' },
    ],
    problemParagraphs: [
      'Understanding a codebase usually means jumping between files and trying to hold import chains in memory. That breaks down quickly when onboarding onto an unfamiliar project, returning to old code after forgetting how it connects, or reviewing large batches of AI-generated code that are hard to follow line by line.',
      'Flow takes a zipped project, analyzes each Python file statically, and maps imports, execution order, circular dependencies, and likely file roles. Because the tool inspects the codebase without importing or executing it, developers can understand a project immediately while keeping analysis fast and avoiding the risks of running untrusted code.',
    ],
    buildParagraphs: [
      'Built as a solo project, Flow separates offline model training from runtime codebase analysis. 26 open-source repositories scraped via the GitHub API produced 1,559 manually labeled files across 15 roles. After capping each repository at 40% per role and each class at 3x the smallest class count, 932 files remained for training on 66 path, keyword, AST, and graph-derived features.',
      'At runtime, a zipped Python project passes through static AST extraction, NetworkX graph construction and metric calculation, and the exported Logistic Regression classifier. A Flask GET /graph endpoint serves the snapshot to a React and TypeScript interface built with React Flow and d3-force. Model performance is measured on the 186-file stratified test set below; runtime parsing and graph modules (`code_analyzer.py`, `graph_analyzer.py`) currently rely on manual repository runs rather than automated unit tests.',
    ],
    diagrams: [
      {
        id: 'flow-pipeline',
        title: 'System Pipeline',
        caption: 'Offline training exports logistic_regression_classifier.pkl; runtime file_role_predictor.py classifies files and serves graph data through Flask.',
      },
    ],
    highlights: [
      {
        index: '01',
        title: 'Safe Static AST Extraction',
        body: 'code_analyzer.py traverses Python files with ast.NodeVisitor to collect imports, classes, base classes, functions, decorators, globals, entry points, and wait-state flags without executing code.',
      },
      {
        index: '02',
        title: 'Directed Dependencies & Ordering',
        body: 'graph_analyzer.py labels internal, external, and standard-library imports in NetworkX, computing PageRank (alpha=0.85), BFS dependency_order, DFS execution_order, and SCC-based circular import flags.',
      },
      {
        index: '03',
        title: 'Bias-Capped 15-Role Corpus',
        body: 'Scraped 1,559 files across 26 open-source repos. Capping each repo at 40% per role and each class at 3x the smallest role removed 627 skewed rows, leaving 932 files for stratified 80/20 training.',
      },
      {
        index: '04',
        title: 'Interactive Layer Inspection',
        body: 'A Flask GET /graph endpoint feeds a React Flow and d3-force interface with substring node search, click-to-dim neighbors, and toggles for libraries, functions, classes, decorators, and globals.',
      },
    ],
    decisions: [
      {
        index: '01',
        title: 'Static AST over executing code or LLM prompts',
        body: 'Inspecting unfamiliar repos deterministically via ast.NodeVisitor avoids arbitrary code execution, keeps parsing fast, and needs no API token spend.',
        tradeoff: 'Misses dynamic imports and runtime changes, so the map cannot show true runtime execution order for debugging and mapping.',
      },
      {
        index: '02',
        title: 'NetworkX SCC over naive cycle enumeration',
        body: 'Simple cycle search became too slow on larger repositories. Switching to networkx.strongly_connected_components kept circular-import flagging dependable.',
        tradeoff: 'Flags every outgoing edge from a cycle node, including healthy edges going to files outside the cycle.',
      },
      {
        index: '03',
        title: 'Logistic Regression & macro F1 over raw accuracy',
        body: 'With 15 uneven file roles, macro F1 weighs rare roles equally. On the 186-file test set, Logistic Regression reached 0.76 macro F1 (0.77 accuracy) and predicts "other" below 0.55 confidence.',
        tradeoff: 'Low-support roles remain harder to separate (for example, core sits at 0.36 F1).',
      },
      {
        index: '04',
        title: 'd3-force canvas & CLI snapshot over IDE plugin',
        body: 'Shipping a local zip-to-JSON CLI and force-directed React Flow canvas kept the first version scoped, inspectable, and decoupled from editor-specific APIs.',
        tradeoff: 'Graph snapshots are static until re-run rather than updating automatically on file save.',
      },
    ],
    evalWidget: 'flow-eval',
    challenges: [
      {
        num: '01',
        title: 'Re-scraping and row-order drift',
        body: 'Adding new features forced a full repository re-scrape and manual re-labeling because file order and contents shifted across commits. To address this, extraction now pins a specific commit hash and flags deleted or force-modified files as "not available online anymore" so engineers can decide whether to keep or drop them.',
      },
      {
        num: '02',
        title: 'Class imbalance and repository dominance',
        body: 'Migration scripts, tests, and utility files heavily skewed the raw 1,559-file dataset across 15 roles. Without per-repository and class caps (40% per repo per role, 3x smallest class), a few prolific projects dominated training.',
      },
      {
        num: '03',
        title: 'Unlucky train/test split after balancing',
        body: 'After applying stratification and class balancing, macro F1 dropped because an unlucky random split starved the training set and threw off hyperparameter tuning. Adding stratified splitting (stratify) locked exactly 20% of each class into the test set, which stabilized evaluation across all 15 roles.',
      },
      {
        num: '04',
        title: 'Labeling consistency across 15 file roles',
        body: 'Manual labeling was subjective at first because roles like core, utility, and other overlap in real repositories. To keep decisions consistent across the dataset, I wrote a baseline definition for each file role inside README.md and used it as a reference while labeling.',
      },

      
    ],
    nextSteps: [
      {
        num: '01',
        title: 'Incremental file-watcher updates',
        body: 'Replace manual zip uploads with live file-watcher updates so dependency graphs stay current as developers edit code.',
      },
      {
        num: '02',
        title: 'AST parser and SCC cycle fixes',
        body: 'Extend code_analyzer.py for async def and attribute decorators, and mark cycle edges only when both endpoints belong to the same SCC.',
      },
      {
        num: '03',
        title: 'Rare-role coverage and automatic model selection',
        body: 'Add labeled examples for weak roles such as core (0.36 F1) and select the saved model by macro F1 automatically instead of hardcoding one pickle artifact.',
      },
      {
        num: '04',
        title: 'Parser tests and labeling agreement',
        body: 'Add automated unit tests for AST extraction and graph metrics, and have a second developer label a sample subset to measure human-level agreement.',
      },
      {
        num: '05',
        title: 'Graph ML extensions and agent interfaces',
        body: 'Blast-radius prediction, AI patch-risk scoring, architecture diagram generation, LLM API chat, MCP servers, and code-aware transformer fine-tuning sit outside this first version, pending larger labeled datasets or suitable external data.',
      },
      {
        num: '06',
        title: 'Graph visibility, block folding, and live code editing',
        body: 'Opening 100 files at once adds noise, so the next UI iteration hides unrelated nodes like game culling and folds modules, classes, or functions into collapsible blocks. It will also support viewing and editing code inside the graph with live-updating dependency arrows, inline diffs, and critical-code highlighting so developers know where to focus review on AI-generated changes.',
      },

    ],
  },

  'cars-resale-value-prediction': {
    slug: 'cars-resale-value-prediction',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'Used-Car Price Predictor',
    hook: 'Solo regression pipeline tested on 37,813 public 2023 marketplace listings as a proxy dataset, built to evaluate how well vehicle specs estimate resale value before retraining on local dealership data.',
    tags: ['Python 3.13', 'Pandas', 'Scikit-Learn', 'LightGBM', 'XGBoost', 'CatBoost'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/used_car_price_predictor',
    reportUrl: '/assets/projects/cars-resale-value-prediction/report.pdf',
    screenshots: [
      { src: '/assets/projects/cars-resale-value-prediction/images/model-comparison.png', alt: 'Predicted versus actual resale prices across five regression models', caption: 'Predicted vs. actual resale prices (INR) across five regression models on the 7,563-row test split.' },
    ],
    problemParagraphs: [
      'Estimating a fair resale price before buying inventory is hard for used-car dealerships because day-to-day appraisals often rely on personal intuition and incomplete comparisons. Overpricing cuts into profit margin, while underpricing loses deals.',
      'This solo ML project tests how accurately vehicle specifications alone can predict resale prices before building or retraining a model for a real dealership. Because local market records (such as German dealer inventory in EUR) were not available, I used 2023 Indian marketplace listings from CarDekho (in INR) as a proxy dataset to validate the pipeline structure and pricing logic.',
    ],
    buildParagraphs: [
      'Two scraped CSV files (cars_data_clean.csv with 37,813 rows and cars_details_merges.csv with 37,814 rows) were inner-joined on usedCarSkuId, keeping 47 columns (46 input fields plus the target listed_price). Stringified empty lists ("[]") were converted to nulls and numeric fuel-efficiency values were extracted from unit strings with regular expressions before splitting into 30,250 training rows (80%) and 7,563 test rows (20%).',
      'All exploration plots, threshold checks, and preprocessing transforms ran on the training split only. After adding engineered spec ratios and dropping 5 redundant columns above 0.85 correlation (Length, Width, Front Tread, Turning Radius, Max Torque At), a Scikit-Learn ColumnTransformer produced 1,160 encoded features for 5-fold random-search cross-validation across five regressors.',
    ],
    diagrams: [
      {
        id: 'cars-pipeline',
        title: 'ML Pipeline',
        caption: 'Test split stays untouched until transform and final evaluation.',
      },
    ],
    highlights: [
      {
        index: '01',
        title: '37,813 Merged Records & Pruning',
        body: 'Inner-joined two CarDekho CSVs on usedCarSkuId to keep 47 columns (46 inputs plus listed_price). Kept a >50% missingness safeguard (no column crossed it; max missingness was 42.0% on Rear Tread) and dropped 5 collinear columns above 0.85 correlation.',
      },
      {
        index: '02',
        title: 'Literature-Backed Spec Features',
        body: 'Added vehicle_age (2023 minus myear), km_per_year (clamping age at 1 to avoid division by zero), and power_to_weight_ratio (computed as Max Torque Delivered divided by Kerb Weight), while retaining Displacement based on prior automotive pricing studies (Fayyaz et al., 2025; Yu, 2025).',
      },
      {
        index: '03',
        title: 'ColumnTransformer & Custom MultiHotEncoder',
        body: 'Combined median/mode imputation (with missingness indicators), Yeo-Johnson transforms on non-binary numeric features, OneHotEncoder, and a custom BaseEstimator/TransformerMixin wrapping ast.literal_eval plus MultiLabelBinarizer with remainder="drop".',
      },
      {
        index: '04',
        title: 'MAE Buffer & High-Price Tail Risk',
        body: 'LightGBM reached 0.8287 test R² with a 98,922.89 INR MAE. On a 700,000 INR predicted resale price, subtracting MAE sets a conservative ceiling around 601,077 INR before repair costs and margin, while RMSE (453,705.40 INR) flags luxury outliers for manual review.',
      },
    ],
    decisions: [
      {
        index: '01',
        title: 'Split before EDA and inspect on a training copy',
        body: 'Splitting into train and test sets before plotting histograms, heatmaps, and boxplots keeps test-set distributions out of feature filtering and preprocessing choices. Exploration ran on train_data.copy() so inspection plots never mutated the primary dataset inline.',
        tradeoff: 'Thresholds depend on a single 80/20 split, and filtering rules have to be replayed cleanly inside the real preprocessing step.',
      },
      {
        index: '02',
        title: 'Custom MultiHotEncoder with remainder="drop"',
        body: 'Scikit-Learn\'s MultiLabelBinarizer handles one column at a time and expects Python lists rather than stringified lists. Wrapping ast.literal_eval and per-column binarizers inside a custom transformer keeps ColumnTransformer self-contained, while remainder="drop" stops unexpected columns from breaking inference.',
        tradeoff: 'One-hot and multi-hot encoding expand the feature matrix to 1,160 columns, and unseen test tags trigger a warning and get ignored instead of modeled.',
      },
      {
        index: '03',
        title: 'Yeo-Johnson + log1p target transform',
        body: 'Most listings sit in lower price brackets, while a few luxury cars cost tens of millions of INR. Training on raw INR lets rare expensive misses dominate the loss. Applying Yeo-Johnson to non-binary numeric inputs and log1p to the target price keeps training balanced across cheap and expensive cars.',
        tradeoff: 'Predictions must be converted back to INR with expm1 and clipped to [0, 20] to prevent overflow before computing real error metrics.',
      },
      {
        index: '04',
        title: 'LightGBM over Linear Regression and other tree models',
        body: 'Linear Regression hit 0.8109 test R², yet its 5-fold CV score fell to 0.5684 and it predicted over 65M INR on a ~45M INR listing. LightGBM led on test R² (0.8287), CV (0.6602), MAE (98,922.89 INR), and RMSE (453,705.40 INR), while ranking general specs (km, km_per_year, myear, mileage_new, Max Power Delivered, power_to_weight_ratio, Displacement) ahead of specific model/variant names.',
        tradeoff: 'Tree leaf boundaries cannot extrapolate above the maximum training price, which prevents wild upward overshoots but underpredicts rare luxury outliers.',
      },
    ],
    evalWidget: 'cars-eval',
    challenges: [
      {
        num: '01',
        title: 'Dirty scraped schemas and missingness up to 42%',
        body: 'The source files had mismatched row counts (37,813 vs. 37,814), unit strings inside mileage_new ("26.6 kmpl", "26.11 km/kg"), and empty multi-label lists stored as "[]" strings. Normalizing "[]" to null before checking missingness prevented columns like Rear Tread (42.0% missing) and Top Speed (40.7% missing) from looking cleaner than they were.',
      },
      {
        num: '02',
        title: 'High-price error tail (RMSE ~4.6x MAE)',
        body: 'All five models looked close on headline R², yet LightGBM\'s RMSE (453,705.40 INR) sits roughly 4.6x above its MAE (98,922.89 INR). Scatter plots showed every tree model heavily underpredicted the rarest ~45M INR listing in the test set, making R² alone misleading for pricing risk.',
      },
      {
        num: '03',
        title: 'Tuning cost and unseen test-set tags',
        body: 'Training across 1,160 sparse encoded features made exhaustive grid search slow and pushed SVR out of scope entirely, so tuning used 5-fold RandomizedSearchCV (5 iterations per model; 2 for Linear Regression). Checking UserWarning logs during transform also revealed unseen multi-label equipment tags (such as "find my car location") appearing only in the test set.',
      },
      {
        num: '04',
        title: 'Proxy regional data and missing condition factors',
        body: 'The 2023 CarDekho dataset covers factory specifications in India (INR) only. It has no body damage, accident history, or service records, so the trained weights do not transfer directly to another market such as Germany (EUR).',
      },
    ],
    nextSteps: [
      {
        num: '01',
        title: 'Retrain on local market data and condition records (Not built / requires new dataset)',
        body: 'Replace the 2023 Indian marketplace proxy dataset with current local dealership inventory (such as German listings in EUR) plus body damage, accident history, and service records so predictions reflect real buy prices.',
      },
      {
        num: '02',
        title: 'Manual-review cutoff for expensive vehicles (Not implemented yet)',
        body: 'Add a price threshold that flags high-value listings for human appraisal instead of relying on the global 98,922.89 INR MAE buffer, because absolute error widens sharply on luxury cars (453,705.40 INR RMSE).',
      },
      {
        num: '03',
        title: 'Integration API or lightweight Gradio interface (Not implemented yet)',
        body: 'Package the preprocessing and LightGBM pipeline behind a thin API so a dealership can plug it into its own management system, with an optional lightweight Gradio interface for shops that do not have one.',
      },
    ],
  },

  'airline-management-system': {
    slug: 'airline-management-system',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'Airline Management System',
    hook: 'Desktop operations application for managing airline fleets, routes, schedules, crew, passengers, and ticket bookings with synchronized background auto-save to flat files.',
    tags: ['Java 25', 'Swing GUI', 'OOP', 'Multithreading', 'Data Structures', 'File I/O'],
    videoUrl: 'https://youtu.be/OuSMJ8mUDz8',
    repoUrl: 'https://github.com/Abdullahmohammadaref/AirlineManagementSystem',
    reportUrl: '/assets/projects/airline-management-system/report.pdf',
    screenshots: [
      { src: '/assets/projects/airline-management-system/images/main-menu.png', alt: 'Airline Management System main menu', caption: 'Main menu linking to airline operations and records.' },
      { src: '/assets/projects/airline-management-system/images/aircraft-management.png', alt: 'Airline aircraft, cabin, and seat management interface', caption: 'Nested aircraft, cabin, and seat management panels.' },
    ],
    problemParagraphs: [
      'Airlines deal with tightly connected entities: manufacturers and models, countries and cities, airports, commercial and cargo aircraft with nested cabins and seats, scheduled flight instances with fare tiers, crew, passengers, and ticket bookings. Tracking those relationships manually across disconnected spreadsheets or flat lists makes edits error-prone and slow to look up.',
      'The goal was to build a self-contained Java desktop application using core object-oriented design, standard data structures, and local file persistence so airline staff can create, search, update, and delete linked records inside one graphical interface.',
    ],
    buildParagraphs: [
      'Built as a solo project, the application is structured into four parts: a domain model layer (5 abstract classes, 19 concrete model classes, and 4 enums), 15 Swing UI panels backed by IntelliJ .form layouts, a central AirlineManagementSystem controller and JFrame using CardLayout to render one panel at a time, and 16 root-level .txt files storing serialized objects.',
      'On startup, main() executes nine ordered loader methods so parent and reference records (languages, countries and cities, airports, manufacturers and models) exist in memory before dependent records (aircrafts, flights, passengers and bookings, pilots, flightAttendants) link to them. After loading completes, the UI renders MainMenu, and a dedicated background thread writes the full in-memory state back to disk every 30 seconds while holding a shared lock object. Core CRUD screens, locking behavior, and flat-file loading were checked through manual UI walkthroughs and inspection of the saved `.txt` files, with no automated JUnit test suite.',
    ],
    diagrams: [
      {
        id: 'airline-uml',
        title: 'UML Class Diagram (Domain Layer)',
        caption: 'Inheritance (hollow triangle), Composition (filled diamond), and Association (thin arrow) across 5 abstract parents, 19 concrete classes, and 4 enums.',
      },
      {
        id: 'airline-concurrency',
        title: 'Runtime & Concurrency Architecture',
        caption: 'Main/Swing UI thread and 30-second autosave background thread synchronize mutations and full-file flushes on one shared Object lock.',
      },
    ],
    mediaSlots: [
      {
        label: 'Media Slot 01',
        title: 'Main Menu & Entity Hub',
        placeholder: 'Drop Swing navigation panel screenshot here (Commercial/Cargo selector).',
      },
      {
        label: 'Media Slot 02',
        title: 'Nested Composition View',
        placeholder: 'Drop split-pane editor screenshot here (CommercialFlights -> Instances -> Fares).',
      },
    ],
    highlights: [
      {
        index: '01',
        title: 'Polymorphic Domain Hierarchy',
        body: 'Models 5 abstract parent classes (Aircraft, Flight, FlightInstance, Person, Employee) and 19 concrete entities with AtomicInteger static ID generators shared at the parent level so IDs remain unique across subclasses.',
      },
      {
        index: '02',
        title: 'Nested Split-Pane UI with Stack History',
        body: 'Pairs 15 Swing UI classes and IntelliJ .form files inside a single CardLayout frame. A Stack<Object> powers multi-step Back navigation across nested editors without returning to the main menu.',
      },
      {
        index: '03',
        title: 'Indexed Lookups via HashMap',
        body: 'Mirrors runtime ArrayList collections with HashMap indexes keyed by attribute prefix (such as "id:1", "code:ber", "name:germany", "number:ar700") and overloaded search*() methods for O(1) lookups.',
      },
      {
        index: '04',
        title: 'Synchronized Background Persistence',
        body: 'Stores domain objects across 16 comma- and semicolon-delimited .txt files (FileWriter / Scanner). A background thread wakes every 30 seconds and acquires a shared lock mutex before running saveData().',
      },
    ],
    codePreview: {
      label: 'Flat-File Persistence Format Sample (.txt)',
      code: `# countries.txt  (id,name,nationality,languageId,cityIds)
0,Germany,German,0,0;1

# flights.txt  (type,id,number,departureAirportId,arrivalAirportId,instanceIds)
Cargo,0,AR678,2,3,0
Commercial,1,AR700,1,3,1

# flightsInstances.txt  (type,id,aircraftId,distanceKm,departure,arrival[,fareIds])
Commercial,1,0,1850.0,2025-12-17T11:30,2025-12-17T14:40,0;1;2

# bookings.txt  (id,reference,flightInstanceId,fareId,seatId,pricePaid)
0,vd4j4jgr,1,0,6,500.0`,
    },
    decisions: [
      {
        index: 'DECISION 01',
        title: 'Flat .txt files over an embedded SQL database',
        body: 'At the time, setting up a database server and JDBC drivers would have slowed down the core Java OOP build. Storing data in 16 plain .txt files with FileWriter and Scanner kept the app self-contained and runnable straight from an IDE.',
        tradeoff: 'No ACID transactions, foreign-key cascades, or query language, and every 30-second auto-save overwrites each file in full.',
      },
      {
        index: 'DECISION 02',
        title: 'Single CardLayout frame with 15 Swing panels',
        body: 'Rendering one panel at a time inside a single JFrame kept window management simple and avoided juggling multiple open frames. IntelliJ Swing UI Designer .form files sped up initial drag-and-drop layouts for each entity screen.',
        tradeoff: 'Each of the 15 panels requires manual listener wiring and table refreshes, and default Swing styling looks dated compared to modern UI toolkits.',
      },
      {
        index: 'DECISION 03',
        title: 'SubmitAction enum to reuse one form for Add and Update',
        body: 'Rather than building separate Create and Edit screens for every entity, each panel reuses one right-hand form. A SubmitAction enum (ADD, UPDATE, NONE) tells the single Submit button whether to create a new record or modify the selected one.',
        tradeoff: 'Form state has to be set and reset explicitly across UI classes, which adds repetitive boilerplate as more screens are added.',
      },
    ],
    challenges: [
      {
        num: '01',
        title: 'Multi-level back navigation across 15 panels',
        body: 'Early builds forced staff back to the main menu whenever leaving an entity editor. Adding a Stack<Object> (previousForms) let every panel push its caller on entry and pop it on Back, restoring the exact previous screen.',
      },
      {
        num: '02',
        title: 'Keeping the UI synchronized after CRUD mutations',
        body: 'Modifying objects inside ArrayList collections did not automatically repaint Swing JTable models or JComboBox dropdowns. Standardizing populateData() across UI classes kept rows, dropdowns, and delete-button states aligned after every change.',
      },
      {
        num: '03',
        title: 'Distinguishing Add vs. Update on shared form panels',
        body: 'Because one edit panel handles both creating and updating records, a single Submit button had no built-in way to know which action to run. Adding the SubmitAction enum (ADD, UPDATE, NONE) made the active mode explicit for validation and saving.',
      },
      {
        num: '04',
        title: 'Dependency order and nested loading from flat files',
        body: 'Without a database resolving joins, objects had to deserialize strictly bottom-up (languages before countries, cities before airports, models before aircraft, cabins and seats before fares and bookings) with guards against malformed input.',
      },
    ],
    nextSteps: [
      {
        num: '01',
        title: 'Migrate persistence from .txt files to PostgreSQL',
        body: 'Replace the 16 flat .txt files with PostgreSQL to get ACID transactions, real foreign-key constraints, cascading deletes, and indexed queries instead of full-file overwrites and in-memory HashMap mirrors.',
      },
      {
        num: '02',
        title: 'Rebuild the UI with JavaFX and move logic to a Spring Boot API',
        body: 'Replace the Swing interface with JavaFX (Scene Builder and custom CSS) for a cleaner desktop UI, and move domain logic behind a Spring Boot REST API instead of running everything inside one local process.',
      },
      {
        num: '03',
        title: 'Consolidate overly fragmented domain classes',
        body: 'Merge redundant standalone classes into a tighter, more cohesive domain model that is easier to navigate and maintain.',
      },
      {
        num: '04',
        title: 'Automate operational state transitions and conflict validation',
        body: 'Automatically update an aircraft currentAirport when a FlightInstance arrives, block double-booking the same Seat, compute CommercialAircraft passengersCapacity dynamically from cabin seats, and enforce valid flight time ranges.',
      },
      {
        num: '05',
        title: 'Add customer-facing authentication and booking workflows',
        body: 'Introduce role-based authentication and a customer interface so passengers can search routes, pick seats, and manage bookings directly instead of relying on staff entry.',
      },
    ],
  },

  'e-commerce-web-application': {
    slug: 'e-commerce-web-application',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'E-Commerce Web Application',
    statusLabel: 'Expanding — Work in Progress',
    hook: 'Bilingual lighting storefront for a real business, pairing a spec-driven MEVN and TypeScript rebuild with a companion ERPNext GitOps repository.',
    tags: ['Vue 3', 'TypeScript', 'Express.js', 'MongoDB Atlas', 'Docker', 'ERPNext'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/e-commerce_web_application',
    repoLabel: 'Storefront Repo',
    secondaryRepoUrl: 'https://github.com/Abdullahmohammadaref/erpnext-v16-gitops',
    secondaryRepoLabel: 'ERPNext GitOps Repo',
    reportUrl: '/assets/projects/e-commerce-web-application/report.pdf',
    screenshots: [
      {
        src: '/assets/projects/e-commerce-web-application/images/storefront-home.jpg',
        alt: 'Bilingual lighting storefront home collection page',
        caption: 'Bilingual storefront collection view with category browsing, search, and Arabic toggle.',
      },
      {
        src: '/assets/projects/e-commerce-web-application/images/admin-inventory.jpg',
        alt: 'Admin console products and multi-warehouse inventory table',
        caption: 'Admin console tracking products, multi-warehouse stock allocations, and VAT-inclusive SAR pricing.',
      },
    ],
    problemParagraphs: [
      'This project started as a small solo storefront with basic product management and a PayPal Sandbox checkout, and it is now being expanded on for a lighting business in Saudi Arabia. Real retail quickly outgrew that first build because lighting fixtures need variable technical specs, Arabic RTL and English LTR browsing, VAT-inclusive pricing, multi-warehouse stock, and guest checkout without forced registration.',
      'The business also requires Saudi-specific integrations for local payments, courier shipping, National Address validation, returns, warranties, and future tax-compliant accounting. Final production API keys are still pending from the providers, so the architecture keeps every external vendor behind replaceable boundaries and separates long-term accounting data planning into ERPNext rather than tying the store to a single paid subscription.',
    ],
    buildParagraphs: [
      'Earlier builds taught me that coding too early causes costly rollbacks, so this rebuild started with full responsive page mockups in Stitch. Connecting those mockups through Stitch MCP alongside written specs and repository rules in GEMINI.md kept AI-assisted implementation aligned with locked requirements. At each milestone, I run a focused review on roughly 10 percent of the output (models, API routes, controllers, and middleware) and fix issues before committing. Frontend Vue views are left for final end-to-end tracing once every API call is wired.',
      'In the storefront backend, 19 strict TypeScript controllers inside backend/src/ run alongside 6 legacy JavaScript catalog controllers under allowJs. Together they handle bilingual Arabic and English data, dynamic category specs, multi-warehouse stock, guest checkout, and isolated tests on an in-memory MongoDB server. Later additions handle payment adapters, shipping APIs, Saudi National Address lookup, 15-day returns, and 5-year warranties against public sandboxes and vendor docs. Those final integration modules stay unreviewed on purpose because target providers may still change once official API access is requested.',
      'When accounting requirements came up, a companion ERPNext v16 GitOps repository was created so heavy business records can eventually live in ERPNext instead of MongoDB. That move keeps the storefront lighter and avoids building accounting from scratch or locking the store into an expensive third-party subscription. The ops repo packages Docker Compose profiles for amd64 and arm64 servers, Traefik v3.8 behind a read-only socket proxy, MariaDB 11.8, Redis, CI security scans, and encrypted backups. It has not been deployed to a cloud server yet, with Azure student credits planned first for non-commercial testing.',
    ],
    diagrams: [
      {
        id: 'ecommerce-architecture',
        title: 'Storefront & Adapter Architecture',
        caption: 'Vue 3 talks to Express controllers spanning legacy JavaScript and strict TypeScript behind swappable adapter interfaces. A separate ERPNext v16 GitOps repository is prepared for future accounting and core-data sync but is not deployed yet.',
      },
      {
        id: 'ecommerce-erd',
        title: 'Entity Relationship Diagram',
        caption: '16 Mongoose models across 15 files with 22 look-across Chen relationships (16 ObjectId refs, 6 logical string refs) and 3 standalone collections.',
      },
    ],
    highlights: [
      {
        index: '01',
        title: 'Design-First and Spec-Driven Workflow',
        body: 'Full responsive pages were prototyped in Stitch and connected via Stitch MCP with GEMINI.md rules before backend migration began, preventing early rework and bounding AI scaffolding to clear milestones.',
      },
      {
        index: '02',
        title: 'Incremental Strict TypeScript Backend',
        body: 'Runs 19 strict TypeScript controllers beside 6 legacy JavaScript controllers, with 16 Mongoose models and 12 Vitest test files on.',
      },
      {
        index: '03',
        title: 'Saudi Retail and Adapter Seams',
        body: 'Isolates Moyasar and pay-at-store payments, OTO and manual shipping, SPL National Address lookup with fallbacks, SMTP email, and initial ZATCA QR invoicing behind interfaces so sandbox vendors swap cleanly later.',
      },
      {
        index: '04',
        title: 'ERPNext v16 GitOps Foundation',
        body: 'Packages ERPNext, Payments, Telephony, Helpdesk, POS Awesome, and Optima ZATCA into immutable GHCR images scanned with Gitleaks, ShellCheck, and Trivy, smoke-installed on MariaDB 11.8, with GPG-encrypted rclone backups (offline private key) and safe migration scripts.',
      },
    ],
    decisions: [
      {
        index: '01',
        title: 'Stitch prototypes and MCP before writing code',
        body: 'Instead of jumping straight into Vue views and Express controllers from rough notes. Earlier attempts ran into repeated rollbacks when requirements shifted mid-build. Locking every responsive page in Stitch first and exposing it through Stitch MCP made backend models and endpoints clear up front.',
        tradeoff: 'More time spent designing screens and writing specs before seeing working backend code.',
      },
      {
        index: '02',
        title: 'Adapter interfaces over hardcoded vendors',
        body: 'Instead of wiring PayPal, Moyasar, OTO, or SPL directly into checkout and order controllers. Merchant and government API approvals take time, and providers can change before launch. Behind PaymentProvider, CarrierProvider, and AddressLookupService interfaces, public sandboxes and manual fallbacks run today without rewriting core order logic.',
        tradeoff: 'Extra abstraction boilerplate, mock adapters, and sandbox mapping code to maintain before live keys arrive.',
      },
      {
        index: '03',
        title: 'Incremental TypeScript inside backend/src/',
        body: 'Instead of pausing features to rewrite the entire legacy JavaScript backend at once. Keeping allowJs enabled lets working catalog controllers keep serving requests while every new model, route, controller, and service enforces strict TypeScript checks. This catches missing optional fields and indexed-access bugs at compile time.',
        tradeoff: 'Legacy JavaScript files and strict TypeScript modules sit side by side until the remaining 6 controllers migrate.',
      },
      {
        index: '04',
        title: 'Open-source ERPNext v16 and GitOps over custom accounting',
        body: 'Instead of building accounting, HR, and full ZATCA tax compliance inside MongoDB or tying the store to a closed SaaS ERP. ERPNext v16 with Optima ZATCA covers accounting, invoicing, and compliance plugins under full control, keeping the storefront backend light. Separating deployment into a provider-agnostic GitOps repo with encrypted backups lets the server move between clouds without manual rebuilding.',
        tradeoff: 'Earlier MongoDB product and category models need to be revisited, plus Docker, backup, and server operations must be maintained.',
      },
    ],
    challenges: [
      {
        num: '01',
        title: 'Unreviewed integration modules waiting on live APIs',
        body: 'Public sandbox APIs and official documentation stand in for the real payment gateway, shipping provider, and Saudi National Address lookup because production credentials are not available yet. Rather than debugging code that could be replaced if a vendor changes, those modules (including 15-day returns and 5-year warranties) stay as working prototypes until final providers are locked in.',
      },
      {
        num: '02',
        title: 'Keeping inherited category specs and ancestor paths consistent',
        body: 'Lighting fixtures vary widely in relevant specs (wattage, IP rating, lumens, cutout diameter), yet MongoDB has no relational foreign keys. Reparenting a subcategory or editing its template can leave descendant records and ancestor arrays stale, which required pre-save hooks, cascading sync helpers, and a shared effective-template resolver.',
      },
      {
        num: '03',
        title: 'Hardening the ERPNext v16 runbook before first deployment',
        body: 'Auditing the initial deployment plan caught several silent bugs: Traefik security labels pointed at the wrong router name, SSH hardening lacked a key-existence lockout check, backup scripts omitted checksum uploads, and restore passed database passwords in host CLI arguments. Each script and Compose overlay was fixed with socket-proxy isolation, flock locking, SHA-256 verification, and failure traps.',
      },
      {
        num: '04',
        title: 'Balancing AI scaffolding speed against manual review depth',
        body: 'Using AI agents against written specs sped up scaffolding across 19 TypeScript controllers and two repositories, yet generated code still hides subtle edge cases in checkout idempotency, webhooks, and refunds. Running a focused 10 percent backend review per milestone catches model and API flaws early, while leaving a documented manual audit backlog before any real money moves.',
      },
    ],
    nextSteps: [
      {
        num: '01',
        title: 'Deploy ERPNext v16 on Azure credits for evaluation',
        body: 'Test the GitOps stack on a free Azure student VM (non-commercial testing only) and verify live backup uploads plus an isolated restore drill with the offline GPG private key before considering Oracle Cloud Pay-As-You-Go or an in-Kingdom host for production.',
      },
      {
        num: '02',
        title: 'Audit payment, shipping, address, and return prototypes once keys arrive',
        body: 'Review idempotency, webhook verification, concurrent last-item stock decrements, refund edge cases, 15-day return flows, and 5-year warranty logic line by line after official vendor access is confirmed.',
      },
      {
        num: '03',
        title: 'Shift core records from MongoDB to ERPNext v16',
        body: 'Revisit existing product, category, return, and warranty models so ERPNext becomes the system of record for accounting and inventory, leaving the Express API focused on storefront browsing, checkout, and webhooks.',
      },
      {
        num: '04',
        title: 'Retire the remaining 6 legacy JavaScript controllers',
        body: 'Move the final catalog, auth, attribute, brand, category, and storefront controllers into strict TypeScript under backend/src/ so the entire backend shares one type contract.',
      },
      {
        num: '05',
        title: 'Spec-aware search and frontend test coverage',
        body: 'Index technical fixture specs, units, and variant SKUs inside catalog search, and add frontend tests covering Arabic RTL and English LTR rendering, variant selection, and checkout flows.',
      },
      {
        num: '06',
        title: 'Replace MongoDB with PostgreSQL after ERPNext migration',
        body: 'Once ERPNext takes over core accounting and inventory, move the remaining storefront records such as inquiries, payments, requests, logs, and metrics to PostgreSQL for stricter consistency and easier querying.',
      },
    ],
  },

  fairshare: {
    slug: 'fairshare',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'FairShare',
    hook: 'Collaborative real-time expense sharing web application built with Vue 3 and Supabase PostgreSQL using Row-Level Security, Realtime WebSockets, and a greedy debt-settlement algorithm.',
    tags: ['Vue 3', 'JavaScript', 'Supabase', 'PostgreSQL', 'RLS', 'Realtime WebSockets'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/FairShare',
    reportUrl: '/assets/projects/fairshare/report.pdf',
    screenshots: [
      { src: '/assets/projects/fairshare/images/landing-page.png', alt: 'FairShare room creation landing page', caption: 'Create a shared room to start tracking group expenses.' },
      { src: '/assets/projects/fairshare/images/expense-dashboard.png', alt: 'FairShare shared expenses and payment plan dashboard', caption: 'Member expenses, item splits, balances, and suggested transfers.' },
    ],
    problemParagraphs: [
      'Shared trips and group expenses quickly turn into tangled webs of uneven splits and manual bank transfers. Tracking who owes whom in spreadsheets breaks down as multiple participants add or edit receipts concurrently.',
      'Built as a solo project, FairShare lets groups join shared rooms through shareable links without creating accounts or logging in. Backed by Supabase live synchronization and deterministic debt simplification, it keeps expenses current across participants and settles balances in fewer transfers.',
    ],
    buildParagraphs: [
      'The frontend uses Vue 3 with local `ref()` and `computed()` reactivity (no Pinia or Redux), communicating directly with Supabase (PostgreSQL, Row-Level Security, database triggers, and Realtime WebSockets). Core settlement logic is covered with Vitest unit tests, while real-time multi-tab syncing is checked manually across concurrent browser views.',
      'The PostgreSQL schema centers on four core tables (`Rooms`, `Members`, `Items`, and `ItemConsumptions`), with database triggers maintaining derived expense state.',
    ],
    diagrams: [
      {
        id: 'fairshare-sync',
        title: 'Realtime Room Sync & Settlement Flow',
        caption: 'Guest browsers connect via shareable links to Supabase Realtime and PostgreSQL while running greedy settlement client-side.',
      },
      {
        id: 'fairshare-erd',
        title: 'Entity Relationship Diagram',
        caption: 'Core Room, Member, Item, and ItemProportions schema with denormalized room_id foreign keys.',
      },
    ],
    highlights: [
      {
        index: '01',
        title: 'PostgreSQL Tables & Triggers',
        body: 'Persists shared expense state across `Rooms`, `Members`, `Items`, and `ItemConsumptions` with automated PostgreSQL triggers.',
      },
      {
        index: '02',
        title: 'Supabase RLS & Shareable Rooms',
        body: 'Runs Supabase Row-Level Security policies around shareable room links so groups collaborate directly without account login flows.',
      },
      {
        index: '03',
        title: 'Supabase Realtime WebSockets',
        body: 'Synchronizes room expense additions and updates across active participants using local Vue 3 ref() and computed() state.',
      },
      {
        index: '04',
        title: 'Greedy Settlement Simplification',
        body: 'Matches the largest debtor against the largest creditor iteratively (O(n log n)) to turn tangled group IOUs into minimal, deterministic transfer instructions.',
      },
    ],
    decisions: [
      {
        index: 'DECISION 01',
        title: 'Shareable room links over mandatory user accounts',
        body: 'Convincing four friends to register and verify emails just to split one dinner bill slows adoption down enough that people fall back to a calculator. Dropping account requirements in favor of unguessable UUID room links lets everyone join immediately from one shared URL.',
        tradeoff: 'Security relies on link secrecy and group trust instead of per-user authentication, and rooms are not tied to persistent user profiles.',
      },
      {
        index: 'DECISION 02',
        title: 'Equal edit privileges over host-only permissions',
        body: 'Making one person gather receipts and type every item turns bill splitting into a bottleneck and hides how totals were calculated. Giving every member in a room full edit access lets each person add or adjust items from their own phone, keeping the math transparent.',
        tradeoff: 'Any participant holding the room link can update or delete shared records, so the design depends on trust among friends like a private group chat.',
      },
      {
        index: 'DECISION 03',
        title: 'Supabase over a self-managed database and backend',
        body: 'Standing up a custom backend server, WebSocket layer, and manual PostgreSQL hosting would have stretched the  timeline past the core problem. Choosing Supabase provided managed PostgreSQL, Realtime channels, Row-Level Security, and UUID generation in one setup so development stayed focused on room syncing and the settlement logic.',
        tradeoff: 'Realtime subscriptions, access policies, and database migrations stay coupled to Supabase conventions rather than an independent self-managed backend.',
      },
      {
        index: 'DECISION 04',
        title: 'Denormalized room_id with triggers over strict normalization',
        body: 'Both Items and ItemConsumptions can reach Rooms through the Members table, so storing room_id on every child row looks redundant under strict normalization. Keeping room_id directly on those tables and populating it through PostgreSQL BEFORE INSERT triggers avoids slow joins and extra JavaScript loops when fetching or filtering room updates.',
        tradeoff: 'The schema repeats a foreign key across three tables and moves part of the insert logic into database triggers.',
      },
    ],
    challenges: [
      {
        num: '01',
        title: 'Replacing sequential room IDs with UUIDs',
        body: 'The first database migration used sequential bigint IDs, which left room URLs easy to guess by incrementing numbers in the address bar. Rebuilding the schema with UUID primary keys, explicit Row-Level Security policies, and a non-negative CHECK constraint on proportion stopped link enumeration and blocked invalid shares at the database layer.',
      },
      {
        num: '02',
        title: 'Keeping the consumption matrix intact on edits',
        body: 'Adding a new member or bill item leaves missing entries in the split table unless corresponding zero-weighted ItemConsumptions rows are created at the same time. Both creation forms fan out those default rows on insert so participants can adjust shares immediately without null-reference errors, while cascading foreign keys remove orphaned records on delete.',
      },
      {
        num: '03',
        title: 'Re-ordering leftover balances across partial settlements',
        body: 'Matching the largest debtor with the largest creditor frequently leaves a partial balance that changes who should be paired next. Handling greater-than, less-than, and equal-balance branches while re-sorting only the array with a remaining balance keeps pairings in order until one side empties, checked with an automated Vitest test on a multi-member split.',
      },


    ],
    nextSteps: [
      {
        num: '01',
        title: 'Optional room passwords',
        body: 'Add optional password protection for shared room links when groups need privacy beyond link possession.',
      },
      {
        num: '02',
        title: 'Settlement confirmation and fee-aware matching',
        body: 'Track sent and received transfer status, and account for transfer fees rather than minimizing transfer count alone.',
      },
      {
        num: '03',
        title: 'Multi-currency rooms and receipt OCR',
        body: 'Add per-item currency conversion and OCR receipt scanning so groups can split bills across currencies and import line items directly from a photo instead of typing them manually.',
      },
      {
        num: '04',
        title: 'User accounts, saved rooms, and spending stats',
        body: 'Add optional accounts so returning users can save past hangout rooms like chat groups and view spending statistics across trips. Link-only guest rooms would stay available for quick one-off splits.',
      },
      {
        num: '05',
        title: 'Guest profile claiming and preferred payment details',
        body: 'Let guests pick or add their name when entering a room, switch profiles if they select the wrong one, and enter preferred payment methods or bank details for receiving transfers.',
      },
      {
        num: '06',
        title: 'In-room group chat',
        body: 'Add lightweight chat inside each room so members can clarify receipts and coordinate transfers without jumping to a separate messaging app.',
      },
    ],
  },

  'netchat-messaging-app': {
    slug: 'netchat-messaging-app',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'NetChat - Real-Time Messaging Application',
    hook: 'Multi-threaded TCP client-server chat app with file transfer and SQLite persistence.',
    tags: ['Python 3.12', 'TCP Sockets', 'Threading', 'SQLite3', 'Tkinter', 'JSON'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/messaging_application',
    videoUrl: 'https://youtu.be/OjKrU9_MJPE',
    reportUrl: '/assets/projects/netchat-messaging-app/report.pdf',
    screenshots: [
      { src: '/assets/projects/netchat-messaging-app/images/contacts-and-chat.png', alt: 'NetChat messaging interface with two users', caption: 'Two clients exchanging messages in the desktop chat interface.' },
      { src: '/assets/projects/netchat-messaging-app/images/file-transfer.png', alt: 'NetChat contacts and file-sharing interface', caption: 'Contact search and shared conversation file history.' },
    ],
    problemParagraphs: [
      'A desktop client-server messaging application enabling real-time text and binary file exchange over a local network. Built from scratch on raw Python TCP sockets without third-party messaging frameworks.',
      'Standard naive socket apps freeze the GUI during blocking I/O, truncate large payloads, and lose message history when clients disconnect.',
    ],
    buildParagraphs: [
      'Built as a solo desktop project, NetChat uses a fixed 64-byte length-prefix framing protocol in UTF-8 so both client and server reliably parse variable-length string commands before reading payloads.',
      'Implemented a custom delimiter (\\x1f) and <DONE> sentinel tags for safe JSON table/contact-list streaming and conflict-free file naming using timestamps.',
    ],
    highlights: [
      { index: '01', title: 'Custom 64-byte header TCP', body: 'Fixed length-prefix framing reliably parses variable-length commands before reading payloads.' },
      { index: '02', title: 'Thread-per-client server', body: 'Dedicated background threads on server and continuous listener thread on client keep Tkinter responsive.' },
      { index: '03', title: 'SQLite3 (Users + Messages)', body: 'Persists accounts and conversation history with sender_id, recipient_id, message_type, and UTC timestamps.' },
      { index: '04', title: '4,096 bytes / packet', body: 'Streams binary file attachments in 4 KB chunks with timestamp-based conflict-free naming.' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Thread-per-client sockets over an async event loop',
        body: 'Spawning one thread per connection kept raw TCP socket handling and blocking SQLite calls simple without pulling in an external messaging framework.',
        tradeoff: 'Thread count scales linearly with connected clients, limiting capacity beyond small local networks.',
      },
      {
        index: '02',
        title: 'Background listener thread over blocking UI reads',
        body: 'Running socket reads off the main Tkinter thread keeps scrolling, chat switching, and file transfers responsive instead of freezing the window during blocking I/O.',
        tradeoff: 'UI updates and active-chat state must coordinate cleanly across threads.',
      },
    ],
    challenges: [
      { num: '01', title: 'Stray file writes across chat switches', body: 'Switching active conversations during incoming transfers risked writing files outside the intended thread folder, so disk writes were scoped explicitly to per-user directories (`{username}_files`) and conversation context.' },
    ],
    nextSteps: [
      { num: '01', title: 'TLS socket wrapping', body: 'Wrap client and server TCP connections with Python `ssl` so credentials, messages, and file transfers stay encrypted on shared LANs.' },
      { num: '02', title: 'Reconnect and history resync', body: 'Handle dropped TCP sockets with retry and SQLite delta sync so clients recover missed messages automatically without manual restarts.' },
    ],
  },

  'password-manager': {
    slug: 'password-manager',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'Secure Password Manager',
    hook: 'Django web vault with Fernet encryption, salted hashing, and 2-minute email 2FA.',
    tags: ['Python 3.12', 'Django 5.2', 'cryptography (Fernet)', 'SQLite3', 'Bootstrap 5', 'SMTP TLS'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/password_manager',
    videoUrl: 'https://youtu.be/rv5W6KZs7-4',
    reportUrl: '/assets/projects/password-manager/report.pdf',
    screenshots: [
      { src: '/assets/projects/password-manager/images/vault-home.png', alt: 'Password Manager home listing saved accounts', caption: 'Vault home with saved account entries and account actions.' },
      { src: '/assets/projects/password-manager/images/registration.png', alt: 'Password Manager registration form', caption: 'Registration form with suggested password generation.' },
    ],
    problemParagraphs: [
      'A security-first Django web application for storing, generating, and retrieving sensitive account credentials in a single encrypted vault.',
      'Password reuse and weak credentials leave users exposed when a single service leaks. Storing raw credentials in a database creates an unacceptable single point of failure.',
    ],
    buildParagraphs: [
      'In this solo Django build, master user passwords are hashed and salted via Django auth framework; saved vault emails and passwords are encrypted as `BinaryField` blobs using `cryptography.Fernet` so they can be decrypted on demand only by the owning user.',
      'Enforced mandatory email-based 2FA for registration activation, login authentication, and password resets using custom PasswordResetTokenGenerator tokens with a strict 120-second expiration (PASSWORD_RESET_TIMEOUT = 120).',
    ],
    highlights: [
      { index: '01', title: 'Symmetric Fernet (AES)', body: 'Encrypts saved vault emails and passwords as BinaryField blobs decrypted only for the owning user.' },
      { index: '02', title: 'Salted hash + Email 2FA', body: 'Mandatory email 2FA links invalidate immediately upon status change or timeout.' },
      { index: '03', title: '120 seconds (2 min)', body: 'Custom PasswordResetTokenGenerator enforces strict 2-minute token expiration.' },
      { index: '04', title: '16-char CSPRNG', body: 'Uses Python secrets module guaranteeing at least one ASCII letter, digit, and special character.' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Reversible Fernet encryption over one-way hashing for vault entries',
        body: 'Master login passwords stay hashed and salted, while saved account logins must decrypt on demand for display, so vault entries use `cryptography.Fernet` inside `BinaryField` columns.',
        tradeoff: 'Vault security relies on protecting the external Fernet key; if that key leaks alongside the database, stored entries can be decrypted.',
      },
      {
        index: '02',
        title: 'Built-in Django CSRF, ORM, and escaping over custom security middleware',
        body: 'Relying on standard Django defenses protected forms against CSRF, SQL injection, and XSS without maintaining custom sanitizers.',
        tradeoff: 'Submitting forms across two open tabs can occasionally trigger a false-positive CSRF check.',
      },
    ],
    challenges: [
      { num: '01', title: 'Cross-tab CSRF token mismatches', body: 'Opening two vault tabs can leave the older tab submitting a stale CSRF token, causing legitimate POST requests to fail with a CSRF rejection.' },
    ],
    nextSteps: [
      { num: '01', title: 'Environment-based secrets and crypto/auth tests', body: 'Move `SECRET_KEY`, the Fernet key, and SMTP credentials into environment variables before HTTPS deployment, and add tests covering 120-second token expiry and encrypted round-trips.' },
      { num: '02', title: 'Authenticator-app TOTP and breach checks', body: 'Supplement email 2FA with TOTP codes and password-breach checks to lower email delivery dependence and flag compromised logins. Browser autofill extensions remain out of scope.' },
    ],
  },

  'telco-churn-analysis': {
    slug: 'telco-churn-analysis',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'Telecom Customer Churn Prediction',
    hook: 'Statistical analysis & logistic regression pipeline optimized for 94.8% recall.',
    tags: ['R', 'Logistic Regression', 'ggplot2', 'Statistical Modeling'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/A_Fully-Fledged_Statistical_Analysis_Report',
    reportUrl: '/assets/projects/telco-churn-analysis/report.pdf',
    screenshots: [
      { src: '/assets/projects/telco-churn-analysis/images/churn-distributions.png', alt: 'Telecom customer churn feature distribution charts', caption: 'Customer churn comparisons across categorical telecom features.' },
      { src: '/assets/projects/telco-churn-analysis/images/correlation-matrix.png', alt: 'Telecom customer churn correlation matrix', caption: 'Correlation matrix across customer, billing, and service variables.' },
    ],
    problemParagraphs: [
      'An end-to-end inferential statistics and binomial logistic regression study on the Kaggle Telco Customer Churn dataset designed to catch at-risk subscribers before they leave.',
      'Acquiring new telecom customers costs more than retaining existing ones. At a default 0.5 classification threshold, the model missed 245 of 556 actual churners (55.9% recall).',
    ],
    buildParagraphs: [
      'This solo statistical study cleans 7,043 records (dropped `customerID` and 11 null `TotalCharges` rows), collapses redundant "No internet/phone service" categories, ordinally encodes `Contract` (0/1/2), standardizes numerical features, and creates a 70/30 train-test split.',
      'Ran Chi-squared tests on all categorical predictors and univariate logistic regressions on continuous predictors (alpha = 0.05). Eliminated severe multicollinearity using Variance Inflation Factor (VIF): dropped MonthlyCharges (GVIF = 28.56) and then TotalCharges (GVIF = 18.85), stabilizing all remaining predictors (tenure GVIF = 2.19).',
    ],
    highlights: [
      { index: '01', title: '7,043 rows x 21 cols', body: '70/30 train-test split (test set n = 2,110) with standardized numerical features.' },
      { index: '02', title: '0.8443', body: 'Multivariate binomial GLM evaluated with ROC/AUC curves via pROC.' },
      { index: '03', title: '94.8% (threshold 0.1)', body: 'Boosted recall from 55.9% to 94.8% (527 TP, 29 FN) to prioritize retention sensitivity.' },
      { index: '04', title: 'Reduced 245 -> 29', body: 'Strongest drivers: Contract (p = 7.3e-257), tenure (p = 8.8e-169), InternetService (p = 5.8e-159), PaymentMethod (p = 1.4e-139).' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Threshold 0.10 over default 0.50',
        body: 'At 0.50: Accuracy 79.5%, Precision 62.3%, Recall 55.9% (TN 1,366, FN 245, FP 188, TP 311). At 0.10: Accuracy 59.2%, Precision 38.8%, Recall 94.8% (TN 722, FN 29, FP 832, TP 527).',
        tradeoff: 'Higher recall produces 832 false positives (38.8% precision).',
      },
      {
        index: '02',
        title: 'Iterative VIF pruning',
        body: 'Dropped MonthlyCharges (GVIF = 28.56) and TotalCharges (GVIF = 18.85) to stabilize tenure GVIF at 2.19.',
        tradeoff: 'Removes raw dollar columns from direct coefficient interpretation.',
      },
    ],
    challenges: [
      { num: '01', title: 'Severe multicollinearity', body: '`MonthlyCharges` (`GVIF = 28.56`) and `TotalCharges` (`GVIF = 18.85`) inflated variance across correlated billing predictors. Iterative pruning removed both columns and stabilized the remaining predictors (`tenure GVIF = 2.19`).' },
    ],
    nextSteps: [
      { num: '01', title: 'Cost-benefit threshold optimization', body: 'Pair predicted churn probabilities with retention offer costs and subscriber LTV to pick the threshold that minimizes expected loss rather than maximizing recall alone.' },
    ],
  },

  'gomoku-ai-agent': {
    slug: 'gomoku-ai-agent',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'Gomoku AI Agent',
    hook: 'Minimax game agent built for the GISMA AI Cup with a strict five-second move limit.',
    tags: ['Python', 'NumPy', 'Multithreading', 'Minimax', 'Alpha-Beta Pruning'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/Gomoku-AI-Agent',
    screenshots: [
      { src: '/assets/projects/gomoku-ai-agent/images/tournament-board.png', alt: 'Gomoku AI Cup tournament board with both agents playing', caption: 'Tournament match board showing moves from both competing agents.' },
    ],
    problemParagraphs: [
      'Gomoku has a large branching factor, but the tournament imposed a strict five-second limit for each move. The agent needed to identify tactical threats quickly without spending too much time evaluating irrelevant board positions.',
    ],
    buildParagraphs: [
      'Built with a teammate for the GISMA University AI Cup during the August 2025 skill sprint, the Python agent plays on a 15 × 15 board where five consecutive stones win. A Flask interface runs the agent against an opponent while the ACE player combines a NumPy board representation, Minimax search, Alpha-Beta pruning, pattern recognition, and multithreaded evaluation to choose moves within the five-second limit.',
    ],
    highlights: [
      { index: '01', title: 'Minimax + Alpha-Beta', body: 'Looks ahead through candidate moves while pruning branches that cannot improve the current choice.' },
      { index: '02', title: '15 × 15 NumPy Board', body: 'Evaluates five-in-a-row patterns on the same 15 × 15 board used by the tournament game.' },
      { index: '03', title: 'Multithreaded Evaluation', body: 'Balances evaluation work against the hard per-move deadline.' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Alpha-Beta Minimax with NumPy over unpruned Minimax and Python loops',
        body: 'Unpruned search explodes on a 15 × 15 board and blows past the five-second tournament clock. Pruning dominated branches and running board evaluations in NumPy arrays cut wasted search time.',
        tradeoff: 'Search depth is still bounded by the strict five-second move clock.',
      },
    ],
    challenges: [
      { num: '01', title: 'Timeouts past the five-second move clock', body: 'Deeper unpruned searches exceeded the per-move tournament limit and risked forfeiting turns. Combining Alpha-Beta pruning, focused candidate pattern checks, and multithreaded NumPy evaluation cut branch work down to finish inside five seconds.' },
    ],
    nextSteps: [
      { num: '01', title: 'Iterative deepening and transposition table', body: 'Add time-bounded iterative deepening and cached board states to reuse repeated search results and avoid wasting compute near the five-second clock.' },
    ],
  },

  'cpu-scheduling-simulator': {
    slug: 'cpu-scheduling-simulator',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'CPU Scheduling Algorithms Simulator',
    hook: 'Interactive Python & Tkinter OS scheduler supporting 5 preemptive & non-preemptive policies.',
    tags: ['Python 3.12', 'Threading', 'Tkinter'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/cpu_scheduling_algorithms',
    videoUrl: 'https://youtu.be/gttFN7C-AtU',
    reportUrl: '/assets/projects/cpu-scheduling-simulator/report.pdf',
    screenshots: [
      { src: '/assets/projects/cpu-scheduling-simulator/images/fcfs-scheduler.png', alt: 'CPU scheduler FCFS process input window', caption: 'FCFS scheduler process editor and simulation controls.' },
      { src: '/assets/projects/cpu-scheduling-simulator/images/sjf-scheduler.png', alt: 'CPU scheduler SJF simulation and process logs', caption: 'SJF scheduling window with process state and queue logs.' },
    ],
    problemParagraphs: [
      'A real-time visual simulator demonstrating how modern single-CPU operating systems multiplex processes across Job, Ready, and Waiting queues.',
      'Textbook scheduling diagrams hide dynamic queue transitions, voluntary I/O waits, and live preemption. Students need to watch processes enter, get preempted, and complete second-by-second.',
    ],
    buildParagraphs: [
      'In this solo desktop simulator, a dual-threaded engine separates the 1-second simulation clock (timer thread) from queue evaluation and state transitions (main thread), using `current_second` vs. `previous_second` guards initialized at `-1` so `t = 0` arrivals are never skipped.',
      'Implemented five policies: First-Come, First-Served (FCFS), non-preemptive Shortest Job First (SJF), preemptive Shortest Remaining Time First (SRTF), non-preemptive Priority Job First (PJF), and preemptive Priority Job First (PJF-P, named PJF_P in code), plus voluntary CPU release to a Waiting queue for simulated I/O bursts.',
    ],
    highlights: [
      { index: '01', title: '5 Scheduling Algorithms', body: 'FCFS; non-preemptive SJF and PJF; preemptive SRTF and PJF-P (PJF_P in code), with voluntary Waiting queue I/O bursts.' },
      { index: '02', title: 'Job, Ready, Waiting', body: 'Explicit queue state tracking with color-coded terminal logs and Tkinter GUI.' },
      { index: '03', title: '5-Process Test Workload', body: 'On the test workload, SRTF finished fastest (`12.0s` avg), followed by `PJF_P` (`12.8s`) and SJF/PJF (`13.4s`), while FCFS trailed (`14.6s`) from the convoy effect.' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Dual-threaded simulation clock over a single-threaded blocking loop',
        body: 'Separating the 1-second timer thread from queue state transitions keeps tick timing predictable without freezing the Tkinter UI during sleep intervals.',
        tradeoff: 'Requires current_second vs previous_second guards initialized at -1.',
      },
    ],
    challenges: [
      { num: '01', title: 'Skipped `t = 0` arrivals and invalid inputs', body: 'Initializing `previous_second` at `0` causes arrivals at `t = 0` to be missed on the first tick, so it must start at `-1`. Input guards also block negative times, empty priorities on PJF/`PJF_P`, and I/O waits triggered after burst completion.' },
    ],
    nextSteps: [
      { num: '01', title: 'Add Round Robin and Gantt chart', body: 'Support time-quantum Round Robin scheduling and visual timeline export so preemption order is inspectable without raw terminal logs.' },
    ],
  },

  'wireshark-smb-diagnostics': {
    slug: 'wireshark-smb-diagnostics',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'SMB Attack Diagnostics & Firewall Recovery',
    hook: 'Wireshark packet capture forensic analysis resolving infinite NetBIOS browser elections.',
    tags: ['Wireshark', 'IPv4 / UDP 138', 'SMB / NetBIOS', 'Firewall Rules'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/Network-Security-Traffic-Analysis',
    reportUrl: '/assets/projects/wireshark-smb-diagnostics/report.pdf',
    screenshots: [
      { src: '/assets/projects/wireshark-smb-diagnostics/images/protocol-hierarchy.png', alt: 'Wireshark protocol hierarchy statistics for SMB traffic', caption: 'Protocol hierarchy showing SMB, NetBIOS, IPv4, and ARP traffic.' },
      { src: '/assets/projects/wireshark-smb-diagnostics/images/packet-capture.png', alt: 'Wireshark packet capture filtered for browser election traffic', caption: 'Filtered browser-election packets between the two affected hosts.' },
    ],
    problemParagraphs: [
      'A solo network forensics lab analyzing the Wireshark `smb-browser-elections.pcapng` capture to diagnose a subnet-wide infinite master browser election loop caused by a misconfigured inbound firewall rule rather than a malicious attack.',
      'Every client on the subnet kept halting normal traffic to participate in continuous master browser elections, degrading network efficiency until the dropped host traffic was isolated.',
    ],
    buildParagraphs: [
      'Inspected Protocol Hierarchy Statistics: out of 223 total Ethernet frames, 207 were IPv4 UDP (42 NetBIOS Name Service, 165 SMB) and the remainder were ARP.',
      'Filtered the first 56 frames by source IPs `192.168.123.1` (client requesting `OBSIDIAN`) and `192.168.123.2` (active master browser announcing `TUMBLEWEED`). Comparing packet directions targeting `192.168.123.1` on UDP port 138 isolated dropped inbound browser replies on the client host.',
    ],
    highlights: [
      { index: '01', title: '223 captured (Ethernet)', body: '207 IPv4 UDP frames (42 NetBIOS Name Service, 165 SMB) plus ARP.' },
      { index: '02', title: '165 (UDP Port 138)', body: 'Isolated unidirectional packet drop between master browser and client.' },
      { index: '03', title: '192.168.123.1', body: 'Blocked inbound UDP/138 traffic caused continuous election restarts.' },
      { index: '04', title: '192.168.123.2', body: 'Active master browser announcing TUMBLEWEED.' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Scoped internal `UDP/138` allow rule over disabling NetBIOS or opening the subnet',
        body: 'Adding an inbound allow rule for internal `UDP/138` on `192.168.123.1` while blocking external `UDP/138` restores browser elections without exposing hosts to outside requests.',
        tradeoff: 'Every host on the subnet needs consistent firewall rules to prevent repeat mismatches.',
      },
    ],
    challenges: [
      { num: '01', title: 'Isolating silent drops inside broadcast noise', body: 'Inside a 223-frame capture dominated by repeated broadcast elections, dropped inbound replies leave no error frames behind. Protocol hierarchy counts and IP filtering had to separate background ARP and NetBIOS Name Service noise before pointing back to host `192.168.123.1`.' },
    ],
    nextSteps: [
      { num: '01', title: 'Automated IDS alert rules', body: 'Flag sudden `UDP/138` broadcast election spikes in real time so a single misconfigured firewall rule is caught before degrading subnet traffic.' },
    ],
  },

  'california-house-pricing-ml': {
    slug: 'california-house-pricing-ml',
    section: 'project',
    breadcrumbParent: 'projects',
    backLabel: 'Back to ~/Projects',
    backHash: '#projects',
    title: 'House Pricing Estimator',
    hook: 'End-to-end California housing regression pipeline with sklearn ColumnTransformer & RandomizedSearchCV.',
    tags: ['Python', 'pandas', 'scikit-learn', 'seaborn', 'matplotlib', 'scipy'],
    repoUrl: 'https://github.com/Abdullahmohammadaref/House-Pricing-Estimator',
    screenshots: [
      { src: '/assets/projects/california-house-pricing-ml/images/residual-histogram.png', alt: 'House pricing model residual histogram', caption: 'Distribution of model prediction errors.' },
      { src: '/assets/projects/california-house-pricing-ml/images/predicted-vs-actual.png', alt: 'Predicted versus actual California house values', caption: 'Predicted and actual median house values across the test set.' },
    ],
    problemParagraphs: [
      'A solo 2025 coursework baseline comparing supervised regression models on the Kaggle California Housing dataset (`housing.csv`) to estimate home values from census features, separate from the dealership Used-Car Price Predictor project.',
      'Manual estimates misprice listings, so the pipeline enforces leakage-free preprocessing, systematic model comparison, and repeatable hyperparameter tuning.',
    ],
    buildParagraphs: [
      'Performed an immediate 80/20 train_test_split (random_state=25) before any exploration to eliminate data leakage. Explored distributions across 16,512 training rows and handled 161 missing total_bedrooms rows cleanly.',
      'Built a scikit-learn ColumnTransformer combining OneHotEncoder (for ocean_proximity) and StandardScaler (for numerical features). Benchmarked LinearRegression, Ridge, SVR, KNeighborsRegressor, and RandomForestRegressor using RandomizedSearchCV. Model comparison runs on the held-out 20% test split using RMSE, MSE, MAE, and R².',
    ],
    highlights: [
      { index: '01', title: 'California Housing (Kaggle)', body: 'housing.csv split 80/20 upfront with random_state=25.' },
      { index: '02', title: '16,512 rows (80/20)', body: 'Handled 161 missing total_bedrooms rows cleanly on the training split.' },
      { index: '03', title: '9 numerical + 1 categorical', body: 'StandardScaler on numerical features and OneHotEncoder on ocean_proximity.' },
      { index: '04', title: 'Linear, Ridge, SVR, KNN, RF', body: 'RandomizedSearchCV tuning with loguniform and randint distributions scored via RMSE, MSE, MAE, and R2.' },
    ],
    decisions: [
      {
        index: '01',
        title: 'Upfront 80/20 split and `ColumnTransformer` over exploring the full dataset first',
        body: 'Splitting before exploration stops test statistics from leaking into scaling, encoding, or null handling.',
        tradeoff: 'Exploratory checks run on a slightly smaller sample (`16,512` rows).',
      },
    ],
    challenges: [
      { num: '01', title: 'Missing values and multi-model tuning overhead', body: 'Handling 161 missing `total_bedrooms` entries inside the training pipeline without touching test statistics required strict transformer order, while running `RandomizedSearchCV` across five model families balanced search coverage against notebook runtime.' },
    ],
    nextSteps: [
      { num: '01', title: 'Gradient boosting comparison', body: 'Benchmark LightGBM and XGBoost on the exact same held-out test split to test whether boosted trees outperform the tuned scikit-learn baselines without adding leakage.' },
    ],
  },
};
