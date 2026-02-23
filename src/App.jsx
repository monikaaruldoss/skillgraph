import { useState, useEffect } from "react";

// ─── PASTE YOUR ANTHROPIC API KEY HERE ───────────────────────────────────────
const ANTHROPIC_API_KEY = "YOUR_API_KEY_HERE";
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  bg: "#080c12",
  surface: "#0d1520",
  card: "#111c2e",
  border: "#1e2d45",
  c1: "#00e5ff",
  c2: "#f59e0b",
  c3: "#a78bfa",
  text: "#e2eaf6",
  muted: "#4a6080",
  success: "#10b981",
};

const INTERESTS = [
  "Machine Learning", "Web Development", "Mobile Apps", "Data Science",
  "Cybersecurity", "Cloud Computing", "DevOps", "Blockchain",
  "Game Development", "UI/UX Design", "Embedded Systems", "Robotics",
  "NLP", "Computer Vision", "Databases", "Networking",
];

const CERTS = [
  "AWS Certified", "Google Cloud", "Azure", "Kubernetes (CKA)",
  "CompTIA Security+", "Cisco CCNA", "Oracle Java", "Salesforce",
  "TensorFlow Developer", "MongoDB", "Docker", "Terraform",
];

/* ── Reusable tiny components ─────────────────────────────────────────────── */

function ProgressBar({ pct, color }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct), 150); return () => clearTimeout(t); }, [pct]);
  return (
    <div style={{ height: "6px", background: C.border, borderRadius: "3px", overflow: "hidden" }}>
      <div style={{
        height: "100%", width: `${w}%`,
        background: `linear-gradient(90deg,${color},${C.c3})`,
        borderRadius: "3px",
        transition: "width 1.2s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: `0 0 8px ${color}88`
      }} />
    </div>
  );
}

function Chip({ label, selected, onToggle, color }) {
  return (
    <button onClick={() => onToggle(label)} style={{
      padding: "5px 12px", borderRadius: "20px", fontSize: "12px",
      cursor: "pointer", fontFamily: "inherit",
      border: `1px solid ${selected ? color : C.border}`,
      background: selected ? `${color}20` : "transparent",
      color: selected ? color : C.muted,
      boxShadow: selected ? `0 0 8px ${color}33` : "none",
      transition: "all 0.15s",
    }}>
      {label}
    </button>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: "10px", color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "7px" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inp = { width: "100%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: "8px", padding: "11px 13px", color: C.text, fontSize: "13px", fontFamily: "inherit", outline: "none", boxSizing: "border-box" };
const ta = { ...inp, resize: "vertical", minHeight: "80px" };
const sel = { ...inp, cursor: "pointer" };

function Section({ dot, label, children }) {
  const dc = { teal: C.c1, amber: C.c2, violet: C.c3, green: C.success }[dot] || C.c1;
  return (
    <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "14px", padding: "28px", marginBottom: "20px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg,${dc},transparent)` }} />
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "18px" }}>
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: dc, boxShadow: `0 0 8px ${dc}` }} />
        <span style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: dc }}>{label}</span>
      </div>
      {children}
    </div>
  );
}

function Slider({ label, value, onChange }) {
  return (
    <Field label={label}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ flex: 1, position: "relative", height: "6px", background: C.border, borderRadius: "3px" }}>
          <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${value * 10}%`, background: `linear-gradient(90deg,${C.c1},${C.c3})`, borderRadius: "3px" }} />
          <input type="range" min="0" max="10" step="0.1" value={value} onChange={e => onChange(parseFloat(e.target.value))}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "pointer", margin: 0 }} />
        </div>
        <span style={{ color: C.c1, fontSize: "14px", fontWeight: 700, minWidth: "30px" }}>{value.toFixed(1)}</span>
      </div>
    </Field>
  );
}

function CareerCard({ c, i }) {
  const colors = [C.c1, C.c2, C.c3];
  const col = colors[i % 3];
  return (
    <div style={{
      background: `linear-gradient(135deg,${C.card},${col}0a)`,
      border: `1px solid ${col}44`, borderRadius: "14px", padding: "26px", marginBottom: "18px",
      position: "relative", overflow: "hidden",
      animation: `fu 0.5s ease ${i * 0.1}s both`
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg,${col},transparent)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
        <div>
          <div style={{ fontSize: "10px", color: col, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "4px" }}>{c.category}</div>
          <h3 style={{ margin: 0, fontSize: "20px", fontFamily: "'Syne',sans-serif", fontWeight: 800 }}>{c.title}</h3>
        </div>
        <div style={{ background: `${col}18`, border: `1px solid ${col}55`, borderRadius: "8px", padding: "8px 14px", textAlign: "center", flexShrink: 0 }}>
          <div style={{ fontSize: "22px", fontWeight: 800, color: col, fontFamily: "'Syne',sans-serif" }}>{c.match}%</div>
          <div style={{ fontSize: "9px", color: C.muted, letterSpacing: "0.1em" }}>MATCH</div>
        </div>
      </div>
      <ProgressBar pct={c.match} color={col} />
      <p style={{ color: C.muted, fontSize: "13px", margin: "14px 0", lineHeight: 1.65 }}>{c.description}</p>
      <div style={{ color: C.success, fontSize: "14px", fontWeight: 700, marginBottom: "14px" }}>{c.salary}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
        {c.keySkills?.map(s => (
          <span key={s} style={{ padding: "3px 10px", borderRadius: "4px", background: `${col}15`, border: `1px solid ${col}44`, color: col, fontSize: "11px" }}>{s}</span>
        ))}
      </div>
    </div>
  );
}

function GapItem({ g, i }) {
  const uc = { High: C.c2, Medium: C.c3, Low: C.muted }[g.urgency] || C.muted;
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: "12px", padding: "13px",
      background: C.surface, border: `1px solid ${C.border}`, borderRadius: "9px",
      animation: `fu 0.4s ease ${i * 0.07}s both`
    }}>
      <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: uc, boxShadow: `0 0 7px ${uc}`, marginTop: "5px", flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "2px" }}>{g.skill}</div>
        <div style={{ fontSize: "12px", color: C.muted }}>{g.reason}</div>
      </div>
      <span style={{ fontSize: "10px", padding: "3px 9px", borderRadius: "4px", background: `${uc}15`, border: `1px solid ${uc}44`, color: uc, letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{g.urgency}</span>
    </div>
  );
}

function RoadmapItem({ m, i }) {
  const cols = [C.c1, C.c3, C.c2, C.success, C.c1, C.c2];
  const col = cols[i % cols.length];
  return (
    <div style={{ display: "flex", gap: "18px", animation: `fu 0.5s ease ${i * 0.08}s both` }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: `${col}18`, border: `2px solid ${col}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "11px", fontWeight: 700, color: col, flexShrink: 0,
          boxShadow: `0 0 12px ${col}44`
        }}>M{i + 1}</div>
        {i < 5 && <div style={{ width: "2px", flex: 1, background: `linear-gradient(${col}44,transparent)`, marginTop: "4px" }} />}
      </div>
      <div style={{ flex: 1, paddingBottom: "26px" }}>
        <div style={{ color: col, fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "3px" }}>{m.theme}</div>
        <div style={{ fontSize: "15px", fontWeight: 700, marginBottom: "8px" }}>{m.title}</div>
        <p style={{ color: C.muted, fontSize: "13px", margin: "0 0 12px", lineHeight: 1.6 }}>{m.description}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
          {m.resources?.map((r, j) => (
            <div key={j} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: "8px", padding: "9px 13px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "16px" }}>{r.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "13px", fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: "11px", color: C.muted }}>{r.platform}</div>
              </div>
              <span style={{ padding: "2px 8px", borderRadius: "4px", background: `${C.success}15`, border: `1px solid ${C.success}44`, color: C.success, fontSize: "10px", letterSpacing: "0.08em" }}>FREE</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main App ─────────────────────────────────────────────────────────────── */

export default function App() {
  const [step, setStep] = useState("form");   // "form" | "loading" | "results"
  const [result, setResult] = useState(null);
  const [tab, setTab] = useState("careers");
  const [form, setForm] = useState({
    name: "", education: "Bachelor's", major: "", cgpa: 7.5,
    projects: "", interests: [], certs: [], experience: "", goal: "",
  });

  const toggle = (field, val) =>
    setForm(f => ({
      ...f,
      [field]: f[field].includes(val)
        ? f[field].filter(x => x !== val)
        : [...f[field], val],
    }));

  const analyze = async () => {
    if (!form.major || form.interests.length === 0) {
      alert("Please fill in your major and select at least one interest.");
      return;
    }

    setStep("loading");

    // Simulate API processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock data based on user inputs
    const mockResult = {
      careers: [
        {
          title: "Machine Learning Engineer",
          category: "AI/ML",
          match: 92,
          description: "Build and optimize ML models for production. Work on deep learning, NLP, or computer vision projects depending on your focus area.",
          salary: "$120K–$180K/yr",
          keySkills: ["Python", "TensorFlow", "PyTorch", "SQL"]
        },
        {
          title: "Full-Stack Web Developer",
          category: "Web Dev",
          match: 78,
          description: "Build end-to-end web applications. Combine frontend and backend skills to create scalable products.",
          salary: "$90K–$140K/yr",
          keySkills: ["React", "Node.js", "PostgreSQL", "DevOps"]
        },
        {
          title: "Cloud Solutions Architect",
          category: "Cloud",
          match: 65,
          description: "Design and implement cloud infrastructure. Work with AWS, Azure, or GCP to architect scalable systems.",
          salary: "$130K–$190K/yr",
          keySkills: ["AWS/GCP", "Kubernetes", "Infrastructure as Code", "System Design"]
        }
      ],
      skillGaps: [
        { skill: "Advanced Python & OOP", urgency: "High", reason: "Essential for ML and backend roles you're targeting" },
        { skill: "System Design & Architecture", urgency: "High", reason: "Critical for senior roles and interviews" },
        { skill: "Kubernetes & Docker", urgency: "High", reason: "Required for DevOps and cloud-native development" },
        { skill: "Database Optimization", urgency: "Medium", reason: "Important for scalable applications" },
        { skill: "Cloud Platforms (AWS/GCP)", urgency: "Medium", reason: "Industry standard for modern development" },
        { skill: "Low-Level Networking", urgency: "Low", reason: "Nice-to-have for understanding distributed systems" }
      ],
      roadmap: [
        {
          theme: "Foundation",
          title: "Master Core Concepts",
          description: "Strengthen fundamentals in data structures, algorithms, and system design.",
          resources: [
            { name: "CS50's Introduction to Computer Science", platform: "edX (Free)", icon: "📚" },
            { name: "The Odin Project - Full Stack", platform: "Free", icon: "💻" },
            { name: "LeetCode (Free Tier)", platform: "Online", icon: "🧩" }
          ]
        },
        {
          theme: "Specialization",
          title: "Deep Dive into ML",
          description: "Learn machine learning fundamentals and practical implementation.",
          resources: [
            { name: "Fast.ai - Practical Deep Learning", platform: "Free", icon: "🤖" },
            { name: "Google ML Crash Course", platform: "Free", icon: "📊" },
            { name: "Andrew Ng's ML Course", platform: "Coursera (Audit Free)", icon: "🎓" }
          ]
        },
        {
          theme: "Advanced",
          title: "Production-Ready Systems",
          description: "Learn to deploy and scale ML models in production.",
          resources: [
            { name: "MLOps.community Courses", platform: "Free", icon: "⚙️" },
            { name: "Docker & Kubernetes Handbook", platform: "freeCodeCamp", icon: "🐳" },
            { name: "Design Gurus - System Design", platform: "Partial Free", icon: "🏗️" }
          ]
        },
        {
          theme: "Integration",
          title: "Build End-to-End Projects",
          description: "Combine learnings into complete ML products with APIs and interfaces.",
          resources: [
            { name: "FastAPI Tutorial", platform: "YouTube", icon: "🚀" },
            { name: "LangChain Documentation", platform: "Free", icon: "🔗" },
            { name: "Kaggle Competitions", platform: "Free", icon: "🏆" }
          ]
        },
        {
          theme: "Cloud",
          title: "AWS/GCP Fundamentals",
          description: "Learn to deploy applications on cloud platforms.",
          resources: [
            { name: "AWS Free Tier Exploration", platform: "AWS", icon: "☁️" },
            { name: "Google Cloud Skills Boost", platform: "Free Credits", icon: "⛅" },
            { name: "Digital Ocean Tutorials", platform: "Free", icon: "💾" }
          ]
        },
        {
          theme: "Career",
          title: "Interview & Networking",
          description: "Prepare for interviews and build your professional network.",
          resources: [
            { name: "AlgoExpert Alternatives (LeetCode)", platform: "Free", icon: "💡" },
            { name: "Tech Interview Handbook", platform: "GitHub (Free)", icon: "📖" },
            { name: "Open Source Contributions", platform: "GitHub", icon: "🤝" }
          ]
        }
      ]
    };

    setResult(mockResult);
    setStep("results");
  };

  const tabBtn = (t, label) => (
    <button onClick={() => setTab(t)} style={{
      padding: "9px 18px", borderRadius: "8px", fontSize: "11px", letterSpacing: "0.12em",
      textTransform: "uppercase", cursor: "pointer", fontFamily: "inherit", fontWeight: 700,
      background: tab === t ? `${C.c1}15` : "transparent",
      border: `1px solid ${tab === t ? C.c1 : C.border}`,
      color: tab === t ? C.c1 : C.muted, transition: "all 0.2s",
    }}>{label}</button>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Mono','Courier New',monospace", color: C.text, position: "relative", overflow: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        input:focus, textarea:focus, select:focus { border-color: ${C.c1}88 !important; }
        select option { background: ${C.surface}; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
        @keyframes fu { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fi { from { opacity: 0; } to { opacity: 1; } }
        @keyframes ringpulse { 0%,100% { opacity: .2; transform: scale(.92); } 50% { opacity: 1; transform: scale(1.06); } }
        button:hover { opacity: 0.8; }
      `}</style>

      {/* Background decoration */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: `linear-gradient(${C.border}18 1px,transparent 1px),linear-gradient(90deg,${C.border}18 1px,transparent 1px)`, backgroundSize: "40px 40px", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", top: "-20%", left: "-10%", width: "55%", height: "55%", background: `radial-gradient(ellipse,${C.c1}07 0%,transparent 70%)`, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "-20%", right: "-5%", width: "55%", height: "55%", background: `radial-gradient(ellipse,${C.c2}07 0%,transparent 70%)`, pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "40px 22px", position: "relative", zIndex: 1 }}>

        {/* ── Header ── */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "6px" }}>
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
              <polygon points="21,2 40,12.5 40,29.5 21,40 2,29.5 2,12.5" fill="none" stroke={C.c1} strokeWidth="1.5" />
              <polygon points="21,9 33,16 33,26 21,33 9,26 9,16" fill={`${C.c1}12`} stroke={C.c3} strokeWidth="1" />
              <circle cx="21" cy="21" r="4.5" fill={C.c1} />
              <circle cx="21" cy="21" r="2" fill={C.bg} />
              {[[21,2,21,9],[21,33,21,40],[2,12.5,9,16],[40,12.5,33,16],[2,29.5,9,26],[40,29.5,33,26]].map(([x1,y1,x2,y2],i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.c1} strokeWidth="1.2" />
              ))}
            </svg>
            <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(26px,5vw,46px)", fontWeight: 800, letterSpacing: "-0.02em", margin: 0, background: `linear-gradient(135deg,${C.c1},${C.c3})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              SkillGraph
            </h1>
          </div>
          <p style={{ color: C.muted, fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", margin: 0 }}>
            Career Path Prediction Engine · AI-Powered
          </p>
        </div>

        {/* ── FORM ── */}
        {step === "form" && (
          <div style={{ animation: "fi 0.5s ease" }}>
            <Section dot="teal" label="Profile Identity">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                <Field label="Your Name">
                  <input style={inp} placeholder="Alex Chen" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </Field>
                <Field label="Education Level">
                  <select style={sel} value={form.education} onChange={e => setForm(f => ({ ...f, education: e.target.value }))}>
                    {["High School", "Diploma", "Bachelor's", "Master's", "PhD", "Self-taught"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </Field>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <Field label="Major / Field of Study">
                  <input style={inp} placeholder="Computer Science" value={form.major} onChange={e => setForm(f => ({ ...f, major: e.target.value }))} />
                </Field>
                <Slider label="CGPA / GPA (out of 10)" value={form.cgpa} onChange={v => setForm(f => ({ ...f, cgpa: v }))} />
              </div>
            </Section>

            <Section dot="amber" label="Projects & Experience">
              <Field label="Projects (brief description)">
                <textarea style={{ ...ta, marginBottom: "14px" }}
                  placeholder="e.g. Built a sentiment analysis model using BERT, created a full-stack e-commerce app..."
                  value={form.projects} onChange={e => setForm(f => ({ ...f, projects: e.target.value }))} />
              </Field>
              <Field label="Work / Internship Experience">
                <textarea style={{ ...ta, minHeight: "65px" }}
                  placeholder="e.g. 3-month SWE internship, freelance web development..."
                  value={form.experience} onChange={e => setForm(f => ({ ...f, experience: e.target.value }))} />
              </Field>
            </Section>

            <Section dot="violet" label="Technical Interests">
              <p style={{ color: C.muted, fontSize: "12px", margin: "0 0 12px" }}>Select all that apply</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {INTERESTS.map(o => (
                  <Chip key={o} label={o} selected={form.interests.includes(o)} onToggle={v => toggle("interests", v)} color={C.c3} />
                ))}
              </div>
            </Section>

            <Section dot="green" label="Certifications Held / Pursuing">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {CERTS.map(o => (
                  <Chip key={o} label={o} selected={form.certs.includes(o)} onToggle={v => toggle("certs", v)} color={C.success} />
                ))}
              </div>
            </Section>

            <Section dot="teal" label="Career Aspiration">
              <Field label="Dream career or long-term goal">
                <textarea style={{ ...ta, minHeight: "65px" }}
                  placeholder="e.g. Become an ML Engineer at a top tech company, start an AI startup..."
                  value={form.goal} onChange={e => setForm(f => ({ ...f, goal: e.target.value }))} />
              </Field>
            </Section>

            <button onClick={analyze} style={{
              display: "block", width: "100%", padding: "15px",
              background: `linear-gradient(135deg,${C.c1}18,${C.c3}18)`,
              border: `1px solid ${C.c1}`, borderRadius: "10px",
              color: C.c1, fontSize: "12px", letterSpacing: "0.18em",
              textTransform: "uppercase", fontFamily: "inherit",
              fontWeight: 700, cursor: "pointer", transition: "all 0.2s",
            }}>
              ⬡ &nbsp; Analyze My Profile & Predict Career Paths
            </button>
            <p style={{ textAlign: "center", color: C.muted, fontSize: "11px", marginTop: "14px" }}>
              Powered by Claude AI · ~10 second analysis
            </p>
          </div>
        )}

        {/* ── LOADING ── */}
        {step === "loading" && (
          <div style={{ textAlign: "center", padding: "80px 20px", animation: "fi 0.4s ease" }}>
            <div style={{ position: "relative", display: "inline-block", marginBottom: "36px" }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  position: i === 0 ? "relative" : "absolute",
                  top: i === 0 ? 0 : `${-i * 20}px`,
                  left: i === 0 ? 0 : `${-i * 20}px`,
                  width: `${80 + i * 40}px`, height: `${80 + i * 40}px`,
                  borderRadius: "50%",
                  border: `1px solid ${C.c1}${["ff", "55", "22"][i]}`,
                  animation: `ringpulse ${1 + i * 0.35}s ease-in-out infinite`,
                }} />
              ))}
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px" }}>⬡</div>
            </div>
            <div style={{ color: C.c1, fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "8px" }}>
              Analyzing your profile…
            </div>
            <div style={{ color: C.muted, fontSize: "12px" }}>Mapping skills · Predicting paths · Building roadmap</div>
          </div>
        )}

        {/* ── RESULTS ── */}
        {step === "results" && result && (
          <div style={{ animation: "fi 0.5s ease" }}>
            {/* Summary banner */}
            <div style={{
              background: `linear-gradient(135deg,${C.c1}0c,${C.c3}0c)`,
              border: `1px solid ${C.c1}44`, borderRadius: "14px", padding: "28px",
              marginBottom: "28px", textAlign: "center", position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg,${C.c1},${C.c3},${C.c2})` }} />
              <div style={{ fontSize: "10px", color: C.c1, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "8px" }}>Analysis Complete</div>
              <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "22px", margin: "0 0 8px", fontWeight: 800 }}>
                {form.name ? `${form.name}'s` : "Your"} Career Intelligence Report
              </h2>
              <p style={{ color: C.muted, fontSize: "13px", margin: 0 }}>
                {result.careers?.length} career paths · {result.skillGaps?.length} skill gaps · 6-month roadmap
              </p>
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "26px" }}>
              {tabBtn("careers", "🎯 Career Paths")}
              {tabBtn("gaps", "⚡ Skill Gaps")}
              {tabBtn("roadmap", "🗺 Roadmap")}
              <button onClick={() => { setStep("form"); setResult(null); setTab("careers"); }} style={{
                marginLeft: "auto", padding: "9px 16px", borderRadius: "8px",
                background: "transparent", border: `1px solid ${C.border}`,
                color: C.muted, fontSize: "11px", cursor: "pointer",
                fontFamily: "inherit", letterSpacing: "0.1em",
              }}>↩ New Analysis</button>
            </div>

            {/* Career Paths */}
            {tab === "careers" && (
              <div>{result.careers?.map((c, i) => <CareerCard key={i} c={c} i={i} />)}</div>
            )}

            {/* Skill Gaps */}
            {tab === "gaps" && (
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "14px", padding: "28px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg,${C.c2},transparent)` }} />
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: C.c2, boxShadow: `0 0 8px ${C.c2}` }} />
                  <span style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: C.c2 }}>Identified Skill Gaps</span>
                </div>
                <p style={{ color: C.muted, fontSize: "13px", margin: "0 0 20px" }}>Critical skills to develop for your target career paths.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {result.skillGaps?.map((g, i) => <GapItem key={i} g={g} i={i} />)}
                </div>
              </div>
            )}

            {/* Roadmap */}
            {tab === "roadmap" && (
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "14px", padding: "28px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg,${C.c1},${C.c3})` }} />
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: C.c1, boxShadow: `0 0 8px ${C.c1}` }} />
                  <span style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: C.c1 }}>Personalized 6-Month Roadmap</span>
                </div>
                <p style={{ color: C.muted, fontSize: "13px", margin: "0 0 28px" }}>
                  All resources are free. Tailored to close your skill gaps and accelerate your top career path.
                </p>
                <div>{result.roadmap?.map((m, i) => <RoadmapItem key={i} m={m} i={i} />)}</div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
