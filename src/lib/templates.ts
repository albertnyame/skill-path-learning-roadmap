import type { SkillPath } from '@/types';
import { mk, mks, type MilestoneSeed } from './builder';

export interface TemplateSeed {
  title: string;
  category: string;
  description: string;
  accent: SkillPath['accent'];
  milestones: MilestoneSeed[];
}

function tpl(seed: TemplateSeed): Omit<SkillPath, 'id' | 'createdAt'> {
  return {
    title: seed.title,
    category: seed.category,
    description: seed.description,
    accent: seed.accent,
    milestones: mks(seed.milestones),
  };
}

export const EXPLORE_TEMPLATES: Omit<SkillPath, 'id' | 'createdAt'>[] = [
  tpl({
    title: 'Full-Stack Web Developer',
    category: 'Engineering',
    description: 'Frontend, backend, and databases — build and ship complete web applications end to end.',
    accent: 'indigo',
    milestones: [
      {
        title: 'HTML, CSS & JavaScript',
        description: 'The browser fundamentals every full-stack dev needs.',
        estimatedHours: 14,
        subSkills: ['Semantic HTML', 'CSS layout & responsive', 'DOM & events', 'Fetch & APIs', 'ES modules'],
        resources: [
          { title: 'roadmap.sh: Full-Stack', url: 'https://roadmap.sh/full-stack' },
          { title: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
        ],
      },
      {
        title: 'Version Control & Git',
        description: 'Track changes and collaborate with Git and GitHub.',
        estimatedHours: 5,
        subSkills: ['Git basics', 'Branching & merging', 'Pull requests', 'Resolving conflicts'],
        resources: [
          { title: 'Pro Git book', url: 'https://git-scm.com/book' },
          { title: 'GitHub Docs', url: 'https://docs.github.com' },
        ],
      },
      {
        title: 'React Frontend',
        description: 'Component-driven UI with hooks and state management.',
        estimatedHours: 18,
        subSkills: ['Components & props', 'Hooks', 'Routing', 'Forms & validation', 'TanStack Query'],
        resources: [
          { title: 'react.dev', url: 'https://react.dev' },
          { title: 'TanStack Query', url: 'https://tanstack.com/query/latest' },
        ],
      },
      {
        title: 'Node.js & Express APIs',
        description: 'Build REST and serverless backends with Node.',
        estimatedHours: 16,
        subSkills: ['Express basics', 'REST API design', 'Auth middleware', 'Error handling', 'WebSockets basics'],
        resources: [
          { title: 'Node.js docs', url: 'https://nodejs.org' },
          { title: 'Express docs', url: 'https://expressjs.com/' },
        ],
      },
      {
        title: 'Databases & SQL',
        description: 'Model data in Postgres and query it efficiently.',
        estimatedHours: 13,
        subSkills: ['Relational modeling', 'SQL queries & joins', 'Indexes & performance', 'Migrations & ORM'],
        resources: [
          { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/' },
          { title: 'Prisma docs', url: 'https://www.prisma.io/docs' },
        ],
      },
      {
        title: 'Auth & Security',
        description: 'Protect users with proper authentication and security practices.',
        estimatedHours: 8,
        subSkills: ['Sessions vs JWT', 'OAuth & SSO', 'Password hashing', 'OWASP Top 10', 'Rate limiting'],
        resources: [
          { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
          { title: 'Auth0 docs', url: 'https://auth0.com/docs' },
        ],
      },
      {
        title: 'Testing',
        description: 'Verify your full stack with unit, integration, and E2E tests.',
        estimatedHours: 7,
        subSkills: ['Vitest / Jest', 'API testing', 'Playwright E2E', 'CI test pipelines'],
        resources: [
          { title: 'Vitest docs', url: 'https://vitest.dev/' },
          { title: 'Playwright docs', url: 'https://playwright.dev/' },
        ],
      },
      {
        title: 'CI/CD & Deployment',
        description: 'Ship to production with automation and monitoring.',
        estimatedHours: 8,
        subSkills: ['GitHub Actions', 'Docker basics', 'Hosting (Vercel/Fly)', 'Env config & secrets', 'Logging & uptime'],
        resources: [
          { title: 'GitHub Actions docs', url: 'https://docs.github.com/actions' },
          { title: 'Docker docs', url: 'https://docs.docker.com/' },
        ],
      },
    ],
  }),

  tpl({
    title: 'Backend Engineer',
    category: 'Engineering',
    description: 'APIs, databases, caching, and reliability for server-side systems.',
    accent: 'amber',
    milestones: [
      {
        title: 'Internet & HTTP',
        description: 'How the web talks to itself — protocols, status codes, and headers.',
        estimatedHours: 7,
        subSkills: ['HTTP methods & status codes', 'Headers & caching', 'REST principles', 'HTTPS & TLS'],
        resources: [
          { title: 'roadmap.sh: Backend', url: 'https://roadmap.sh/backend' },
          { title: 'MDN: HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' },
        ],
      },
      {
        title: 'Pick a Language',
        description: 'Go deep in one backend language — Node.js, Go, Python, or Java.',
        estimatedHours: 16,
        subSkills: ['Language fundamentals', 'Standard library', 'Package ecosystem', 'Async / concurrency'],
        resources: [
          { title: 'Node.js docs', url: 'https://nodejs.org' },
          { title: 'Go tour', url: 'https://go.dev/tour/' },
        ],
      },
      {
        title: 'Relational Databases',
        description: 'Postgres, SQL, normalization, and performance.',
        estimatedHours: 15,
        subSkills: ['Postgres', 'SQL queries & joins', 'Indexes & EXPLAIN', 'Normalization', 'Transactions'],
        resources: [
          { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/' },
          { title: 'Use The Index, Luke!', url: 'https://use-the-index-luke.com/' },
        ],
      },
      {
        title: 'NoSQL Databases',
        description: 'When and how to use document, key-value, and graph stores.',
        estimatedHours: 7,
        subSkills: ['MongoDB', 'Redis', 'Cassandra basics', 'CAP theorem'],
        resources: [
          { title: 'MongoDB docs', url: 'https://www.mongodb.com/docs/' },
          { title: 'Redis docs', url: 'https://redis.io/docs/' },
        ],
      },
      {
        title: 'API Design',
        description: 'Design clean, versioned, and well-documented APIs.',
        estimatedHours: 9,
        subSkills: ['REST best practices', 'GraphQL basics', 'OpenAPI / Swagger', 'Versioning & pagination'],
        resources: [
          { title: 'GraphQL docs', url: 'https://graphql.org/learn/' },
          { title: 'OpenAPI spec', url: 'https://www.openapis.org/' },
        ],
      },
      {
        title: 'Caching & Message Queues',
        description: 'Make backends fast and resilient with caching and async processing.',
        estimatedHours: 9,
        subSkills: ['Redis caching', 'RabbitMQ / Kafka basics', 'Background jobs', 'Rate limiting', 'Idempotency'],
        resources: [
          { title: 'Redis docs', url: 'https://redis.io/docs/' },
          { title: 'Kafka docs', url: 'https://kafka.apache.org/documentation/' },
        ],
      },
      {
        title: 'Testing & Security',
        description: 'Verify correctness and lock down your services.',
        estimatedHours: 8,
        subSkills: ['Unit & integration tests', 'OWASP Top 10', 'Auth & JWT', 'Secrets management'],
        resources: [
          { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
          { title: 'Vitest docs', url: 'https://vitest.dev/' },
        ],
      },
      {
        title: 'CI/CD, Docker & Observability',
        description: 'Ship reliably and know what is happening in production.',
        estimatedHours: 10,
        subSkills: ['Docker & containers', 'CI/CD pipelines', 'Structured logging', 'Metrics & tracing', 'Alerting'],
        resources: [
          { title: 'Docker docs', url: 'https://docs.docker.com/' },
          { title: 'OpenTelemetry', url: 'https://opentelemetry.io/' },
        ],
      },
    ],
  }),

  tpl({
    title: 'Data Science Fundamentals',
    category: 'Data',
    description: 'Statistics, Python, and machine learning essentials for working with data.',
    accent: 'emerald',
    milestones: [
      {
        title: 'Python for Data',
        description: 'Python syntax plus NumPy and Pandas for data work.',
        estimatedHours: 13,
        subSkills: ['Python basics', 'NumPy arrays', 'Pandas DataFrames', 'Data cleaning', 'Jupyter notebooks'],
        resources: [
          { title: 'Python.org', url: 'https://www.python.org' },
          { title: 'Pandas docs', url: 'https://pandas.pydata.org/docs/' },
        ],
      },
      {
        title: 'Math & Linear Algebra',
        description: 'The math underpinning ML: vectors, matrices, and calculus intuition.',
        estimatedHours: 10,
        subSkills: ['Vectors & matrices', 'Matrix operations', 'Derivatives intuition', 'Gradient basics'],
        resources: [
          { title: '3Blue1Brown: Essence of Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
          { title: 'Khan Academy: Linear Algebra', url: 'https://www.khanacademy.org/math/linear-algebra' },
        ],
      },
      {
        title: 'Statistics & Probability',
        description: 'The math that makes data analysis trustworthy.',
        estimatedHours: 11,
        subSkills: ['Distributions', 'Hypothesis testing', 'Correlation & regression', 'Bayesian basics', 'Sampling & bias'],
        resources: [
          { title: 'Khan Academy: Statistics', url: 'https://www.khanacademy.org/math/statistics-probability' },
          { title: 'Seeing Theory', url: 'https://seeing-theory.brown.edu/' },
        ],
      },
      {
        title: 'Data Visualization',
        description: 'Tell stories with charts using Matplotlib and Seaborn.',
        estimatedHours: 8,
        subSkills: ['Chart types', 'Matplotlib', 'Seaborn', 'Plotly basics', 'Storytelling with data'],
        resources: [
          { title: 'Python Graph Gallery', url: 'https://python-graph-gallery.com/' },
          { title: 'Seaborn docs', url: 'https://seaborn.pydata.org/' },
        ],
      },
      {
        title: 'SQL & Data Wrangling',
        description: 'Pull and shape data from real databases.',
        estimatedHours: 8,
        subSkills: ['SQL queries & joins', 'Window functions', 'ETL basics', 'Pandas + SQL'],
        resources: [
          { title: 'Mode: SQL Tutorial', url: 'https://mode.com/sql-tutorial' },
          { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/' },
        ],
      },
      {
        title: 'Machine Learning Basics',
        description: 'Train, evaluate, and deploy simple models with Scikit-learn.',
        estimatedHours: 18,
        subSkills: ['Supervised learning', 'Train/test split & cross-validation', 'Scikit-learn', 'Classification & regression', 'Model evaluation metrics'],
        resources: [
          { title: 'Scikit-learn docs', url: 'https://scikit-learn.org' },
          { title: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
        ],
      },
      {
        title: 'Deep Learning Intro',
        description: 'Neural networks with PyTorch or TensorFlow.',
        estimatedHours: 14,
        subSkills: ['Neural network basics', 'PyTorch / TensorFlow', 'Backpropagation', 'CNNs & RNNs intro'],
        resources: [
          { title: 'PyTorch tutorials', url: 'https://pytorch.org/tutorials/' },
          { title: 'Fast.ai course', url: 'https://course.fast.ai/' },
        ],
      },
      {
        title: 'MLOps & Deployment',
        description: 'Put models into production and keep them healthy.',
        estimatedHours: 8,
        subSkills: ['Model serialization', 'REST model serving', 'MLflow basics', 'Monitoring & drift'],
        resources: [
          { title: 'MLflow docs', url: 'https://mlflow.org/docs/latest/index.html' },
          { title: 'Google MLOps guide', url: 'https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning' },
        ],
      },
    ],
  }),

  tpl({
    title: 'DevOps Engineer',
    category: 'Engineering',
    description: 'Automate infrastructure, ship continuously, and keep systems reliable.',
    accent: 'rose',
    milestones: [
      {
        title: 'Linux & Shell',
        description: 'The operating system and command line every DevOps engineer lives in.',
        estimatedHours: 10,
        subSkills: ['File system & permissions', 'Bash scripting', 'Process management', 'Networking basics'],
        resources: [
          { title: 'roadmap.sh: DevOps', url: 'https://roadmap.sh/devops' },
          { title: 'Linux Journey', url: 'https://linuxjourney.com/' },
        ],
      },
      {
        title: 'Networking & DNS',
        description: 'How traffic flows: IP, TCP, DNS, load balancing.',
        estimatedHours: 7,
        subSkills: ['OSI model', 'DNS & records', 'Load balancers', 'CDNs', 'Firewalls'],
        resources: [
          { title: 'Cloudflare: Learning Center', url: 'https://www.cloudflare.com/learning/' },
        ],
      },
      {
        title: 'Git & Version Control',
        description: 'Branching strategies and collaboration at scale.',
        estimatedHours: 4,
        subSkills: ['Git workflows', 'Branching strategies', 'Code review', 'Monorepo basics'],
        resources: [
          { title: 'Pro Git book', url: 'https://git-scm.com/book' },
        ],
      },
      {
        title: 'Containers & Docker',
        description: 'Package and run apps anywhere with containers.',
        estimatedHours: 9,
        subSkills: ['Dockerfiles & images', 'Volumes & networks', 'Docker Compose', 'Image optimization'],
        resources: [
          { title: 'Docker docs', url: 'https://docs.docker.com/' },
        ],
      },
      {
        title: 'CI/CD Pipelines',
        description: 'Automate testing, building, and deployment.',
        estimatedHours: 8,
        subSkills: ['GitHub Actions / GitLab CI', 'Pipeline as code', 'Artifact management', 'Deployment strategies'],
        resources: [
          { title: 'GitHub Actions docs', url: 'https://docs.github.com/actions' },
        ],
      },
      {
        title: 'Infrastructure as Code',
        description: 'Provision cloud resources with Terraform and friends.',
        estimatedHours: 9,
        subSkills: ['Terraform basics', 'State management', 'Ansible basics', 'Cloud provider APIs'],
        resources: [
          { title: 'Terraform docs', url: 'https://developer.hashicorp.com/terraform/docs' },
          { title: 'Ansible docs', url: 'https://docs.ansible.com/' },
        ],
      },
      {
        title: 'Kubernetes',
        description: 'Orchestrate containers at scale.',
        estimatedHours: 12,
        subSkills: ['Pods, services, ingress', 'Deployments & replicas', 'ConfigMaps & secrets', 'Helm charts'],
        resources: [
          { title: 'Kubernetes docs', url: 'https://kubernetes.io/docs/home/' },
          { title: 'Kubernetes Academy', url: 'https://kubernetes.academy/' },
        ],
      },
      {
        title: 'Observability & SRE',
        description: 'Logging, metrics, tracing, and incident response.',
        estimatedHours: 8,
        subSkills: ['Prometheus & Grafana', 'Structured logging', 'Distributed tracing', 'SLOs & error budgets', 'On-call practices'],
        resources: [
          { title: 'OpenTelemetry', url: 'https://opentelemetry.io/' },
          { title: 'Google SRE Book', url: 'https://sre.google/sre-book/table-of-contents/' },
        ],
      },
    ],
  }),

  tpl({
    title: 'AI Engineer',
    category: 'AI',
    description: 'Build applications on top of large language models and modern AI tooling.',
    accent: 'indigo',
    milestones: [
      {
        title: 'Python & ML Foundations',
        description: 'Python fluency and the core ML concepts you need before touching LLMs.',
        estimatedHours: 12,
        subSkills: ['Python essentials', 'NumPy & Pandas', 'Train/test & metrics', 'Embeddings intuition'],
        resources: [
          { title: 'Python.org', url: 'https://www.python.org' },
          { title: 'Scikit-learn docs', url: 'https://scikit-learn.org' },
        ],
      },
      {
        title: 'LLM Fundamentals',
        description: 'Understand how large language models work and are used.',
        estimatedHours: 10,
        subSkills: ['Tokens & context windows', 'Prompting basics', 'Temperature & sampling', 'Model limits & costs'],
        resources: [
          { title: 'OpenAI docs', url: 'https://platform.openai.com/docs' },
          { title: 'Anthropic docs', url: 'https://docs.anthropic.com/' },
        ],
      },
      {
        title: 'Prompt Engineering',
        description: 'Design reliable prompts and structured outputs.',
        estimatedHours: 7,
        subSkills: ['System & user prompts', 'Few-shot examples', 'Structured JSON output', 'Prompt chaining'],
        resources: [
          { title: 'Anthropic: Prompt Engineering', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
          { title: 'OpenAI: Prompt engineering', url: 'https://platform.openai.com/docs/guides/prompt-engineering' },
        ],
      },
      {
        title: 'RAG (Retrieval Augmented Generation)',
        description: 'Ground model answers in your own data with vector search.',
        estimatedHours: 12,
        subSkills: ['Embeddings & vector DBs', 'Chunking strategies', 'Similarity search', 'RAG pipelines', 'Re-ranking'],
        resources: [
          { title: 'Pinecone: Learn', url: 'https://www.pinecone.io/learn/' },
          { title: 'LangChain docs', url: 'https://python.langchain.com/docs/' },
        ],
      },
      {
        title: 'Agents & Tool Use',
        description: 'Let models call tools and take multi-step actions.',
        estimatedHours: 10,
        subSkills: ['Function calling', 'Agent loops', 'Tool definitions', 'Memory & state'],
        resources: [
          { title: 'LangGraph docs', url: 'https://langchain-ai.github.io/langgraph/' },
          { title: 'OpenAI: Function calling', url: 'https://platform.openai.com/docs/guides/function-calling' },
        ],
      },
      {
        title: 'Fine-tuning & Evaluation',
        description: 'Customize models and measure quality systematically.',
        estimatedHours: 10,
        subSkills: ['Dataset prep', 'Fine-tuning APIs', 'Eval frameworks', 'Hallucination & safety checks'],
        resources: [
          { title: 'OpenAI: Fine-tuning', url: 'https://platform.openai.com/docs/guides/fine-tuning' },
          { title: 'LangSmith docs', url: 'https://docs.smith.langchain.com/' },
        ],
      },
      {
        title: 'Production AI Apps',
        description: 'Ship LLM apps that are fast, safe, and observable.',
        estimatedHours: 9,
        subSkills: ['Streaming responses', 'Cost & latency optimization', 'Guardrails & moderation', 'Logging & tracing'],
        resources: [
          { title: 'LangSmith docs', url: 'https://docs.smith.langchain.com/' },
          { title: 'OpenAI: Safety best practices', url: 'https://platform.openai.com/docs/guides/safety-best-practices' },
        ],
      },
    ],
  }),

  tpl({
    title: 'Mobile Developer (React Native)',
    category: 'Engineering',
    description: 'Ship cross-platform iOS and Android apps with React Native.',
    accent: 'cyan',
    milestones: [
      {
        title: 'JavaScript & React Refresher',
        description: 'Solidify the JS and React skills mobile builds on.',
        estimatedHours: 10,
        subSkills: ['ES modules & async', 'Hooks', 'Component patterns', 'State management'],
        resources: [
          { title: 'react.dev', url: 'https://react.dev' },
        ],
      },
      {
        title: 'React Native Core',
        description: 'Build screens with core components and navigation.',
        estimatedHours: 14,
        subSkills: ['Core components', 'StyleSheet & Flexbox', 'Navigation (React Navigation)', 'Lists & scroll views'],
        resources: [
          { title: 'React Native docs', url: 'https://reactnative.dev/docs/getting-started' },
          { title: 'React Navigation docs', url: 'https://reactnavigation.org/docs/' },
        ],
      },
      {
        title: 'State & Data',
        description: 'Manage app state and fetch data from APIs.',
        estimatedHours: 9,
        subSkills: ['Redux Toolkit / Zustand', 'TanStack Query', 'AsyncStorage', 'Optimistic UI'],
        resources: [
          { title: 'Redux Toolkit docs', url: 'https://redux-toolkit.js.org/' },
          { title: 'TanStack Query', url: 'https://tanstack.com/query/latest' },
        ],
      },
      {
        title: 'Native APIs & Device',
        description: 'Use the camera, location, notifications, and permissions.',
        estimatedHours: 8,
        subSkills: ['Permissions', 'Camera & media', 'Geolocation', 'Push notifications'],
        resources: [
          { title: 'Expo SDK', url: 'https://docs.expo.dev/versions/latest/' },
        ],
      },
      {
        title: 'Expo & EAS Build',
        description: 'Simplify builds, OTA updates, and submission with Expo.',
        estimatedHours: 7,
        subSkills: ['Expo workflow', 'EAS Build & Submit', 'OTA updates', 'App config & env'],
        resources: [
          { title: 'Expo docs', url: 'https://docs.expo.dev/' },
        ],
      },
      {
        title: 'Performance & Testing',
        description: 'Keep apps smooth and covered with tests.',
        estimatedHours: 8,
        subSkills: ['FlatList optimization', 'Memoization', 'Jest & React Native Testing Library', 'Detox E2E basics'],
        resources: [
          { title: 'React Native: Performance', url: 'https://reactnative.dev/docs/performance' },
          { title: 'Detox docs', url: 'https://wix.github.io/Detox/' },
        ],
      },
      {
        title: 'Release to Stores',
        description: 'Ship to the App Store and Google Play.',
        estimatedHours: 6,
        subSkills: ['App Store Connect', 'Google Play Console', 'Signing & provisioning', 'Store assets & metadata'],
        resources: [
          { title: 'App Store: Submitting apps', url: 'https://developer.apple.com/app-store/submissions/' },
          { title: 'Google Play Console', url: 'https://play.google.com/console' },
        ],
      },
    ],
  }),

  tpl({
    title: 'Cybersecurity Beginner',
    category: 'Security',
    description: 'Learn how attackers think and how to defend systems and users.',
    accent: 'rose',
    milestones: [
      {
        title: 'Security Fundamentals',
        description: 'Core concepts: CIA triad, threat models, and the security mindset.',
        estimatedHours: 6,
        subSkills: ['CIA triad', 'Threat modeling', 'Least privilege', 'Trust & boundaries'],
        resources: [
          { title: 'roadmap.sh: Cyber Security', url: 'https://roadmap.sh/cyber-security' },
          { title: 'NIST glossary', url: 'https://csrc.nist.gov/glossary' },
        ],
      },
      {
        title: 'Networking & Protocols',
        description: 'Understand traffic so you can inspect and protect it.',
        estimatedHours: 9,
        subSkills: ['TCP/IP & OSI', 'DNS & HTTP', 'TLS & certificates', 'Firewalls & proxies'],
        resources: [
          { title: 'Cloudflare: Learning Center', url: 'https://www.cloudflare.com/learning/' },
        ],
      },
      {
        title: 'Linux & System Hardening',
        description: 'Lock down servers and understand user permissions.',
        estimatedHours: 8,
        subSkills: ['Users & permissions', 'SSH hardening', 'System logs', 'SELinux / AppArmor basics'],
        resources: [
          { title: 'CIS Benchmarks', url: 'https://www.cisecurity.org/cis-benchmarks' },
        ],
      },
      {
        title: 'Web Security',
        description: 'The OWASP Top 10 and how to prevent common web attacks.',
        estimatedHours: 10,
        subSkills: ['XSS & CSRF', 'SQL injection', 'Auth & session flaws', 'Security headers', 'Dependency scanning'],
        resources: [
          { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
          { title: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/' },
        ],
      },
      {
        title: 'Cryptography Basics',
        description: 'Use crypto correctly: hashing, symmetric, and asymmetric.',
        estimatedHours: 8,
        subSkills: ['Hashing & salting', 'Symmetric vs asymmetric', 'PKI & certificates', 'Common pitfalls'],
        resources: [
          { title: 'Cryptopals Crypto Challenges', url: 'https://cryptopals.com/' },
        ],
      },
      {
        title: 'Defensive Security & Monitoring',
        description: 'Detect and respond to incidents with logging and SIEM.',
        estimatedHours: 8,
        subSkills: ['Log analysis', 'SIEM basics', 'IDS / IPS', 'Incident response process'],
        resources: [
          { title: 'NIST: Incident Response', url: 'https://csrc.nist.gov/pubs/sp/800/61/r2/final' },
        ],
      },
      {
        title: 'Practice & Certifications',
        description: 'Hands-on labs and a path toward recognized certs.',
        estimatedHours: 12,
        subSkills: ['CTF challenges', 'TryHackMe / HackTheBox', 'CompTIA Security+', 'Practical labs'],
        resources: [
          { title: 'TryHackMe', url: 'https://tryhackme.com' },
          { title: 'HackTheBox', url: 'https://www.hackthebox.com' },
        ],
      },
    ],
  }),

  tpl({
    title: 'Cloud Engineer',
    category: 'Engineering',
    description: 'Design and run applications on AWS, Azure, or GCP.',
    accent: 'emerald',
    milestones: [
      {
        title: 'Cloud Fundamentals',
        description: 'Compute, storage, networking, and the shared responsibility model.',
        estimatedHours: 8,
        subSkills: ['IaaS / PaaS / SaaS', 'Regions & availability zones', 'Shared responsibility', 'Pricing & cost basics'],
        resources: [
          { title: 'roadmap.sh: Cloud', url: 'https://roadmap.sh/cloud' },
          { title: 'AWS Getting Started', url: 'https://aws.amazon.com/getting-started/' },
        ],
      },
      {
        title: 'Pick a Cloud Provider',
        description: 'Go deep on AWS, Azure, or GCP core services.',
        estimatedHours: 16,
        subSkills: ['Compute (EC2 / VMs)', 'Object storage (S3)', 'VPC & networking', 'IAM basics'],
        resources: [
          { title: 'AWS docs', url: 'https://docs.aws.amazon.com/' },
          { title: 'Azure docs', url: 'https://learn.microsoft.com/azure/' },
        ],
      },
      {
        title: 'Containers & Serverless',
        description: 'Run code without managing servers.',
        estimatedHours: 10,
        subSkills: ['Docker refresher', 'Kubernetes (EKS/GKE)', 'Lambda / Cloud Functions', 'API Gateways'],
        resources: [
          { title: 'AWS Lambda docs', url: 'https://docs.aws.amazon.com/lambda/' },
          { title: 'Kubernetes docs', url: 'https://kubernetes.io/docs/home/' },
        ],
      },
      {
        title: 'Infrastructure as Code',
        description: 'Provision everything with code.',
        estimatedHours: 9,
        subSkills: ['Terraform', 'CloudFormation / Bicep', 'State & modules', 'Drift detection'],
        resources: [
          { title: 'Terraform docs', url: 'https://developer.hashicorp.com/terraform/docs' },
        ],
      },
      {
        title: 'CI/CD in the Cloud',
        description: 'Automate builds and deployments to cloud environments.',
        estimatedHours: 7,
        subSkills: ['Cloud-native CI/CD', 'Blue/green & canary deploys', 'Artifact registries', 'Secrets management'],
        resources: [
          { title: 'AWS CodePipeline', url: 'https://docs.aws.amazon.com/codepipeline/' },
        ],
      },
      {
        title: 'Security & Cost Optimization',
        description: 'Lock down accounts and keep the bill sane.',
        estimatedHours: 8,
        subSkills: ['IAM roles & policies', 'Encryption at rest & in transit', 'Cost monitoring', 'Reserved & spot capacity'],
        resources: [
          { title: 'AWS IAM docs', url: 'https://docs.aws.amazon.com/IAM/' },
          { title: 'AWS Cost Explorer', url: 'https://docs.aws.amazon.com/cost-management/' },
        ],
      },
      {
        title: 'Observability & Reliability',
        description: 'Keep cloud apps healthy and recover fast.',
        estimatedHours: 8,
        subSkills: ['Cloud logging', 'Metrics & dashboards', 'Auto-scaling', 'Disaster recovery & backups'],
        resources: [
          { title: 'AWS CloudWatch', url: 'https://docs.aws.amazon.com/cloudwatch/' },
        ],
      },
    ],
  }),
];
