import useReveal from '../useReveal.js'

const PROJECTS = [
  {
    title: 'dag-scheduler',
    desc: 'A small Airflow-style scheduler: Postgres SKIP LOCKED queue, leases, fencing, leader election. In a chaos test that SIGKILLed a worker every 8 s, all 10 runs finished with each effect recorded once.',
    stack: ['Python', 'PostgreSQL', 'FastAPI'],
    url: 'https://github.com/ManasPl/dag-scheduler',
    demoUrl: null,
  },
  {
    title: 'ride-dispatch',
    desc: 'Ride-hailing backend with H3 matching, offer/accept timeouts and surge pricing. In a simulated load test (2,000 drivers), 0 double bookings.',
    stack: ['Python', 'H3', 'PostgreSQL', 'Redis'],
    url: 'https://github.com/ManasPl/ride-dispatch',
    demoUrl: null,
  },
  {
    title: 'webhook-backend',
    desc: 'NestJS webhook hub: HMAC-verified intake, idempotency, BullMQ retries with backoff, SSRF protection, live log over SSE.',
    stack: ['NestJS', 'BullMQ', 'PostgreSQL', 'Redis'],
    url: 'https://github.com/ManasPl/webhook-backend',
    demoUrl: null,
    note: 'built as an assignment project',
  },
  {
    title: 'lsm-kv',
    desc: 'An LSM-tree key-value store from scratch in Python: WAL, skip list, SSTables, bloom filters, compaction, Redis protocol. Crash-tested: 0 acknowledged writes lost across 90 SIGKILLs; 26,455 durable writes/s with group commit.',
    stack: ['Python', 'LSM-tree'],
    url: 'https://github.com/ManasPl/lsm-kv',
    demoUrl: null,
  },
  {
    title: 'devdocs-search',
    desc: 'Web crawler and search engine for developer docs, with its own inverted index and BM25 in Postgres. Over 2,644 indexed pages: Hit@3 96%, p95 query time 17 ms.',
    stack: ['Python', 'PostgreSQL', 'BM25'],
    url: 'https://github.com/ManasPl/devdocs-search',
    demoUrl: null,
  },
  {
    title: 'job-match-engine',
    desc: 'Job posting collector, explainable BM25 matcher and application tracker.',
    stack: ['Python', 'BM25', 'FastAPI'],
    url: 'https://github.com/ManasPl/job-match-engine',
    demoUrl: null,
  },
  {
    title: 'Hate Speech Detection — Hindi',
    desc: 'Earlier ML work: fine-tuned DistilBERT on the HASOC dataset for Hindi social-media sentiment/hate-speech classification, achieving 84% accuracy. Training pipeline in PyTorch; inference runs fully client-side in the browser via ONNX + transformers.js.',
    stack: ['DistilBERT', 'PyTorch', 'ONNX', 'React'],
    url: 'https://github.com/ManasPl/Hindi-sentiment-analysis',
    demoUrl: 'https://manaspl.github.io/Hindi-sentiment-analysis/',
  },
  {
    title: 'Gesture-Controlled Smart Car',
    desc: 'Earlier ML work: Raspberry Pi + Arduino robot with real-time hand-gesture control via MediaPipe, custom YOLO models for road-sign detection, and WebSocket-based control loop.',
    stack: ['Raspberry Pi', 'YOLO', 'WebSocket'],
    url: 'https://github.com/ManasPl/dl-autonomous-vehicle',
    demoUrl: null,
    note: 'hardware project — no hosted demo',
  },
]

function ProjectCard({ p }) {
  const ref = useReveal()
  return (
    <div className="card reveal" ref={ref}>
      <h3>{p.title}</h3>
      <p>{p.desc}</p>
      <div className="stack">
        {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
      </div>
      {(p.demoUrl || p.url) && (
        <div className="projectlinks">
          {p.demoUrl && (
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">Live ↗</a>
          )}
          {p.url && (
            <a href={p.url} target="_blank" rel="noopener noreferrer">Code ↗</a>
          )}
        </div>
      )}
      {p.note && (
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', marginTop: 10 }}>
          // {p.note}
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  const titleRef = useReveal()
  return (
    <section id="projects">
      <div className="wrap">
        <div className="sectionlabel">// stage: projects</div>
        <h2 className="sectiontitle reveal" ref={titleRef}>Projects</h2>
        <div className="projects">
          {PROJECTS.map((p) => <ProjectCard p={p} key={p.title} />)}
        </div>
      </div>
    </section>
  )
}
