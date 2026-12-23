export interface EngineeringDecision {
  choice: string;
  alternative: string;
  rationale: string;
}

export interface NextImprovement {
  title: string;
  detail: string;
}

export interface PortfolioDetailItem {
  slug: string;
  type: 'experience' | 'project';
  featured?: boolean;
  title: string;
  location?: string;
  date?: string;
  tags: string[];
  hook: string;
  bullets: string[];
  githubUrl: string;
  imageUrl?: string;
  // Detail page case-study fields
  problem: string;
  stakeholderNote?: string;
  architectureFlow: string[];
  solution: string;
  highlights: string[];
  decisions: EngineeringDecision[];
  challenges: string[];
  next: NextImprovement[];
}

export const EXPERIENCES: PortfolioDetailItem[] = [
  {
    slug: 'freelance-software-engineer',
    type: 'experience',
    title: 'Freelance Software Engineer',
    location: 'Berlin, Germany',
    date: '09/2025 – 09/2026',
    tags: ['Django', 'React', 'TypeScript', 'Docker', 'Oracle Cloud', 'CI/CD'],
    hook: 'Rebuilt a dealership’s legacy Microsoft Access setup into a full-stack web platform with contract PDFs, mobile.de API sync, and cloud CI/CD.',
    bullets: [
      'Re-architected a legacy Microsoft Access setup into a modern web platform using Django, React, and TypeScript, consolidating 2,000+ historical vehicle records into a normalized 26-model relational schema.',
      'Implemented secure authorization and 2-factor authentication using one-time tokens. Enhanced user experience with pagination, internationalization, and autosaving forms.',
      'Built an automated financial calculation engine to calculate key financial metrics.',
      'Engineered a server-side PDF generator to dynamically compile 6 automotive contracts.',
      'Integrated the official mobile.de REST API for listing creation, and automated vehicle attribute population.',
      'Configured containerized deployment with Docker Compose on an Oracle Cloud Linux VM, securing traffic with Nginx SSL reverse proxy and automating releases via GitHub Actions CI/CD.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/DriveBase',
    problem:
      'An independent automotive dealership ran its daily inventory, accounting, and contract paperwork on fragmented Microsoft Access spreadsheets. Data entry was slow, numbers drifted across copies, and staff had to manually re-type vehicle details into mobile.de and Word contract templates for every sale.',
    stakeholderNote:
      'Worked directly with non-technical operators to map daily buying/selling workflows, ship usable slices incrementally, and refine forms, pagination, and multilingual labels (de, en, tr, ar) around real desk usage.',
    architectureFlow: [
      'React 19 + TS UI',
      'Django Ninja API',
      'PostgreSQL',
      'mobile.de REST API',
      'ReportLab PDFs',
      'Docker · Nginx · OCI',
    ],
    solution:
      'I replaced the legacy spreadsheets with a containerized Django and React web platform backed by PostgreSQL. The system centralizes vehicle inventory, bank transaction ingestion, exact financial calculations, automated mobile.de listings, and one-click generation of 6 legally compliant German automotive sales PDFs.',
    highlights: [
      'Normalized 26-model relational schema consolidating 2,000+ historical vehicle records and automated bank transaction ingestion.',
      'Financial calculation engine using exact decimal.Decimal arithmetic instead of floating-point numbers to eliminate currency rounding drift.',
      'Server-side ReportLab PDF engine dynamically compiling 6 German legal sales contracts and invoices in seconds.',
      'Production deployment via Docker Compose on an Oracle Cloud Linux VM with Nginx SSL reverse proxy and GitHub Actions CI/CD.',
    ],
    decisions: [
      {
        choice: 'Exact decimal.Decimal in Python & PostgreSQL NUMERIC',
        alternative: 'standard floating-point numbers',
        rationale:
          'Floating-point math introduces silent rounding errors on VAT, margins, and invoice totals. Using Decimal guarantees cent-accurate accounting across contracts and bank reconciliation, at the cost of explicit type conversion in serializers.',
      },
      {
        choice: 'Django Ninja (Pydantic v2) + CSRF session auth',
        alternative: 'DRF + JWT tokens',
        rationale:
          'For a single internal web app, HttpOnly CSRF-protected sessions remove client-side token storage risks, while Pydantic v2 provides strict request validation and automatic OpenAPI typing with less boilerplate than DRF.',
      },
      {
        choice: 'Single Oracle Cloud VM + Docker Compose + Nginx',
        alternative: 'managed Kubernetes or PaaS',
        rationale:
          'Dealership-scale traffic does not justify orchestration overhead or recurring PaaS costs. Compose + Nginx SSL + GitHub Actions delivers predictable uptime, simple backups, and fast rollbacks on a lean budget.',
      },
    ],
    challenges: [
      'Migrating 2,000+ inconsistent historical Access records required writing defensive cleanup and mapping scripts to handle missing dates, duplicate VIN entries, and free-text formatting before enforcing strict database constraints.',
      'Formatting 6 legally compliant German sales PDFs with ReportLab required careful layout positioning so variable-length buyer addresses, equipment lists, and translated terms never overflowed page boundaries.',
      'Syncing vehicle attributes with the external mobile.de REST API meant translating internal enum fields into strict marketplace schemas and surfacing clear validation errors back to non-technical staff.',
    ],
    next: [
      {
        title: 'Automated end-to-end tests on critical money paths',
        detail: 'Add pytest coverage for VAT/margin calculations, bank import deduplication, and PDF generation edge cases before every deploy.',
      },
      {
        title: 'Asynchronous job queue for external sync',
        detail: 'Move mobile.de API calls and heavy batch imports onto a background worker with retry/backoff so slow external responses never tie up web workers.',
      },
      {
        title: 'Structured audit logging & multi-branch scoping',
        detail: 'Track field-level history on contract edits and add tenant/branch keys if the platform expands beyond a single dealership location.',
      },
    ],
  },
];

export const PROJECTS: PortfolioDetailItem[] = [
  // Featured (5)
  {
    slug: 'flow',
    type: 'project',
    featured: true,
    title: 'Flow (codebase mapping tool)',
    date: '04/2026 – 06/2026',
    tags: ['Python', 'React', 'TypeScript', 'Scikit-Learn', 'NetworkX'],
    hook: 'Parses Python codebases statically to map dependencies and classify file roles in an interactive graph.',
    bullets: [
      'Developed a developer onboarding tool that parses and maps architecture across complex Python repositories without executing code.',
      "Traversed 1,500+ source files across 26 open-source projects using Python's ast.NodeVisitor to extract class structures, function calls, and import dependencies.",
      "Modeled dependency networks with NetworkX directed graphs, using Tarjan's Strongly Connected Components to isolate circular imports and PageRank to score structural core files.",
      'Trained a supervised machine learning pipeline on 66 extracted structural features, achieving a 76% macro F1-score with Logistic Regression across 15 architectural file roles.',
      'Built an interactive React and TypeScript visualizer to let developers explore project graphs and component hierarchies in real time.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/flow',
    problem:
      'Joining an unfamiliar Python repository means manually clicking through dozens of imports just to figure out which files are core orchestrators, utilities, tests, or circularly coupled bottlenecks. Running unknown code just to inspect it is also unsafe and slow.',
    architectureFlow: [
      'Python Repo',
      'ast.NodeVisitor Parser',
      'NetworkX Directed Graph',
      'Tarjan SCC + PageRank',
      'Logistic Regression',
      'React + TS Explorer',
    ],
    solution:
      'Flow performs purely static Abstract Syntax Tree traversal to turn Python repositories into directed dependency graphs, computes graph-theory metrics alongside structural code features, classifies each file into one of 15 architectural roles, and renders an interactive React/TypeScript graph explorer.',
    highlights: [
      'Parsed 1,559 source files across 26 open-source Python repositories safely via ast.NodeVisitor with zero untrusted code execution.',
      "Applied Tarjan's Strongly Connected Components to isolate circular imports and PageRank to rank structurally central modules.",
      'Extracted 66 deterministic structural features per file and achieved 76% macro F1-score across 15 architectural file roles.',
      'Built a typed React & TypeScript interactive UI with dynamic search and metadata filtering to trace dependencies live.',
    ],
    decisions: [
      {
        choice: 'Deterministic AST parsing (ast.NodeVisitor)',
        alternative: 'LLM embeddings or runtime tracing',
        rationale:
          'Static AST analysis is safe on untrusted repos, fast, reproducible, and free of API costs or hallucinations. The trade-off is missing dynamic imports constructed at runtime via importlib or getattr.',
      },
      {
        choice: 'Logistic Regression evaluated with macro F1',
        alternative: 'raw accuracy on a black-box model',
        rationale:
          'File roles in real repositories are heavily skewed (many utilities, few entry points). Macro F1 weights every role equally so rare architectural classes cannot hide behind dominant ones, and Logistic Regression stayed interpretable and strong on 66 engineered features.',
      },
      {
        choice: "Tarjan's SCC over naive cycle enumeration",
        alternative: 'brute-force DFS path checks',
        rationale:
          "Tarjan's algorithm runs in linear O(V + E) time and cleanly groups tangled mutual imports into strongly connected components without blowing up on dense graphs.",
      },
    ],
    challenges: [
      'Relative imports, __init__.py re-exports, and aliased imports across 26 differently structured open-source repos initially caused dangling edges and under-connected graphs until import resolution normalized module paths.',
      'Class imbalance across 15 file roles made early models favor common roles like helpers and config modules, forcing class-balanced evaluation and closer inspection of structural features.',
    ],
    next: [
      {
        title: 'Multi-language parsing with Tree-sitter',
        detail: 'Replace the Python-only AST frontend with Tree-sitter grammars so TypeScript, Java, and Go repositories can use the same graph pipeline.',
      },
      {
        title: 'CI diff-mode for circular imports',
        detail: 'Run incremental analysis on pull requests to flag newly introduced Strongly Connected Components before they merge.',
      },
      {
        title: 'Hybrid baseline comparison',
        detail: 'Benchmark lightweight code embeddings alongside the 66 structural features to measure whether semantic signals genuinely beat pure graph structure.',
      },
    ],
  },
  {
    slug: 'ecommerce-web-application',
    type: 'project',
    featured: true,
    title: 'E-commerce Web Application',
    date: '01/2026 – 03/2026',
    tags: ['Vue.js', 'Express.js', 'Node.js', 'MongoDB Atlas', 'Pinia'],
    hook: 'Full-stack MEVN online store with server-verified PayPal checkout, order snapshots, and image upload pipelines.',
    bullets: [
      'Built a full-stack e-commerce platform for a lighting business using the MEVN stack (MongoDB Atlas, Express.js, Vue 3, Node.js).',
      'Developed modular Vue views and components with Vue Router navigation and Pinia for reactive cart and authentication state.',
      'Implemented a secure checkout workflow with the PayPal REST Sandbox API, validating payments server-side before updating inventory.',
      'Architected order schemas with embedded product snapshots in MongoDB, ensuring historical transaction integrity if catalog items change.',
      'Configured media upload pipelines using Multer and Sharp for automatic image resizing, and secured user accounts using Bcrypt password hashing.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/e-commerce_web_application',
    problem:
      'A lighting business needed a responsive online storefront where browsing, cart persistence, image management, and checkout worked reliably end-to-end—without trusting client-side payment confirmations or letting future price edits corrupt old receipts.',
    architectureFlow: [
      'Vue 3 + Pinia SPA',
      'Express REST API',
      'MongoDB Atlas',
      'PayPal Sandbox API',
      'Multer + Sharp',
    ],
    solution:
      'Built a MEVN full-stack store with modular Vue views, Pinia-managed cart and auth state, REST endpoints protected by Bcrypt-backed authentication, server-side PayPal capture verification before inventory updates, and automatic image resizing on upload.',
    highlights: [
      'Responsive Vue 3 storefront with Vue Router navigation and Pinia stores keeping cart and auth state consistent across views.',
      'Server-side PayPal REST Sandbox capture flow ensuring inventory only decrements after backend payment verification.',
      'Embedded immutable product snapshots inside MongoDB order documents to protect historical receipts from catalog edits.',
      'Automated Multer + Sharp upload pipeline resizing product imagery for faster storefront rendering.',
    ],
    decisions: [
      {
        choice: 'Embedded immutable product snapshots in orders',
        alternative: 'referencing product_id only',
        rationale:
          'When a seller later updates a lamp’s price, title, or deletes the SKU, referenced orders silently rewrite history. Snapshotting price and metadata at purchase time preserves accounting accuracy at the small cost of extra document storage.',
      },
      {
        choice: 'Server-side PayPal capture before stock update',
        alternative: 'frontend checkout redirect',
        rationale:
          'Client-side callbacks can be forged or dropped mid-request. Verifying capture status on Express makes payment confirmation the single source of truth for order fulfillment.',
      },
      {
        choice: 'Server-side Sharp resizing on upload',
        alternative: 'serving raw uploaded images',
        rationale:
          'Uncompressed product photos hurt mobile load times. Resizing once during upload trades minimal server CPU for consistently fast browsing across devices.',
      },
    ],
    challenges: [
      'Keeping cart state synchronized between unauthenticated browsing sessions and logged-in checkouts without wiping selected items required clean state-reconciliation logic inside Pinia.',
      'Handling PayPal Sandbox edge cases such as cancelled approvals and delayed network responses taught me to separate pending order creation from verified capture state.',
    ],
    next: [
      {
        title: 'Atomic stock updates & payment idempotency',
        detail: 'Use MongoDB conditional atomic decrements and idempotency keys so concurrent purchases or retried callbacks cannot oversell the last item.',
      },
      {
        title: 'Automated checkout integration tests',
        detail: 'Add repeatable API tests covering invalid stock, auth guards, and simulated PayPal failure paths.',
      },
      {
        title: 'Object storage CDN for product media',
        detail: 'Move processed images from local server disk to S3-compatible storage so deployments remain stateless.',
      },
    ],
  },
  {
    slug: 'used-vehicle-resale-price-predictor',
    type: 'project',
    featured: true,
    title: 'Used Vehicle Resale Price Predictor',
    date: '07/2026 – 09/2026',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'Machine Learning'],
    hook: 'End-to-end regression pipeline predicting used car resale values across 37,800+ listings.',
    bullets: [
      'Built an end-to-end tabular machine learning regression pipeline in Python to analyze vehicle depreciation across 37,800+ automobile listings.',
      'Performed data cleaning, handled missing attributes, encoded categorical features, and filtered collinear variables using correlation matrices.',
      'Constructed an automated transformation pipeline utilizing Scikit-Learn’s ColumnTransformer with OneHotEncoder and StandardScaler.',
      'Trained and tuned multiple regression models with K-Fold cross-validation, explaining 82.8% of variance in resale price trends.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/used_car_price_predictor',
    problem:
      'Used car pricing depends on nonlinear combinations of mileage, age, brand, fuel type, and trim—and raw listing exports are noisy, incomplete, and full of redundant columns that cause naive models to overfit or leak validation data.',
    architectureFlow: [
      '37,800+ Raw Listings',
      'Clean & Collinearity Filter',
      'ColumnTransformer',
      'K-Fold CV Tuning',
      '82.8% R² Score',
    ],
    solution:
      'I built a reproducible Scikit-Learn regression pipeline that cleans 37,800+ listings, imputes missing values, removes strongly collinear predictors using correlation analysis, wraps preprocessing inside a leakage-free ColumnTransformer, and compares tuned regression models via K-Fold cross-validation.',
    highlights: [
      'Cleaned and structured 37,800+ real-world automobile listings, imputing missing attributes and filtering redundant collinear features.',
      'Wrapped OneHotEncoder and StandardScaler inside Scikit-Learn ColumnTransformer to keep transformations reproducible.',
      'Benchmarked multiple regression models with K-Fold cross-validation to avoid lucky single-split scores.',
      'Explained 82.8% of resale price variance (R²) across unseen validation folds.',
    ],
    decisions: [
      {
        choice: 'ColumnTransformer fitted strictly inside CV folds',
        alternative: 'scaling globally before splitting',
        rationale:
          'Fitting scalers or encoders globally leaks validation distribution statistics into training. Encapsulating preprocessing in a pipeline keeps cross-validation scores honest.',
      },
      {
        choice: 'Correlation matrix collinearity pruning',
        alternative: 'feeding all raw numeric columns',
        rationale:
          'Redundant predictors inflate variance and muddy feature interpretation. Filtering them first produced cleaner models and faster tuning cycles.',
      },
    ],
    challenges: [
      'High-cardinality categorical attributes (makes, models, rare trims) and extreme luxury outliers skewed raw error distributions and forced careful encoding plus residual inspection.',
    ],
    next: [
      {
        title: 'Log-target training & euro MAE reporting',
        detail: 'Add MAE/RMSE in currency alongside R² and evaluate log-price targets to stabilize error across budget and luxury tiers.',
      },
      {
        title: 'Serve predictions as a lightweight API',
        detail: 'Wrap the serialized pipeline in a FastAPI endpoint with strict Pydantic input validation for interactive price estimates.',
      },
    ],
  },
  {
    slug: 'fairshare',
    type: 'project',
    featured: true,
    title: 'FairShare (Bill-Splitting Calculator)',
    date: '01/2026 – 03/2026',
    tags: ['Vue.js 3', 'Supabase', 'PostgreSQL', 'Docker', 'Jira'],
    hook: 'Real-time collaborative app that tracks shared expenses and minimizes group debt settlements.',
    bullets: [
      'Engineered a collaborative web app in Vue 3 and Supabase to calculate and settle shared group expenses.',
      'Implemented real-time synchronization using Supabase Realtime channels to broadcast balance updates instantly across connected devices.',
      'Designed a greedy settlement algorithm that pairs the largest debtor with the largest creditor to resolve group debts in the minimum number of transactions.',
      'Structured PostgreSQL schemas with Row-Level Security (RLS) policies and automated triggers to enforce relational data integrity.',
      'Managed development through an Agile framework: created user stories and tracked deliverables on a Jira Kanban board.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/FairShare',
    problem:
      'Group trips and shared apartments quickly tangle into messy webs of overlapping IOUs. Manually figuring out who owes whom wastes time, and stale screens cause double-entries when multiple people log receipts at once.',
    architectureFlow: [
      'Vue 3 SPA',
      'Supabase Realtime WS',
      'PostgreSQL 15 + RLS',
      'SQL Triggers',
      'Greedy Settlement',
    ],
    solution:
      'FairShare pairs a Vue 3 frontend with Supabase PostgreSQL and Realtime WebSockets. Every new expense broadcasts live balance updates across group members, enforces access isolation directly in Postgres via Row-Level Security, and runs a greedy settlement algorithm to reduce repayments to the fewest practical transfers.',
    highlights: [
      'Real-time balance syncing across connected devices using Supabase Realtime WebSocket channels.',
      'Greedy largest-debtor ↔ largest-creditor settlement algorithm reducing tangled group IOUs to minimal transfers.',
      'PostgreSQL 15 schema protected by Row-Level Security (RLS) policies and automated integrity triggers.',
      'Delivered iteratively using Agile user stories and a Jira Kanban board.',
    ],
    decisions: [
      {
        choice: 'PostgreSQL Row-Level Security (RLS) + triggers',
        alternative: 'frontend/API-only checks',
        rationale:
          'Putting access boundaries in Postgres ensures no client can read or mutate another group’s expenses even if a UI query is modified, at the cost of extra care when writing and debugging SQL policies.',
      },
      {
        choice: 'Greedy largest-debtor to largest-creditor matching',
        alternative: 'exact subset search',
        rationale:
          'Exact subset optimization is computationally heavier as group sizes grow. The greedy pairing runs quickly, stays completely deterministic, and yields clean settlements easy for users to understand.',
      },
    ],
    challenges: [
      'Debugging RLS policies alongside Realtime subscriptions required verifying both read policies and trigger side effects so updates appeared immediately for authorized group members without leaking rows.',
    ],
    next: [
      {
        title: 'Integer-cent remainder handling',
        detail: 'Explicitly distribute indivisible remainders (e.g., €100 split 3 ways) deterministically in integer cents so balances always sum to zero.',
      },
      {
        title: 'Automated RLS policy test suite',
        detail: 'Add database-level tests proving non-members cannot read, insert, or settle expenses outside their groups.',
      },
    ],
  },
  {
    slug: 'airline-management-system',
    type: 'project',
    featured: true,
    title: 'Airline Management System',
    date: '10/2025 – 12/2025',
    tags: ['Java 17', 'Swing GUI', 'Concurrency', 'Multithreading'],
    hook: 'Concurrent Java desktop app managing airline operations with thread-safe auto-saving.',
    bullets: [
      'Developed a Desktop application for managing airline operations using Java and Swing GUI framework.',
      'Architected a domain hierarchy across 18+ classes applying composition and polymorphism, using HashMaps for O(1) entity lookups and custom collections for airline resources.',
      'Implemented a Stack data structure to track navigated panels and manage rendered panels for seamless user navigation.',
      'Programmed a feature to securely save data every 30 seconds using multithreading to achieve concurrency, locks to ensure process synchronization, and file input/output to store and load data when requested.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/AirlineManagementSystem',
    problem:
      'Managing flights, bookings, and airline resources in a standalone desktop environment requires clean object modeling, snappy navigation, and crash-resilient saving without relying on an external database server.',
    architectureFlow: [
      'Swing GUI (Stack Nav)',
      '18+ OOP Classes',
      'HashMap O(1) Index',
      'Mutex Lock',
      '30s File I/O Auto-Save',
    ],
    solution:
      'Built a Java 17 and Swing desktop application structured across 18+ OOP classes. HashMaps provide O(1) lookup by ID, a Stack tracks panel navigation history, and a background thread flushes state to disk every 30 seconds behind synchronized mutex locks.',
    highlights: [
      'Domain architecture spanning 18+ classes applying composition, encapsulation, and polymorphism.',
      'HashMap indexing for O(1) entity lookups and a Stack managing multi-panel GUI navigation history.',
      'Background auto-save thread running every 30 seconds guarded by synchronized mutex locks to prevent torn reads/writes.',
      'Self-contained File I/O persistence requiring zero external database setup.',
    ],
    decisions: [
      {
        choice: 'Synchronized mutex locks around File I/O auto-saves',
        alternative: 'unsynchronized timer dumps',
        rationale:
          'Writing collections to disk while the UI thread mutates them causes ConcurrentModificationException or corrupted files. Mutex synchronization guarantees consistent snapshots with negligible lock contention.',
      },
      {
        choice: 'File I/O persistence over an embedded SQL server',
        alternative: 'bundling JDBC + SQL server',
        rationale:
          'For a standalone coursework desktop app, File I/O kept deployment zero-dependency and let me focus directly on Java concurrency and data structures.',
      },
    ],
    challenges: [
      'Coordinating Swing’s event-dispatch thread with the background auto-save worker without freezing the interface required keeping locked critical sections short and focused strictly on serialization.',
    ],
    next: [
      {
        title: 'Atomic temp-file + rename persistence',
        detail: 'Write auto-saves to a temporary file before atomically renaming so a sudden crash mid-flush can never leave a half-written data file.',
      },
      {
        title: 'Migrate storage to SQLite / PostgreSQL',
        detail: 'Move domain entities to a relational database for ACID transactions, indexed search queries, and multi-user access.',
      },
    ],
  },

  // Archive (7)
  {
    slug: 'house-pricing-estimator',
    type: 'project',
    featured: false,
    title: 'House Pricing Estimator',
    date: '07/2025 – 09/2025',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
    hook: 'Regression pipeline estimating housing prices with tuned Random Forest models.',
    bullets: [
      'Built an end-to-end machine learning regression analysis pipeline in Python to estimate housing prices with high accuracy, utilizing Pandas library for transforming and cleaning data, and NumPy, Seaborn, and Matplotlib for data exploration and plotting.',
      'Engineered features using Scikit-Learn’s ColumnTransformer with OneHotEncoder and StandardScaler to optimize numerical and categorical data efficiently.',
      'Optimized models with hyperparameter tuning using RandomizedSearchCV and K-fold cross-validation to ensure reliable results.',
      'Achieved a high R2 score using Random Forest Regressor model, explaining 83.1% of factors that affect housing prices.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/House-Pricing-Estimator',
    problem:
      'Estimating residential prices from mixed numeric and categorical features requires disciplined preprocessing and hyperparameter tuning so tree models generalize rather than memorize training neighborhoods.',
    architectureFlow: [
      'Housing CSV',
      'EDA (Seaborn)',
      'ColumnTransformer',
      'RandomizedSearchCV',
      'Random Forest (83.1% R²)',
    ],
    solution:
      'Built an earlier regression foundation in Python using Pandas, Matplotlib/Seaborn for exploration, ColumnTransformer for preprocessing, and RandomizedSearchCV with K-Fold cross-validation to tune a Random Forest Regressor to 83.1% R².',
    highlights: [
      'End-to-end EDA, cleaning, and visualization using Pandas, NumPy, Seaborn, and Matplotlib.',
      'Preprocessing encapsulated in ColumnTransformer with OneHotEncoder and StandardScaler.',
      'Hyperparameter tuning with RandomizedSearchCV + K-Fold CV reaching 83.1% R².',
    ],
    decisions: [
      {
        choice: 'RandomizedSearchCV over exhaustive GridSearchCV',
        alternative: 'full Cartesian hyperparameter grid',
        rationale:
          'Random sampling covers a wider range of tree depth and estimator settings in a fraction of the runtime, making iterative experimentation faster on a laptop.',
      },
    ],
    challenges: [
      'Balancing tree depth against overfitting on high-price outliers while keeping cross-validation runtime manageable.',
    ],
    next: [
      {
        title: 'Compare against Gradient Boosting baselines',
        detail: 'Benchmark LightGBM or XGBoost on the exact same CV folds and report dollar/euro MAE alongside R².',
      },
    ],
  },
  {
    slug: 'telecom-customer-churn-prediction',
    type: 'project',
    featured: false,
    title: 'Telecom Customer Churn Prediction',
    date: '07/2025 – 09/2025',
    tags: ['R', 'Logistic Regression', 'ggplot2', 'Statistical Modeling'],
    hook: 'Statistical study in R identifying telecom churn drivers at 94.7% recall.',
    bullets: [
      'Conducted an inferential statistical study in R to identify churn drivers and evaluate subscriber retention patterns.',
      'Visualized distributions and inter-variable relationships using ggplot2 and ggcorrplot, applying feature normalization to handle outliers.',
      'Formulated hypotheses tested with Chi-Squared tests for categorical features and Binomial Logistic Regression for continuous variables.',
      'Diagnosed and eliminated multicollinearity using Variance Inflation Factors (VIF), utilized ROC curve and AUC metrics to tune classification thresholds and achieve 94.7% recall on at-risk churners.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/A_Fully-Fledged_Statistical_Analysis_Report',
    problem:
      'In telecom retention, missing a subscriber about to cancel (a false negative) is far more expensive than sending an extra retention offer (a false positive)—so a default 0.50 accuracy threshold misses the real business goal.',
    architectureFlow: [
      'Subscriber Data',
      'ggplot2 EDA',
      'Chi-Squared + VIF',
      'Logistic Regression',
      'ROC (94.7% Recall)',
    ],
    solution:
      'Conducted an inferential study in R combining hypothesis testing (Chi-Squared), multicollinearity pruning (VIF), Binomial Logistic Regression, and ROC/AUC threshold tuning to catch 94.7% of at-risk churners.',
    highlights: [
      'Exploratory plots with ggplot2 and ggcorrplot guiding outlier normalization.',
      'Chi-Squared tests and Variance Inflation Factors (VIF) eliminating multicollinear predictors.',
      'ROC/AUC-guided threshold tuning reaching 94.7% recall on churners.',
    ],
    decisions: [
      {
        choice: 'Threshold tuning for recall over default 0.50 cutoff',
        alternative: 'raw classification accuracy',
        rationale:
          'Retention teams prefer catching almost every departing customer even if precision dips slightly, making recall the right optimization target.',
      },
    ],
    challenges: [
      'Resolving collinear tenure and billing variables identified by VIF without discarding interpretable business drivers.',
    ],
    next: [
      {
        title: 'Cost-benefit precision-recall simulation',
        detail: 'Assign realistic retention-offer costs and customer lifetime value to pick the exact profit-maximizing threshold.',
      },
    ],
  },
  {
    slug: 'gomoku-ai-agent',
    type: 'project',
    featured: false,
    title: 'Gomoku AI Agent',
    date: '08/2025 – 08/2025',
    tags: ['Python', 'NumPy', 'Multithreading', 'Minimax', 'Alpha-Beta Pruning'],
    hook: 'Fast Minimax game agent built for the GISMA AI Cup under 5-second move limits.',
    bullets: [
      'Built a Gomoku AI agent in Python alongside a colleague as part of GISMA University AI Cup tournament during August 2025 skill sprint week.',
      'Implemented Minimax algorithm and utilized Alpha-Beta Pruning to optimize decision-making speed. leveraged NumPy and multithreading balance between accuracy and execution under strict 5-second time constraint.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/Gomoku-AI-Agent',
    problem:
      'Gomoku has a massive branching factor—searching deep enough to block four-in-a-row threats while finishing every move inside a hard 5-second tournament clock leaves zero room for slow Python loops.',
    architectureFlow: [
      'Board State (NumPy)',
      'Candidate Pruning',
      'Minimax + Alpha-Beta',
      'Threaded Eval',
      '< 5s Move Output',
    ],
    solution:
      'Built a competitive Python agent with a teammate for the GISMA AI Cup, combining NumPy board representations, Minimax with Alpha-Beta pruning, and multithreading to play tactical moves reliably under the 5-second limit.',
    highlights: [
      'Built in a time-boxed 2-person sprint for the GISMA University AI Cup tournament.',
      'Minimax search accelerated with Alpha-Beta pruning and NumPy array operations.',
      'Multithreaded evaluation tuned to respect the strict 5-second per-move clock.',
    ],
    decisions: [
      {
        choice: 'Alpha-Beta pruning + NumPy vectorization',
        alternative: 'pure Python recursive Minimax',
        rationale:
          'Cutting dead branches and replacing nested board scans with NumPy arrays bought critical search depth inside the 5-second constraint.',
      },
    ],
    challenges: [
      'Tuning heuristic weights for open-three and forced-four patterns so the agent stayed defensive under tight time cutoffs.',
    ],
    next: [
      {
        title: 'Iterative deepening + transposition table',
        detail: 'Add Zobrist hashing and time-bounded iterative deepening so the agent can always return the best complete depth seen so far.',
      },
    ],
  },
  {
    slug: 'cpu-scheduling-algorithms-simulator',
    type: 'project',
    featured: false,
    title: 'CPU Scheduling Algorithms Simulator',
    date: '04/2025 – 06/2025',
    tags: ['Python', 'Multithreading', 'Data Structures', 'Tkinter GUI'],
    hook: 'Multithreaded desktop simulator visualizing FCFS, SJF, and priority CPU scheduling.',
    bullets: [
      'Simulated CPU scheduling in python with multithreading concurrency, synchronization, a GUI, and real-time terminal tracking to visualize modern process allocation and task execution.',
      'Implemented fundamental scheduling algorithms like First-Come-First-Serve, Shortest Job First, and Preemptive and Non—Preemptive priority scheduling by utilizing three Queue data structures including job, waiting, and ready queues, evaluated algorithms based on average processes completion time.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/cpu_scheduling_algorithms',
    problem:
      'Operating-system scheduling algorithms look simple on paper, but seeing how processes actually move between job, ready, and waiting queues makes starvation and preemption trade-offs immediately obvious.',
    architectureFlow: [
      'Job Queue',
      'Ready Queue',
      'Waiting Queue',
      'FCFS / SJF / Priority',
      'Tkinter + Terminal',
    ],
    solution:
      'Implemented a multithreaded Python simulator modeling job, ready, and waiting queues with thread synchronization, supporting FCFS, SJF, Preemptive Priority, and Non-Preemptive Priority scheduling alongside live GUI and terminal tracking.',
    highlights: [
      'Three distinct synchronized queues: job, ready, and waiting.',
      'Implements FCFS, SJF, Preemptive Priority, and Non-Preemptive Priority.',
      'Compares policies using average process completion time with live GUI + terminal output.',
    ],
    decisions: [
      {
        choice: 'Explicit 3-queue separation',
        alternative: 'single mutable process list',
        rationale:
          'Separating job, ready, and waiting queues mirrors real OS state transitions and keeps each scheduler policy easy to trace and debug.',
      },
    ],
    challenges: [
      'Preventing race conditions between simulated process updates and Tkinter UI refreshes.',
    ],
    next: [
      {
        title: 'Add Round Robin & Gantt timeline export',
        detail: 'Add time-quantum Round Robin scheduling and render an interactive Gantt chart comparing average waiting and turnaround times.',
      },
    ],
  },
  {
    slug: 'messaging-application',
    type: 'project',
    featured: false,
    title: 'Messaging Application',
    date: '04/2025 – 06/2025',
    tags: ['Python', 'SQLite3', 'TCP Sockets', 'Multithreading', 'Tkinter'],
    hook: 'LAN client-server chat app for real-time text and file transfers over TCP.',
    bullets: [
      'Built a real-time client-server messaging application using Python, leveraging Tkinter library to provide a GUI that enables devices to send text and file messages over a local network.',
      'Implemented reliable data transmission using TCP sockets, designing a communication protocol to exchange UTF-8 encoded strings and JSON data.',
      'Integrated an SQLite3 database to handle storing messages, user authentication, and contact lists, programming File I/O to store constructed file chunks in contact-named directories.',
      'Utilized multithreading in both client and server so they can continuously send and receive requests without freezing the GUI.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/messaging_application',
    problem:
      'Building chat and file transfer directly on raw TCP sockets (without HTTP or WebSocket frameworks) requires designing framing, persistence, and non-blocking I/O so the GUI stays responsive.',
    architectureFlow: [
      'Tkinter Client',
      'TCP Socket (JSON)',
      'Threaded Server',
      'SQLite3 History',
      'Chunked File I/O',
    ],
    solution:
      'Created a LAN client-server chat app in Python using raw TCP sockets with a custom UTF-8/JSON message format, chunked file transfer storage organized by contact, SQLite3 persistence for auth and history, and multithreading on both client and server.',
    highlights: [
      'Custom UTF-8 and JSON application protocol running directly over TCP sockets.',
      'SQLite3 storage for user authentication, contacts, and persistent message history.',
      'Chunked File I/O reconstructing received files inside contact-named directories.',
      'Threaded client and server loops preventing Tkinter GUI freezes during network I/O.',
    ],
    decisions: [
      {
        choice: 'TCP sockets over UDP',
        alternative: 'connectionless UDP datagrams',
        rationale:
          'Chat messages and multi-chunk files cannot afford dropped or out-of-order packets; TCP guarantees reliable ordered delivery out of the box.',
      },
    ],
    challenges: [
      'Handling concurrent socket reads alongside Tkinter’s main loop without locking up message rendering or truncating larger file chunks.',
    ],
    next: [
      {
        title: 'TLS encryption & length-prefixed framing',
        detail: 'Wrap sockets in Python ssl/TLS and add explicit 4-byte length prefixes to make message boundaries bulletproof under high load.',
      },
    ],
  },
  {
    slug: 'network-security-traffic-analysis',
    type: 'project',
    featured: false,
    title: 'Network Security & Traffic Analysis',
    date: '04/2025 – 06/2025',
    tags: ['Wireshark', 'Network Protocols', 'Firewalls', 'Traffic Analysis'],
    hook: 'Wireshark packet investigation identifying an SMB attack and hardening firewall rules.',
    bullets: [
      'Conducted a thorough network packets investigation and analysis using Wireshark to filter specific IPs and ports in order to identify and fix network latency issues.',
      'Detected an SMB attack on a client that altered local firewall setting to block UDP port 138, resulting in an infinite loop of master browser elections and stopping other clients’ network operations repeatedly.',
      'Restored network efficiency by creating firewall rules with PERMIT configurations on attacked client to restore changes of the SMB attack and DROP policies on all clients to prevent external requests that can pose similar risks.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/Network-Security-Traffic-Analysis',
    problem:
      'Repeated local-network latency spikes were disrupting normal client communication, with no obvious surface-level application error explaining the slowdown.',
    architectureFlow: [
      'Latency Symptom',
      'Wireshark Filters',
      'SMB / UDP 138 Loop',
      'PERMIT Restore',
      'DROP External Policy',
    ],
    solution:
      'Used Wireshark to filter suspicious traffic by IP and port, traced the slowdown to an SMB attack blocking UDP port 138 and triggering an infinite loop of master browser elections, restored client connectivity with PERMIT rules, and applied DROP policies across clients to block similar external requests.',
    highlights: [
      'Packet-level diagnosis isolating anomalous UDP port 138 blocks causing repeated master browser election storms.',
      'Targeted PERMIT firewall recovery restoring normal SMB operations on the affected host.',
      'Preventative DROP policies rolled out across clients to block unauthorized external requests.',
    ],
    decisions: [
      {
        choice: 'Targeted PERMIT restore + network-wide DROP policy',
        alternative: 'disabling local firewalls',
        rationale:
          'Turning firewalls off hides symptoms while widening the attack surface. Explicit allow/deny rules fixed the loop and hardened every client at the same time.',
      },
    ],
    challenges: [
      'Sifting noisy broadcast traffic inside Wireshark captures to isolate the exact port-level rule change driving the election loop.',
    ],
    next: [
      {
        title: 'Automated IDS alert signatures',
        detail: 'Convert the election-storm signature into an automated Suricata/Snort rule to catch anomalous UDP 138 spikes in real time.',
      },
    ],
  },
  {
    slug: 'password-manager',
    type: 'project',
    featured: false,
    title: 'Password Manager',
    date: '04/2025 – 06/2025',
    tags: ['Python', 'Django', 'SQLite3', 'Cryptography', 'Web Security'],
    hook: 'Django credential vault with encryption, salted hashing, and email 2FA.',
    bullets: [
      'Programmed password manager web application using Django framework, allowing users to securely store, generate, edit and view their account credentials.',
      'Implemented data protection by hashing and salting master passwords and encrypting stored credentials using Cryptography library.',
      'Developed secure authentication system using e-mail Two-Factor Authentication (2FA), and temporary tokens.',
      'Protected from web attacks by utilizing Django’s Object-Relational Mapping (ORM) to prevent SQL injections, token validation to block CSRF attacks, and auto-escaping to stop XSS threats.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/password_manager',
    problem:
      'Reusing weak passwords across services exposes users to credential stuffing. Storing them in plaintext is worse—a usable vault needs strong encryption at rest, multi-factor login, and solid web-attack defenses.',
    architectureFlow: [
      'Django Views',
      'Email 2FA Token',
      'Salted Master Hash',
      'Cryptography Vault',
      'ORM / CSRF / XSS',
    ],
    solution:
      'Built a Django credential vault supporting secure generation, storage, editing, and viewing of account passwords, protected by salted master-password hashing, encrypted stored entries, email 2FA with temporary tokens, and Django ORM/CSRF/XSS protections.',
    highlights: [
      'Encrypted stored credentials at rest using Python’s Cryptography library alongside salted master-password hashing.',
      'Email-based Two-Factor Authentication (2FA) using time-limited temporary tokens.',
      'SQLi, CSRF, and XSS protections enforced through Django ORM, CSRF token validation, and template auto-escaping.',
    ],
    decisions: [
      {
        choice: 'Django built-in security stack (ORM, CSRF, auto-escape)',
        alternative: 'raw SQL and custom forms',
        rationale:
          'Battle-tested framework defaults dramatically reduce accidental injection and XSS bugs in a security-sensitive app.',
      },
    ],
    challenges: [
      'Designing the temporary token expiration flow for email 2FA so codes invalidated cleanly after use or timeout.',
    ],
    next: [
      {
        title: 'Key rotation & Argon2id/PBKDF2 hardening',
        detail: 'Add zero-knowledge client-side key derivation and versioned encryption keys so vaults can rotate keys seamlessly.',
      },
    ],
  },
];

export function findItemByRoute(hash: string): PortfolioDetailItem | null {
  if (hash.startsWith('#/experience/')) {
    const slug = hash.replace('#/experience/', '').trim();
    return EXPERIENCES.find((item) => item.slug === slug) ?? null;
  }
  if (hash.startsWith('#/project/')) {
    const slug = hash.replace('#/project/', '').trim();
    return PROJECTS.find((item) => item.slug === slug) ?? null;
  }
  return null;
}
