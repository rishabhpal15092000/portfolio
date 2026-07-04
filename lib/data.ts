export const profile = {
  name: "Rishabh Pal",
  title: "Full-Stack Engineer (SDE-2) · GenAI Systems",
  tagline:
    "I build production-grade web apps, NestJS microservices, and GenAI-integrated systems — semantic search, RAG pipelines, and everything around them.",
  location: "Delhi, India",
  email: "dev.officialrishabh@gmail.com",
  phone: "+91-9682944104",
  linkedin: "https://linkedin.com/in/rishabh-pal-003a011b1",
  github: "https://github.com/rishabhpal15092000",
  gitlab: "https://gitlab.com/Rishabh1283",
};

export const summary =
  "Full-Stack Engineer (SDE-2) with 2.5+ years shipping production-grade web applications, NestJS microservices, and GenAI-integrated systems. Built and deployed a semantic search engine (OpenSearch k-NN + HuggingFace embeddings) and a RAG knowledge assistant (LangChain-style retrieval + Groq LLaMA + PostgreSQL) — both live on GitHub. Deep hands-on experience across React/Next.js 14, Node.js, AWS (ECS, Lambda, EventBridge, X-Ray), and LLM API integration. Proven track record of independently owning greenfield products end-to-end.";

export const projects = [
  {
    name: "AI Semantic Product Search Engine",
    repo: "https://github.com/rishabhpal15092000/ai-semantic-search",
    stack: [
      "NestJS",
      "OpenSearch k-NN (HNSW)",
      "HuggingFace all-MiniLM-L6-v2",
      "Redis Semantic Cache",
      "TypeScript",
      "Docker",
    ],
    points: [
      "Replaced keyword BM25 with intent-based vector search — query 'shoes for flat feet' surfaces orthopedic products with zero keyword overlap; OpenSearch HNSW index (m=16, ef_construction=128, cosine similarity) over 384-d embeddings.",
      "Redis caches embedding vectors via SHA-256 keys (24h TTL) — repeated queries return in <5ms with zero API calls; batch embedding cuts HuggingFace API calls by ~80% during bulk indexing.",
      "Exposes /search/semantic and /search/hybrid (vector + BM25) endpoints; Swagger UI; Docker Compose orchestrates OpenSearch + Redis locally.",
    ],
  },
  {
    name: "RAG Knowledge Assistant",
    repo: "https://github.com/rishabhpal15092000/rag-knowledge-assistant",
    stack: [
      "NestJS",
      "OpenSearch Vector Store",
      "Groq LLaMA",
      "HuggingFace Embeddings",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    points: [
      "Built a full RAG pipeline: smart text chunking → batch embeddings → OpenSearch k-NN retrieval (top-5 chunks) → Groq LLaMA generation at temperature 0.2 — answers grounded strictly in retrieved context, zero hallucination.",
      "PostgreSQL persists multi-turn conversation history per session (last 4 turns as context); Redis caches embeddings; end-to-end latency under 2s including embed + retrieve + LLM generation.",
      "Live demo ingests product catalog, FAQ, and store policies; answers complex multi-turn questions with cited sources and relevance scores via POST /rag/ask.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript (ES2023+)", "Python", "Node.js"],
  },
  {
    group: "AI / GenAI",
    items: [
      "RAG Pipelines",
      "LLM API Integration (Groq, OpenAI)",
      "OpenSearch k-NN (HNSW)",
      "HuggingFace Embeddings",
      "Vector Databases",
      "Semantic Search",
      "Prompt Engineering",
      "LangChain.js",
      "Redis Semantic Caching",
    ],
  },
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js 14 (App Router)",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "Shadcn/UI",
      "Apollo GraphQL",
      "Recharts",
      "dnd-kit",
      "TipTap",
    ],
  },
  {
    group: "Backend",
    items: [
      "NestJS",
      "Express.js",
      "Django",
      "GraphQL",
      "REST APIs",
      "Microservices Architecture",
      "TypeORM",
      "Event-Driven Architecture",
    ],
  },
  {
    group: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "DynamoDB",
      "Redis (cache + queues)",
      "OpenSearch",
    ],
  },
  {
    group: "Cloud / DevOps",
    items: [
      "AWS ECS (Fargate)",
      "Lambda",
      "SAM",
      "S3",
      "CloudFront",
      "EventBridge",
      "X-Ray",
      "ElastiCache",
      "Docker",
      "Git",
    ],
  },
];

export const experience = [
  {
    company: "Dentalkart",
    role: "Software Development Engineer (SDE-2)",
    period: "Feb 2025 – Present",
    location: "Delhi, India",
    points: [
      "Architected the Denticity platform from scratch — Next.js 14 consumer app + NestJS microservices suite, independently owning the full product lifecycle from system design to production deployment.",
      "Built a NestJS + PostgreSQL configuration service powering dynamic homepage content for ~50K MAU; Redis caching cut database load by ~70% under peak traffic.",
      "Engineered AI search infrastructure: a NestJS catalog service (GraphQL + TypeORM + MySQL) integrated with OpenSearch delivering sub-100ms semantic product queries across 10K+ SKUs with advanced faceted filtering.",
      "Deployed microservices on AWS ECS (Fargate); built serverless async data pipelines via Lambda + EventBridge; instrumented all services with X-Ray for distributed tracing.",
      "Migrated legacy MongoDB datasets to DynamoDB via AWS SAM with idempotent scripts ensuring zero data loss; optimised CloudFront cache hit rates across CDN edges.",
    ],
  },
  {
    company: "Sonasho Technology (Client: Dentalkart)",
    role: "SDE-1 → Direct Hire as SDE-2",
    period: "Jan 2024 – Jan 2025",
    location: "Remote",
    points: [
      "Solely built and maintained dentalkart-admin-frontend (React + Vite + TypeScript), an internal operations tool used daily by catalog and merchandising teams.",
      "Integrated Apollo GraphQL; built drag-and-drop list management and BI dashboards (Chart.js); engineered bulk CSV/Excel upload workflows processing hundreds of SKUs per run.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech, Mechanical Engineering",
    school: "Institute of Engineering and Technology, Lucknow",
    year: "2019 – 2023",
  },
];
