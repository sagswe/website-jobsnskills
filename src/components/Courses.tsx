import { useEffect, useRef, useState } from 'react'

function useScrollReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible] as const
}

export interface Course {
  id: string
  iconClass: string
  icon: string
  title: string
  desc: string
  badges: { label: string; cls?: string }[]
  modules: { title: string; topics: string }[]
  footer: { icon: React.ReactNode; text: string }[]
  tracks?: { label: string; moduleIdx: number }[]
  duration?: string
  footerExtra: string
}

export const COURSES: Course[] = [
  {
    id: 'python',
    iconClass: 'python',
    icon: '🐍',
    title: 'Python & Data Structures & Algorithms',
    desc: 'From Python fundamentals to mastering DSA for top tech interview rounds and competitive coding.',
    badges: [
      { label: 'Beginner → Advanced' },
      { label: '200+ hrs', cls: 'orange' },
      { label: 'Interview Ready', cls: 'green' },
    ],
    modules: [
      { title: 'Python Fundamentals', topics: 'Variables & data types · Control flow (if/else, loops) · Functions & scope · File I/O · Exception handling · List/dict/set comprehensions' },
      { title: 'Object-Oriented Programming', topics: 'Classes & objects · Inheritance & polymorphism · Magic/dunder methods · Decorators & class methods · Abstract classes & interfaces' },
      { title: 'Linear Data Structures', topics: 'Arrays & dynamic arrays · Linked lists (singly, doubly, circular) · Stacks & queues · Deques · Priority queues & heaps' },
      { title: 'Non-Linear Data Structures', topics: 'Binary trees & BST · AVL & Red-Black trees · Tries & suffix trees · Hash tables & collision handling · Graphs (adjacency list/matrix)' },
      { title: 'Algorithms & Complexity', topics: 'Sorting (Merge, Quick, Heap, Tim) · Searching (Binary, BFS, DFS) · Two-pointer & sliding window · Big-O / Space-time analysis' },
      { title: 'Advanced Problem Solving', topics: 'Recursion & backtracking · Dynamic programming (memoization, tabulation) · Greedy algorithms · Graph algorithms (Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal)' },
    ],
    footer: [
      { icon: <ClockIcon />, text: '200+ hours' },
      { icon: <UsersIcon />, text: 'All Levels' },
      { icon: <PulseIcon />, text: '100+ Practice Problems' },
    ],
    duration: '200+',
    footerExtra: '',
  },
  {
    id: 'aiml',
    iconClass: 'aiml',
    icon: '🤖',
    title: 'Artificial Intelligence & Machine Learning',
    desc: 'End-to-end ML engineering — from maths foundations to deploying production-grade models and LLM apps.',
    badges: [
      { label: 'Intermediate' },
      { label: '300+ hrs', cls: 'orange' },
      { label: 'Gen AI + Agents', cls: 'pink' },
    ],
    modules: [
      { title: 'Mathematical Foundations', topics: 'Linear algebra (vectors, matrices, eigenvalues) · Probability & statistics · Calculus for backpropagation · Optimization concepts (gradient descent, Adam)' },
      { title: 'Classical Machine Learning', topics: 'Supervised: Regression, SVM, Decision Trees, Random Forests, XGBoost · Unsupervised: K-Means, DBSCAN, PCA · Model evaluation & cross-validation · Feature engineering & selection' },
      { title: 'Deep Learning', topics: 'Neural network architectures · CNNs for image recognition · RNNs & LSTMs for sequences · Attention mechanism & Transformers · Transfer learning & fine-tuning' },
      { title: 'Natural Language Processing', topics: 'Text preprocessing & embeddings · BERT, GPT & LLM fundamentals · Prompt engineering · RAG (Retrieval-Augmented Generation) · LangChain & vector databases' },
      { title: 'Agentic AI & Harness Engineering', topics: 'Agent foundations: reasoning, planning & action loops · Tool and function calling · MCP servers & external system integration · Context engineering, memory & state management · Single-agent, multi-agent & human-in-the-loop workflows · Harness engineering: scaffolding, permissions, sandboxing, retries & recovery · Guardrails, tracing, observability & cost controls · Agent evaluation, testing & production reliability' },
      { title: 'MLOps & Deployment', topics: 'Experiment tracking (MLflow) · Model versioning · REST API serving with FastAPI · Docker containers for ML · CI/CD for ML pipelines · Monitoring & drift detection' },
    ],
    footer: [
      { icon: <ClockIcon />, text: '300+ hours' },
      { icon: <FileIcon />, text: '6 Capstone Projects' },
      { icon: <PulseIcon />, text: 'PyTorch · TensorFlow · HuggingFace' },
    ],
    duration: '300+',
    footerExtra: '',
  },
  {
    id: 'de',
    iconClass: 'de',
    icon: '⚙️',
    title: 'Data Engineering',
    desc: 'Build modern data platforms using the most in-demand cloud and open-source tools used in the industry today.',
    badges: [
      { label: 'Intermediate' },
      { label: '250+ hrs', cls: 'orange' },
      { label: 'Cloud + On-prem', cls: 'green' },
    ],
    modules: [
      { title: 'Snowflake — Cloud Data Warehouse', topics: 'Snowflake architecture (multi-cluster, virtual warehouses) · Databases, schemas & tables · Advanced SQL in Snowflake · Time Travel & Fail-safe · Streams & Tasks for CDC · Data sharing & Marketplace · Snowpark (Python in Snowflake)' },
      { title: 'Databricks — Unified Analytics Platform', topics: 'Apache Spark fundamentals (RDDs, DataFrames, Spark SQL) · Delta Lake (ACID transactions, schema evolution, Z-ordering) · Databricks notebooks & clusters · Jobs & Workflows automation · Unity Catalog for data governance · Delta Live Tables (DLT) pipelines' },
      { title: 'Microsoft Fabric — All-in-One Analytics', topics: 'OneLake architecture & Lakehouse design · Data Factory for ETL/ELT pipelines · Synapse Data Engineering & Spark notebooks · Warehouse & SQL analytics · Real-time analytics with KQL · Power BI integration & semantic models' },
      { title: 'dbt — Data Build Tool', topics: 'dbt project structure & models (views, tables, incremental) · Sources, seeds & snapshots · Jinja templating & macros · Schema tests & custom tests · dbt docs & lineage graphs · dbt Cloud vs dbt Core · Integration with Snowflake & Databricks' },
      { title: 'Apache Airflow — Workflow Orchestration', topics: 'DAG design principles · Python Operator, BashOperator, SQLOperator · XComs for inter-task communication · Connections & Variables · Scheduling & cron expressions · Task dependencies & branching · Monitoring & alerting · Astronomer / MWAA deployment' },
    ],
    tracks: [
      { label: '❄️ Snowflake', moduleIdx: 0 },
      { label: '🔥 Databricks', moduleIdx: 1 },
      { label: '🟦 Microsoft Fabric', moduleIdx: 2 },
      { label: '🔧 dbt', moduleIdx: 3 },
      { label: '🌬️ Apache Airflow', moduleIdx: 4 },
    ],
    footer: [
      { icon: <ClockIcon />, text: '250+ hours' },
      { icon: <MonitorIcon />, text: '5 Cloud Tools' },
      { icon: <BoxIcon />, text: 'End-to-end Pipelines' },
    ],
    duration: '250+',
    footerExtra: '',
  },
  {
    id: 'cybersecurity',
    iconClass: 'cybersecurity',
    icon: '🛡️',
    title: 'Cyber Security',
    desc: 'Secure networks and systems, manage access, and investigate security alerts with tools used by security teams.',
    badges: [
      { label: 'Beginner → Intermediate' },
      { label: 'Hands-on Labs', cls: 'orange' },
      { label: 'SOC & Network Security', cls: 'green' },
    ],
    modules: [
      { title: 'Security & Networking Foundations', topics: 'Confidentiality, integrity & availability · TCP/IP, DNS & HTTP · Common threats & security controls · Asset inventory & risk assessment' },
      { title: 'Kali Linux & Bash Scripting', topics: 'Linux filesystem & permissions · Users, processes & system logs · Bash variables, loops & functions · Automating log review and configuration checks' },
      { title: 'Network Inventory & Exposure Assessment', topics: 'Nmap for authorized host and service inventory · Comparing exposed services against an approved baseline · Metasploit overview and detection using sample security logs · Remediation priorities' },
      { title: 'Network Defense with pfSense', topics: 'Firewall rules & logging · VLANs & network segmentation · Network address translation (NAT) · VPN fundamentals · Reviewing firewall policy' },
      { title: 'Cryptography & Encryption Algorithms', topics: 'Symmetric encryption with AES · Asymmetric cryptography with RSA & ECC · Hashing with SHA-256 · Digital signatures & certificates · TLS & key management' },
      { title: 'Identity & Privileged Access', topics: 'Role-based access control (RBAC) · Least privilege & multi-factor authentication · Privileged access management (PAM) with CyberArk · Credential vaulting, rotation & session auditing' },
      { title: 'Security Operations with Splunk & Wazuh', topics: 'Security operations center (SOC) workflows · Security information and event management (SIEM) · Log ingestion, SPL searches & dashboards in Splunk · Wazuh endpoint monitoring & file integrity alerts' },
      { title: 'Incident Response Lab', topics: 'Alert triage & escalation · Correlating firewall, endpoint & authentication logs · Building an incident timeline · Containment, recovery & reporting' },
    ],
    footer: [
      { icon: <MonitorIcon />, text: 'Security Monitoring' },
      { icon: <UsersIcon />, text: 'Identity & Access Management' },
      { icon: <PulseIcon />, text: 'Incident Response' },
    ],
    footerExtra: '',
  },
]

export default function Courses() {
  const [open, setOpen] = useState<string | null>(null)
  const [headerRef, headerVisible] = useScrollReveal()
  const [gridRef, gridVisible] = useScrollReveal(0.05)

  return (
    <section id="courses">
      <div className="container">
        <div
          className="courses-header"
          ref={headerRef as React.RefObject<HTMLDivElement>}
        >
          <span className={`section-tag will-anim${headerVisible ? ' in-view' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
            </svg>
            Our Courses
          </span>
          <h2 className={`section-title will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.1s' } as React.CSSProperties}>
            Curriculum Designed<br/>for the Industry
          </h2>
          <p className={`section-sub will-anim${headerVisible ? ' in-view' : ''}`} style={{ '--anim-delay': '0.2s' } as React.CSSProperties}>
            Each course is built around real-world workflows, not just theory. Click a course to explore its full curriculum.
          </p>
        </div>

        <div
          className="courses-grid"
          ref={gridRef as React.RefObject<HTMLDivElement>}
        >
          {COURSES.map((course, ci) => (
            <div
              key={course.id}
              className={`course-card will-anim-scale${gridVisible ? ' in-view' : ''}${open === course.id ? ' open' : ''}`}
              style={{ '--anim-delay': `${ci * 0.1}s` } as React.CSSProperties}
            >
              <div className="course-header" onClick={() => setOpen(o => o === course.id ? null : course.id)}>
                <div className={`course-icon ${course.iconClass}`}>{course.icon}</div>
                <div className="course-meta">
                  <div className="course-title">{course.title}</div>
                  <div className="course-desc">{course.desc}</div>
                  <div className="course-badges">
                    {course.badges.map((b, i) => (
                      <span key={i} className={`badge${b.cls ? ` ${b.cls}` : ''}`}>{b.label}</span>
                    ))}
                  </div>
                </div>
                <div className="expand-control">
                  <div className="expand-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </div>
                  <span className="expand-hand" aria-hidden="true">👆</span>
                </div>
              </div>
              <div className="course-body">
                <div className="course-body-content">
                  <div className="module-list">
                    {course.modules.map((mod, mi) => {
                      const trackBefore = course.tracks?.find(t => t.moduleIdx === mi)
                      return (
                        <React.Fragment key={mi}>
                          {trackBefore && <p className="track-label">{trackBefore.label}</p>}
                          <div className="module">
                            <div className="module-num">{String(mi + 1).padStart(2, '0')}</div>
                            <div className="module-content">
                              <div className="module-title">{mod.title}</div>
                              <div className="module-topics">{mod.topics}</div>
                            </div>
                          </div>
                        </React.Fragment>
                      )
                    })}
                  </div>
                  <div className="divider" />
                  <div className="course-footer">
                    {course.footer.map((f, i) => (
                      <div key={i} className="course-detail">{f.icon}{f.text}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import React from 'react'
function ClockIcon()   { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> }
function UsersIcon()   { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> }
function PulseIcon()   { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> }
function FileIcon()    { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> }
function MonitorIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg> }
function BoxIcon()     { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg> }
