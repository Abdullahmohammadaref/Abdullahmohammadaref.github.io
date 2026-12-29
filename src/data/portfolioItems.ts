export interface PortfolioCardItem {
  slug: string;
  title: string;
  hook: string;
  tags: string[];
  imageUrl: string;
  featured?: boolean;
  date?: string;
  location?: string;
}

export const EXPERIENCES: PortfolioCardItem[] = [
  {
    slug: 'drivebase',
    title: 'Freelance Software Engineer: DriveBase',
    imageUrl: '/assets/projects/drivebase/images/vehicle-list.png',
    location: 'Berlin, Germany',
    date: '09/2025 – 09/2026',
    tags: ['Django', 'Django Ninja', 'PostgreSQL', 'React', 'TypeScript', 'mobile.de API'],
    hook: 'Legacy Microsoft Access spreadsheets held back daily dealership work, so I rebuilt the setup as a containerized Django, React, and TypeScript saas platform for 2,000+ vehicle records.',
  },
];

export const PROJECTS: PortfolioCardItem[] = [
  {
    slug: 'code-chat',
    featured: true,
    title: 'Code Chat',
    imageUrl: '/assets/projects/code-chat/images/chat-home.png',
    tags: ['AWS Lambda', 'Amazon Bedrock', 'S3', 'IAM', 'CloudWatch', 'LLMs'],
    hook: 'Reading unfamiliar codebases slows debugging down. This serverless AWS assistant traces flows, generates diagrams, and spots bugs through Q&A.',
  },
  {
    slug: 'flow',
    featured: true,
    title: 'Flow (codebase mapping tool)',
    imageUrl: '/assets/projects/flow/images/dependency-graph.png',
    tags: ['Python', 'Flask', 'NetworkX', 'Scikit-Learn', 'React', 'TypeScript'],
    hook: 'Large Python repositories are hard to follow file by file. Flow maps dependency graphs and predicts module roles using static analysis.',
  },
  {
    slug: 'e-commerce-web-application',
    featured: true,
    title: 'E-Commerce Web Application',
    imageUrl: '/assets/projects/e-commerce-web-application/images/storefront-home.jpg',
    date: '01/2026 – 03/2026',
    tags: ['Vue 3', 'TypeScript', 'Express.js', 'MongoDB Atlas', 'Docker', 'ERPNext'],
    hook: 'A bilingual lighting storefront rebuilt with strict TypeScript adapters, Saudi checkout rules, and a companion ERPNext v16 Docker deployment workflow.',
  },
  {
    slug: 'cars-resale-value-prediction',
    featured: true,
    title: 'Used-Car Price Predictor',
    imageUrl: '/assets/projects/cars-resale-value-prediction/images/model-comparison.png',
    tags: ['Python 3.13', 'Pandas', 'Scikit-Learn', 'LightGBM', 'XGBoost', 'CatBoost'],
    hook: 'Solo regression pipeline tested on 37,813 public 2023 marketplace listings as a proxy dataset, built to evaluate how well vehicle specs estimate resale value before retraining on local dealership data.',
  },
  {
    slug: 'airline-management-system',
    featured: true,
    title: 'Airline Management System',
    imageUrl: '/assets/projects/airline-management-system/images/main-menu.png',
    tags: ['Java 25', 'Swing GUI', 'OOP', 'Multithreading', 'Data Structures', 'File I/O'],
    hook: 'A Java desktop app handling flight scheduling and bookings, using synchronized file autosave so concurrent edits stay consistent.',
  },
  {
    slug: 'fairshare',
    featured: true,
    title: 'FairShare',
    imageUrl: '/assets/projects/fairshare/images/expense-dashboard.png',
    tags: ['Vue 3', 'Supabase', 'PostgreSQL', 'WebSockets'],
    hook: 'Splitting shared group bills gets messy fast. FairShare tracks expenses live and calculates simplified debt settlements in real time.',
  },
  {
    slug: 'california-house-pricing-ml',
    title: 'House Pricing Estimator',
    imageUrl: '/assets/projects/california-house-pricing-ml/images/predicted-vs-actual.png',
    tags: ['Python', 'Pandas', 'Scikit-Learn'],
    hook: 'This 2025 California baseline compares regression models on census data to estimate home values, separate from the dealership valuation project.',
  },
  {
    slug: 'telco-churn-analysis',
    title: 'Telecom Customer Churn Prediction',
    imageUrl: '/assets/projects/telco-churn-analysis/images/churn-distributions.png',
    tags: ['R', 'Logistic Regression', 'ggplot2', 'Statistical Modeling'],
    hook: 'Missing departing subscribers hurts retention. This logistic regression model hits 94.8% recall to flag at-risk accounts early.',
  },
  {
    slug: 'gomoku-ai-agent',
    title: 'Gomoku AI Agent',
    imageUrl: '/assets/projects/gomoku-ai-agent/images/tournament-board.png',
    tags: ['Python', 'NumPy', 'Multithreading', 'Minimax', 'Alpha-Beta Pruning'],
    hook: 'Built for the GISMA AI Cup under a five-second move limit. This Minimax agent uses pruning and threading to search faster.',
  },
  {
    slug: 'cpu-scheduling-simulator',
    title: 'CPU Scheduling Algorithms Simulator',
    imageUrl: '/assets/projects/cpu-scheduling-simulator/images/fcfs-scheduler.png',
    tags: ['Python', 'Threading', 'Tkinter'],
    hook: 'An interactive OS simulator modeling five scheduling policies, including preemptive Shortest Remaining Time First, so queue behavior is clear.',
  },
  {
    slug: 'netchat-messaging-app',
    title: 'NetChat Messaging App',
    imageUrl: '/assets/projects/netchat-messaging-app/images/contacts-and-chat.png',
    tags: ['Python', 'TCP Sockets', 'Threading', 'SQLite3', 'Tkinter'],
    hook: 'A LAN desktop chat app using threaded TCP sockets for messaging, file transfer, and local SQLite history without freezing the UI.',
  },
  {
    slug: 'wireshark-smb-diagnostics',
    title: 'SMB Firewall Diagnostics',
    imageUrl: '/assets/projects/wireshark-smb-diagnostics/images/protocol-hierarchy.png',
    tags: ['Wireshark', 'IPv4 / UDP 138', 'SMB / NetBIOS', 'Firewall Rules'],
    hook: 'Local-network interruptions slowed operations, and Wireshark packet analysis traced the root cause to a misconfigured firewall rule.',
  },
  {
    slug: 'password-manager',
    title: 'Secure Password Manager',
    imageUrl: '/assets/projects/password-manager/images/vault-home.png',
    tags: ['Python', 'Django', 'Fernet Encryption', 'SQLite'],
    hook: 'A Django credential vault combining Fernet encryption, salted hashing, and two-minute email 2FA to protect stored logins.',
  },
];
