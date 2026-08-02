import type { BusinessDetails, Service, ProcessStep, Project, BlogPost, ArticleWhitepaper, ResourceItem } from '../types';

export const BUSINESS_DETAILS: BusinessDetails = {
  companyName: "SATPATHY SOLUTIONS",
  tagline: "INNOVATION. CLARITY. PROGRESS.",
  positioning: "Premium IT & AI Consultancy",
  established: "2024",
  founder: {
    name: "Soumyajeet Satpathy",
    role: "Founder & Fractional CTO",
    email: "soumyajeet@satpathysolutions.in",
    phone: "+91 99382 39389",
    address: "Gopaniwas, Upper Telenga Bazar, Cuttack, Odisha, IN - 753009",
    bio: "Pioneering outcome-led digital transformation, cloud infrastructure, and practical AI adoption for Indian MSMEs, SMBs, and scaling startups."
  },
  registration: {
    type: "Govt. of India Registered Entity (MSME)",
    udyamNo: "UDYAM-OD-07-0098294",
    gstin: "21LCCPS2213LZM",
    govContracting: true
  }
};

export const SERVICES: Service[] = [
  {
    id: "operational-bottlenecks",
    title: "Cloud & Workflow Automation",
    shortDesc: "Eliminate manual data entry, repetitive task fatigue, and spreadsheet chaos with autonomous cloud workflows.",
    problemStatement: "Your teams spend 15+ hours every week copying data across spreadsheets, emailing updates, and performing manual reconciliations.",
    solution: "We build custom serverless event pipelines, API bridges, and autonomous background bots that execute routine tasks with 100% precision.",
    iconName: "Zap",
    deliveryTime: "1 - 1.5 Weeks",
    rating: "4.9/5",
    quantifiedOutcome: "Save 10+ Hours/Week per employee",
    techStack: ["Node.js", "Python", "AWS Lambda", "Webhooks", "PostgreSQL"],
    deliverables: [
      "Custom Zapier/Make/Serverless automation pipelines",
      "Spreadsheet-to-Database automated sync",
      "Real-time WhatsApp & Email alert triggers",
      "Error-logging & automated audit trails"
    ]
  },
  {
    id: "digital-invisibility",
    title: "High-Performance Web & Digital Systems",
    shortDesc: "Convert passive visitors into qualified leads with sub-second page loads and high-converting UX architecture.",
    problemStatement: "Generic agency sites are slow, cluttered, and fail to convey authority or generate qualified business inquiries.",
    solution: "We design lightning-fast modern web applications with TanStack/React, custom GSAP motion, and SEO-optimized server architecture.",
    iconName: "Globe",
    deliveryTime: "2 - 3 Weeks",
    rating: "5.0/5",
    quantifiedOutcome: "3x Higher Conversion Rate",
    techStack: ["React", "Vite", "Tailwind CSS", "GSAP", "TanStack Router"],
    deliverables: [
      "Responsive luxury UI design system",
      "Core Web Vitals green-zone optimization (LCP < 1.5s)",
      "Integrated scheduling & lead capture forms",
      "Structured schema & local SEO framework"
    ]
  },
  {
    id: "generic-software-bloat",
    title: "Custom Enterprise Software & SaaS",
    shortDesc: "Replace expensive, rigid off-the-shelf software subscriptions with tailored systems built for your exact workflow.",
    problemStatement: "Off-the-shelf SaaS forces your team to bend their operational process around rigid, bloated features you never use.",
    solution: "We build lightweight, scalable, domain-specific web applications and internal tools designed exactly for your business model.",
    iconName: "Cpu",
    deliveryTime: "3 - 5 Weeks",
    rating: "4.9/5",
    quantifiedOutcome: "60% Reduction in SaaS Subscriptions",
    techStack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"],
    deliverables: [
      "Bespoke internal management portal",
      "Role-based access control (RBAC)",
      "Secure REST / GraphQL API endpoints",
      "Automated automated database backups"
    ]
  },
  {
    id: "process-chaos",
    title: "Digitized SOPs & Operational Dashboards",
    shortDesc: "Gain single-pane clarity over team performance, active projects, inventory, and revenue metrics in real time.",
    problemStatement: "Business owners lack real-time visibility into daily operations, relying on delayed manual reporting.",
    solution: "We digitize your Standard Operating Procedures into interactive execution dashboards with live KPI tracking.",
    iconName: "BarChart3",
    deliveryTime: "2 - 4 Weeks",
    rating: "4.8/5",
    quantifiedOutcome: "100% Real-Time Visibility",
    techStack: ["Next.js/React", "Recharts", "Supabase", "Tailwind CSS"],
    deliverables: [
      "Custom executive KPI dashboard",
      "Interactive digitized SOP checklists",
      "Automated daily/weekly summary reports",
      "Multi-device cloud access"
    ]
  },
  {
    id: "workforce-obsolescence",
    title: "Practical AI Bootcamps & Integration",
    shortDesc: "Upskill your workforce with hands-on AI tools, custom prompt engines, and private LLM integrations.",
    problemStatement: "Your team is overwhelmed by AI hype but lacks practical execution knowledge to leverage LLMs safely.",
    solution: "We conduct 2-3 day intensive team bootcamps and deploy customized AI assistants tailored to your internal knowledge base.",
    iconName: "Sparkles",
    deliveryTime: "2 - 3 Day Immersion",
    rating: "5.0/5",
    quantifiedOutcome: "10x Team Productivity",
    techStack: ["OpenAI API", "LangChain", "Vector DB", "Python"],
    deliverables: [
      "Private company knowledge-base AI assistant",
      "Hands-on team training workshop",
      "Custom prompt library for your industry",
      "Data privacy & security guardrails"
    ]
  },
  {
    id: "tech-debt",
    title: "Systems Audit & Fractional CTO",
    shortDesc: "Get senior technical leadership to audit legacy infrastructure, secure compliance, and plan scale.",
    problemStatement: "Growing MSMEs need executive tech direction but cannot justify a full-time ₹50L+ C-suite hire.",
    solution: "On-demand C-level guidance for architecture reviews, security audits, vendor evaluation, and cloud strategy.",
    iconName: "ShieldCheck",
    deliveryTime: "Ongoing Retainer",
    rating: "4.9/5",
    quantifiedOutcome: "Zero Unplanned Downtime",
    techStack: ["AWS", "Azure", "Cloudflare", "Security Audit Tools"],
    deliverables: [
      "Comprehensive infrastructure security audit",
      "Vendor contract & code review",
      "Cloud cost optimization plan",
      "Bi-weekly strategic executive roadmap sessions"
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "The Diagnosis",
    subtitle: "Root-Cause Discovery",
    description: "We map your current manual workflows, data leaks, and operational bottlenecks. No guesswork — pure empirical audit of your current tech stack and team habits.",
    deliverables: ["Workflow Bottleneck Audit Map", "Quantified Loss Assessment", "Priority Matrix"],
    duration: "Days 1 - 3",
    iconName: "Search"
  },
  {
    stepNumber: 2,
    title: "The Blueprint",
    subtitle: "Architecture & System Specification",
    description: "We architect a high-trust, cloud-native blueprint tailored to your exact business constraints. We specify exact technologies, timelines, and measurable ROI targets.",
    deliverables: ["System Architecture Diagram", "Fixed Scope & Timeline", "ROI Commitment Schedule"],
    duration: "Days 4 - 7",
    iconName: "FileCode"
  },
  {
    stepNumber: 3,
    title: "The Build",
    subtitle: "Agile Engineering & Rigorous Testing",
    description: "Our team builds the solution in rapid weekly sprints with transparent staging previews. Every pipeline, UI element, and database query is battle-tested.",
    deliverables: ["Staging Link Access", "Automated Test Suites", "User Acceptance Sign-Off"],
    duration: "Weeks 2 - 4",
    iconName: "Code2"
  },
  {
    stepNumber: 4,
    title: "The Growth",
    subtitle: "Deployment, Training & Continuous Optimization",
    description: "We launch your system smoothly, train your staff with hands-on walkthroughs, and monitor real-time telemetry to guarantee uptime and immediate productivity gains.",
    deliverables: ["Live Production Launch", "Staff Training Video Vault", "Post-Launch Support Plan"],
    duration: "Ongoing",
    iconName: "TrendingUp"
  }
];

export const PROJECTS: Project[] = [
  {
    slug: "autoflow-crm",
    title: "AutoFlow MSME CRM & Lead Pipeline",
    category: "Cloud Systems",
    status: "Shipped",
    summary: "Integrated multi-channel lead capture, automated WhatsApp notifications, and customer pipeline management for regional manufacturers.",
    impact: "Captured 100% of incoming inquiries and reduced response time from 4 hours to 45 seconds.",
    clientType: "Manufacturing & Distribution MSME",
    techStack: ["React", "TypeScript", "Node.js", "WhatsApp API", "PostgreSQL"],
    featured: true,
    problem: "The client lost 30% of incoming leads due to delayed manual follow-ups tracked across WhatsApp chats and paper notebooks.",
    solution: "Engineered an automated unified CRM that syncs lead forms, phone calls, and WhatsApp messages into a single real-time kanban board.",
    architecture: [
      "Serverless webhook ingester for instant lead capture",
      "Automated WhatsApp message dispatch via Cloud API",
      "Role-based sales team assignment algorithm",
      "Real-time analytics dashboard for conversion tracking"
    ],
    keyResults: [
      "Reduced lead response time from 4 hours to 45 seconds",
      "+42% increase in month-over-month deal closures",
      "Zero missed inquiries across 6 sales channels"
    ]
  },
  {
    slug: "insightpulse-analytics",
    title: "InsightPulse Executive Operations Dashboard",
    category: "Analytics & SOPs",
    status: "Shipped",
    summary: "Single-pane operational intelligence suite consolidating ERP data, staff attendance, inventory levels, and cash flow projections.",
    impact: "Replaced 14 daily manual spreadsheets with a live, drill-down executive dashboard.",
    clientType: "Regional Logistics & Freight Partner",
    techStack: ["React", "Recharts", "Tailwind CSS", "Supabase", "Python"],
    featured: true,
    problem: "Executive management spent 2 hours every morning waiting for department heads to manually compile daily PDF reports.",
    solution: "Built an automated data pipeline that extracts live metrics from database logs and renders instantaneous interactive charts.",
    architecture: [
      "Scheduled Python ETL worker running every 15 minutes",
      "Supabase Row-Level Security for multi-branch access",
      "Optimized canvas chart rendering for 60fps interaction",
      "Automated PDF export engine for board meetings"
    ],
    keyResults: [
      "100% elimination of morning report delay",
      "Saved 50+ hours of executive time monthly",
      "Early warning system flagged 3 inventory shortfalls before impact"
    ]
  },
  {
    slug: "msme-cloud-inventory",
    title: "Smart Cloud Stock & Purchase Engine",
    category: "Enterprise Systems",
    status: "In Progress",
    summary: "Automated inventory threshold monitoring with automated supplier purchase order generation and GST compliance tagging.",
    impact: "In active pilot testing across 3 Odisha distribution hubs.",
    clientType: "Wholesale Hardware Distributor",
    techStack: ["Vite", "React", "Node.js", "PostgreSQL", "Docker"],
    featured: false,
    problem: "Stockouts caused frequent customer churn while excess inventory tied up capital due to uncoordinated reorder points.",
    solution: "Building an predictive inventory algorithm that calculates safety stock thresholds and drafts auto-purchase orders.",
    architecture: [
      "Dynamic reorder point calculation algorithm",
      "GST-compliant automated invoice & PO generator",
      "Barcode scan integration for warehouse staff"
    ],
    keyResults: [
      "Pilot phase showing 25% reduction in buffer stock requirements",
      "Automated purchase order drafting approval workflow"
    ]
  },
  {
    slug: "securedoc-ai-vault",
    title: "SecureDoc Private Legal & Compliance AI Assistant",
    category: "AI & Automation",
    status: "In Progress",
    summary: "Private vector-search knowledge system enabling staff to query 1,000+ government regulations and internal contracts instantly.",
    impact: "Under security audit and beta rollout.",
    clientType: "Legal & Regulatory Compliance Firm",
    techStack: ["Python", "LangChain", "Vector DB", "React", "Tailwind"],
    featured: false,
    problem: "Compliance associates took 3-5 hours to locate relevant clause references in dense regulatory documentation.",
    solution: "Deploying a privacy-first RAG (Retrieval-Augmented Generation) engine operating strictly on local encrypted servers.",
    architecture: [
      "Encrypted PDF text chunking and vector embeddings",
      "Local vector similarity search with citation links",
      "Zero third-party data leakage guarantee"
    ],
    keyResults: [
      "Instant clause retrieval with page-level citations",
      "Passed preliminary data privacy compliance audit"
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "msme-manual-data-entry-cost",
    title: "Why Indian MSMEs Are Losing 10+ Hours Weekly to Manual Data Entry (And How to Fix It)",
    summary: "Discover the hidden cost of spreadsheet fatigue and how modern serverless automations return hundreds of productive hours to your business.",
    category: "AI & Automation",
    date: "July 24, 2026",
    author: "Soumyajeet Satpathy",
    authorRole: "Fractional CTO",
    readTime: "5 min read",
    featured: true,
    content: [
      "In most growing SMBs across Odisha and India, the quietest thief of profit isn't market competition—it is spreadsheet chaos. Every single morning, talented managers log into work only to spend their prime hours copying numbers from WhatsApp messages into Excel, cross-referencing invoice PDFs, and typing manual status emails.",
      "The result? Burnout, delayed decision-making, and human error rates as high as 8% on manual entry tasks.",
      "Modern cloud automation does not require a ₹50 Lakh IT overhaul. By connecting existing tools via serverless webhooks, custom API bridges, and lightweight database triggers, businesses can automate 90% of routine data movement in less than two weeks.",
      "Here are the top three automations Indian MSMEs are deploying right now:",
      "1. WhatsApp-to-CRM Lead Ingestion: Capture incoming customer messages instantly, tag lead sources, and assign them to sales agents without opening a laptop.",
      "2. Automated GST Invoice Reconciliation: Parse supplier invoice PDFs directly into your accounting software using computer vision.",
      "3. Real-Time Stock Alerting: Receive instant alerts on your phone when inventory drops below safety thresholds."
    ],
    keyTakeaways: [
      "Manual data entry costs the average 15-person business over ₹6,00,000 annually in lost labor.",
      "Cloud automations can be implemented progressively without disrupting daily operations.",
      "First step: Perform a 3-day internal audit of repetitive digital tasks."
    ]
  },
  {
    slug: "fractional-cto-model-guide",
    title: "The Fractional CTO Model: Strategic Tech Leadership Without Executive Overhead",
    summary: "Why growing SMBs are choosing on-demand technical guidance over full-time executive hires to navigate cloud modernization.",
    category: "MSME Strategy",
    date: "July 12, 2026",
    author: "Soumyajeet Satpathy",
    authorRole: "Fractional CTO",
    readTime: "7 min read",
    featured: true,
    content: [
      "As a business grows past ₹2 Crore in annual revenue, digital choices become critical. Should you build custom software? Which cloud vendor should you trust? How do you prevent your developers from over-engineering simple tools?",
      "For years, companies had only two choices: hire an expensive full-time C-suite leader or rely on junior developers and external agencies with misaligned incentives.",
      "The Fractional CTO fills this exact gap. You get experienced, objective technical leadership on a flexible monthly retainer to guide strategy, audit vendors, enforce security, and keep projects on budget.",
      "Key Responsibilities of a Fractional CTO:",
      "• Technology Roadmap: Aligning IT investments directly with 12-month revenue goals.",
      "• Vendor & Architecture Audit: Ensuring software agencies deliver clean, maintainable code without hidden lock-in.",
      "• Security & Compliance: Protecting customer data and meeting regulatory requirements like UDYAM and GST frameworks."
    ],
    keyTakeaways: [
      "Fractional CTOs provide senior technical oversight at 20% of the cost of a full-time executive.",
      "Ideal for businesses undergoing digital transition, software build-outs, or security audits.",
      "Focuses on outcome-driven technology rather than trendy tools."
    ]
  },
  {
    slug: "migrating-legacy-workflows-2026",
    title: "Migrating Legacy Workflows to Cloud-Native Automation in 2026",
    summary: "A step-by-step technical guide for non-technical business leaders looking to modernize legacy desktop software safely.",
    category: "Cloud Architecture",
    date: "June 28, 2026",
    author: "Soumyajeet Satpathy",
    authorRole: "Fractional CTO",
    readTime: "6 min read",
    featured: false,
    content: [
      "Many successful businesses rely on legacy desktop accounting or inventory tools installed on a single desktop PC in the main office. While these systems worked fine for years, they create severe single-point-of-failure risks.",
      "What happens if that PC hard drive crashes? What if key decision-makers need access to live numbers while traveling?",
      "Modernizing legacy systems does not mean throwing away what works. We advocate for a hybrid cloud migration strategy: keeping core historical data safe while deploying lightweight cloud layers for remote access and real-time reporting."
    ],
    keyTakeaways: [
      "Cloud migration protects against hardware failure and data loss.",
      "Hybrid approaches minimize operational disruption during transition.",
      "Always mandate daily encrypted automated offsite backups."
    ]
  }
];

export const ARTICLES_WHITEPAPERS: ArticleWhitepaper[] = [
  {
    slug: "2026-msme-automation-framework",
    type: "Whitepaper",
    title: "The 2026 MSME Automation Framework: A Blueprint for Operational Autonomy",
    summary: "Comprehensive executive report detailing how mid-sized Indian enterprises eliminate manual bottlenecks, reduce tech debt, and scale operations.",
    category: "Automation & Strategy",
    date: "July 2026",
    author: "Satpathy Solutions Research",
    downloadKey: "automation-starter-pack",
    pages: 18,
    featured: true,
    abstract: "This whitepaper presents empirical operational data gathered across 25+ regional enterprise audits. It outlines a modular 4-tier automation architecture designed specifically for Indian MSMEs facing labor shortages and manual data chaos.",
    sections: [
      {
        title: "1. The Operational Bottleneck Landscape",
        body: "Analysis of operational inefficiencies across manufacturing, wholesale, and services sectors in Tier-2 and Tier-3 commercial hubs."
      },
      {
        title: "2. The 4-Tier Automation Model",
        body: "Step-by-step progression from simple trigger-action scripts to serverless event pipelines and autonomous local AI agents."
      },
      {
        title: "3. ROI Calculation & Implementation Timelines",
        body: "Empirical formulas for calculating payback periods and resource reclamation across teams of 5 to 50 members."
      }
    ]
  },
  {
    slug: "tier-2-digital-infrastructure-resilience",
    type: "Article",
    title: "Building Resilient Digital Infrastructure for Tier-2 City Enterprises",
    summary: "In-depth analysis of cloud architecture, offline-first syncing, and connectivity safeguards for regional commercial hubs.",
    category: "Cloud Systems",
    date: "June 2026",
    author: "Soumyajeet Satpathy",
    featured: true,
    abstract: "Operating digital infrastructure outside major metro data hubs presents unique challenges around power stability, network latency, and vendor support. This article outlines architectural patterns for high-availability systems.",
    sections: [
      {
        title: "Offline-First Data Synchronization",
        body: "How LocalStorage and IndexedDB buffer transactions during internet outages and re-sync automatically upon reconnection."
      },
      {
        title: "Multi-Region Cloud Redundancy",
        body: "Cost-effective AWS and Cloudflare configurations that ensure 99.9% uptime for business-critical client portals."
      }
    ]
  },
  {
    slug: "generative-ai-deployment-security-guide",
    type: "Whitepaper",
    title: "Practical Generative AI Deployment: Security & Data Governance Guide",
    summary: "An executive whitepaper on deploying private LLMs and retrieval-augmented generation without compromising client confidentiality.",
    category: "AI Governance",
    date: "May 2026",
    author: "Satpathy Solutions Research",
    downloadKey: "digital-health-checklist",
    pages: 24,
    featured: false,
    abstract: "As AI adoption accelerates, enterprise security risk rises. This report provides non-technical guidelines for protecting intellectual property while integrating LLMs into daily workflows.",
    sections: [
      {
        title: "Data Leakage Vector Analysis",
        body: "Evaluating public vs. private LLM endpoints, API data retention policies, and vector database access controls."
      },
      {
        title: "Enterprise Prompt Governance",
        body: "Establishing clear organizational guidelines, audit logs, and permission hierarchies for generative AI tools."
      }
    ]
  }
];

export const RESOURCES: ResourceItem[] = [
  {
    key: "digital-health-checklist",
    title: "The Digital Health Checklist",
    badge: "Free Diagnostic Tool",
    description: "A 25-point audit template to evaluate your business's software bloat, security vulnerabilities, manual bottlenecks, and cloud readiness in under 15 minutes.",
    filename: "Satpathy_Solutions_Digital_Health_Checklist_2026.pdf",
    fileSize: "1.4 MB",
    format: "PDF Document"
  },
  {
    key: "automation-starter-pack",
    title: "The Automation Starter Pack",
    badge: "Implementation Blueprint",
    description: "Ready-to-deploy workflow templates, Webhook configurations, and Zapier/Make scripts designed to save 10+ hours weekly for sales and operations teams.",
    filename: "Satpathy_Solutions_Automation_Starter_Pack_2026.pdf",
    fileSize: "2.8 MB",
    format: "PDF Blueprint"
  },
  {
    key: "odisha-msme-guide",
    title: "Odisha MSME Digital Transformation Guide",
    badge: "Government & Compliance Edition",
    description: "Essential roadmap detailing UDYAM registration, government contracting compliance, GST digital integration, and regional tech grants available for Odisha enterprises.",
    filename: "Satpathy_Solutions_Odisha_MSME_Digital_Guide_2026.pdf",
    fileSize: "3.1 MB",
    format: "Executive Guide"
  }
];
