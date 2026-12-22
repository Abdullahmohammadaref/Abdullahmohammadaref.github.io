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
  },
];

export const PROJECTS: PortfolioDetailItem[] = [
  // Featured (5)
  {
    slug: 'flow',
    type: 'project',
    featured: true,
    title: 'Flow (codebase mapping tool)',
    // date: '04/2026 – 06/2026',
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
  },
  {
    slug: 'ecommerce-web-application',
    type: 'project',
    featured: true,
    title: 'E-commerce Web Application',
    // date: '01/2026 – 03/2026',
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
  },
  {
    slug: 'used-vehicle-resale-price-predictor',
    type: 'project',
    featured: true,
    title: 'Used Vehicle Resale Price Predictor',
    // date: '07/2026 – 09/2026',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'Machine Learning'],
    hook: 'End-to-end regression pipeline predicting used car resale values across 37,800+ listings.',
    bullets: [
      'Built an end-to-end tabular machine learning regression pipeline in Python to analyze vehicle depreciation across 37,800+ automobile listings.',
      'Performed data cleaning, handled missing attributes, encoded categorical features, and filtered collinear variables using correlation matrices.',
      'Constructed an automated transformation pipeline utilizing Scikit-Learn’s ColumnTransformer with OneHotEncoder and StandardScaler.',
      'Trained and tuned multiple regression models with K-Fold cross-validation, explaining 82.8% of variance in resale price trends.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/used_car_price_predictor',
  },
  {
    slug: 'fairshare',
    type: 'project',
    featured: true,
    title: 'FairShare (Bill-Splitting Calculator)',
    // date: '01/2026 – 03/2026',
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
  },
  {
    slug: 'airline-management-system',
    type: 'project',
    featured: true,
    title: 'Airline Management System',
    // date: '10/2025 – 12/2025',
    tags: ['Java 17', 'Swing GUI', 'Concurrency', 'Multithreading'],
    hook: 'Concurrent Java desktop app managing airline operations with thread-safe auto-saving.',
    bullets: [
      'Developed a Desktop application for managing airline operations using Java and Swing GUI framework.',
      'Architected a domain hierarchy across 18+ classes applying composition and polymorphism, using HashMaps for O(1) entity lookups and custom collections for airline resources.',
      'Implemented a Stack data structure to track navigated panels and manage rendered panels for seamless user navigation.',
      'Programmed a feature to securely save data every 30 seconds using multithreading to achieve concurrency, locks to ensure process synchronization, and file input/output to store and load data when requested.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/AirlineManagementSystem',
  },

  // Archive (7)
  {
    slug: 'house-pricing-estimator',
    type: 'project',
    featured: false,
    title: 'House Pricing Estimator',
    // date: '07/2025 – 09/2025',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
    hook: 'Regression pipeline estimating housing prices with tuned Random Forest models.',
    bullets: [
      'Built an end-to-end machine learning regression analysis pipeline in Python to estimate housing prices with high accuracy, utilizing Pandas library for transforming and cleaning data, and NumPy, Seaborn, and Matplotlib for data exploration and plotting.',
      'Engineered features using Scikit-Learn’s ColumnTransformer with OneHotEncoder and StandardScaler to optimize numerical and categorical data efficiently.',
      'Optimized models with hyperparameter tuning using RandomizedSearchCV and K-fold cross-validation to ensure reliable results.',
      'Achieved a high R2 score using Random Forest Regressor model, explaining 83.1% of factors that affect housing prices.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/House-Pricing-Estimator',
  },
  {
    slug: 'telecom-customer-churn-prediction',
    type: 'project',
    featured: false,
    title: 'Telecom Customer Churn Prediction',
    // date: '07/2025 – 09/2025',
    tags: ['R', 'Logistic Regression', 'ggplot2', 'Statistical Modeling'],
    hook: 'Statistical study in R identifying telecom churn drivers at 94.7% recall.',
    bullets: [
      'Conducted an inferential statistical study in R to identify churn drivers and evaluate subscriber retention patterns.',
      'Visualized distributions and inter-variable relationships using ggplot2 and ggcorrplot, applying feature normalization to handle outliers.',
      'Formulated hypotheses tested with Chi-Squared tests for categorical features and Binomial Logistic Regression for continuous variables.',
      'Diagnosed and eliminated multicollinearity using Variance Inflation Factors (VIF), utilized ROC curve and AUC metrics to tune classification thresholds and achieve 94.7% recall on at-risk churners.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/A_Fully-Fledged_Statistical_Analysis_Report',
  },
  {
    slug: 'gomoku-ai-agent',
    type: 'project',
    featured: false,
    title: 'Gomoku AI Agent',
    // date: '08/2025 – 08/2025',
    tags: ['Python', 'NumPy', 'Multithreading', 'Minimax', 'Alpha-Beta Pruning'],
    hook: 'Fast Minimax game agent built for the GISMA AI Cup under 5-second move limits.',
    bullets: [
      'Built a Gomoku AI agent in Python alongside a colleague as part of GISMA University AI Cup tournament during August 2025 skill sprint week.',
      'Implemented Minimax algorithm and utilized Alpha-Beta Pruning to optimize decision-making speed. leveraged NumPy and multithreading balance between accuracy and execution under strict 5-second time constraint.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/Gomoku-AI-Agent',
  },
  {
    slug: 'cpu-scheduling-algorithms-simulator',
    type: 'project',
    featured: false,
    title: 'CPU Scheduling Algorithms Simulator',
    // date: '04/2025 – 06/2025',
    tags: ['Python', 'Multithreading', 'Data Structures', 'Tkinter GUI'],
    hook: 'Multithreaded desktop simulator visualizing FCFS, SJF, and priority CPU scheduling.',
    bullets: [
      'Simulated CPU scheduling in python with multithreading concurrency, synchronization, a GUI, and real-time terminal tracking to visualize modern process allocation and task execution.',
      'Implemented fundamental scheduling algorithms like First-Come-First-Serve, Shortest Job First, and Preemptive and Non—Preemptive priority scheduling by utilizing three Queue data structures including job, waiting, and ready queues, evaluated algorithms based on average processes completion time.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/cpu_scheduling_algorithms',
  },
  {
    slug: 'messaging-application',
    type: 'project',
    featured: false,
    title: 'Messaging Application',
    // date: '04/2025 – 06/2025',
    tags: ['Python', 'SQLite3', 'TCP Sockets', 'Multithreading', 'Tkinter'],
    hook: 'LAN client-server chat app for real-time text and file transfers over TCP.',
    bullets: [
      'Built a real-time client-server messaging application using Python, leveraging Tkinter library to provide a GUI that enables devices to send text and file messages over a local network.',
      'Implemented reliable data transmission using TCP sockets, designing a communication protocol to exchange UTF-8 encoded strings and JSON data.',
      'Integrated an SQLite3 database to handle storing messages, user authentication, and contact lists, programming File I/O to store constructed file chunks in contact-named directories.',
      'Utilized multithreading in both client and server so they can continuously send and receive requests without freezing the GUI.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/messaging_application',
  },
  {
    slug: 'network-security-traffic-analysis',
    type: 'project',
    featured: false,
    title: 'Network Security & Traffic Analysis',
    // date: '04/2025 – 06/2025',
    tags: ['Wireshark', 'Network Protocols', 'Firewalls', 'Traffic Analysis'],
    hook: 'Wireshark packet investigation identifying an SMB attack and hardening firewall rules.',
    bullets: [
      'Conducted a thorough network packets investigation and analysis using Wireshark to filter specific IPs and ports in order to identify and fix network latency issues.',
      'Detected an SMB attack on a client that altered local firewall setting to block UDP port 138, resulting in an infinite loop of master browser elections and stopping other clients’ network operations repeatedly.',
      'Restored network efficiency by creating firewall rules with PERMIT configurations on attacked client to restore changes of the SMB attack and DROP policies on all clients to prevent external requests that can pose similar risks.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/Network-Security-Traffic-Analysis',
  },
  {
    slug: 'password-manager',
    type: 'project',
    featured: false,
    title: 'Password Manager',
    // date: '04/2025 – 06/2025',
    tags: ['Python', 'Django', 'SQLite3', 'Cryptography', 'Web Security'],
    hook: 'Django credential vault with encryption, salted hashing, and email 2FA.',
    bullets: [
      'Programmed password manager web application using Django framework, allowing users to securely store, generate, edit and view their account credentials.',
      'Implemented data protection by hashing and salting master passwords and encrypting stored credentials using Cryptography library.',
      'Developed secure authentication system using e-mail Two-Factor Authentication (2FA), and temporary tokens.',
      'Protected from web attacks by utilizing Django’s Object-Relational Mapping (ORM) to prevent SQL injections, token validation to block CSRF attacks, and auto-escaping to stop XSS threats.',
    ],
    githubUrl: 'https://github.com/Abdullahmohammadaref/password_manager',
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
