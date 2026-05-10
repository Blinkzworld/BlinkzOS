import { useState, useEffect, useRef } from "react";
import {
  AlertTriangle, CheckCircle, TrendingUp, Users, Shield, Activity,
  BarChart2, Settings, ChevronRight, Zap, Eye, ArrowRight, X, Menu,
  Plus, Bell, LogOut, Lock, Star, Home, FileText, ChevronDown
} from "lucide-react";

/* ─── PALETTE ─────────────────────────────────── */
const C = {
  navy:      "#0D1B3E",
  navyLight: "#12244F",
  brand:     "#1B4F8C",
  accent:    "#2E86C1",
  gold:      "#F0A500",
  goldSoft:  "#FEF9C3",
  white:     "#FFFFFF",
  off:       "#F7F9FC",
  dark:      "#1A1A2E",
  mid:       "#4A5568",
  light:     "#94A3B8",
  border:    "#E2E8F0",
  green:     "#10B981",
  greenSoft: "#D1FAE5",
  red:       "#EF4444",
  redSoft:   "#FEE2E2",
  amber:     "#F59E0B",
  amberSoft: "#FEF3C7",
};
const FH = "'Plus Jakarta Sans', sans-serif";
const FB = "'DM Sans', sans-serif";

/* ─── MOCK DATA ────────────────────────────────── */
const PROCESSES = [
  { id:1, name:"Sales Pipeline",       cat:"Sales",      owner:"Founder",  critical:true,  status:"owned"   },
  { id:2, name:"Lead Generation",      cat:"Marketing",  owner:"Founder",  critical:true,  status:"owned"   },
  { id:3, name:"Customer Support",     cat:"Support",    owner:"—",        critical:true,  status:"unowned" },
  { id:4, name:"Invoice & Billing",    cat:"Finance",    owner:"Founder",  critical:true,  status:"owned"   },
  { id:5, name:"Team Onboarding",      cat:"HR",         owner:"—",        critical:false, status:"unowned" },
  { id:6, name:"Operations Review",    cat:"Operations", owner:"Sarah T.", critical:true,  status:"owned"   },
  { id:7, name:"Supplier Management",  cat:"Operations", owner:"Founder",  critical:true,  status:"owned"   },
  { id:8, name:"Content & Social",     cat:"Marketing",  owner:"—",        critical:false, status:"unowned" },
];
const ALERTS = [
  { type:"critical", msg:"3 critical processes have no assigned owner" },
  { type:"warning",  msg:"Founder controls 70% of critical operations" },
  { type:"warning",  msg:"Customer Support process is undocumented"   },
  { type:"info",     msg:"Operational Health improved +4% this week"  },
];

/* ─── HELPERS ──────────────────────────────────── */
const Pill = ({ children, color = C.brand, bg }) => (
  <span style={{ display:"inline-flex", alignItems:"center", gap:6,
    background: bg || color+"18", color, borderRadius:20, padding:"4px 12px",
    fontSize:12, fontFamily:FB, fontWeight:600, letterSpacing:"0.04em" }}>
    {children}
  </span>
);

const Btn = ({ children, variant="primary", onClick, style={} }) => {
  const base = { display:"inline-flex", alignItems:"center", gap:8, borderRadius:10,
    fontFamily:FH, fontWeight:700, fontSize:15, cursor:"pointer", transition:"all 0.2s", border:"none" };
  const variants = {
    primary: { background:C.gold, color:C.dark, padding:"13px 28px", boxShadow:"0 4px 15px rgba(240,165,0,0.35)" },
    outline: { background:"transparent", color:C.white, padding:"12px 26px", border:`1.5px solid rgba(255,255,255,0.35)` },
    outlineBlue: { background:"transparent", color:C.brand, padding:"12px 26px", border:`1.5px solid ${C.brand}` },
    ghost: { background:"transparent", color:C.brand, padding:"10px 20px" },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick}
      onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.opacity="0.92"; }}
      onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.opacity="1"; }}>
      {children}
    </button>
  );
};

const SectionLabel = ({ children }) => (
  <div style={{ fontFamily:FH, fontSize:11, fontWeight:700, letterSpacing:"0.12em",
    color:C.gold, textTransform:"uppercase", marginBottom:14 }}>{children}</div>
);

const SectionTitle = ({ children, light }) => (
  <h2 style={{ fontFamily:FH, fontSize:"clamp(28px,4vw,44px)", fontWeight:800,
    color: light ? C.white : C.dark, lineHeight:1.18, margin:0 }}>{children}</h2>
);

/* ─── HEALTH RING ──────────────────────────────── */
const HealthRing = ({ score, size = 120, stroke = 11 }) => {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 70 ? C.green : score >= 50 ? C.amber : C.red;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ transition:"stroke-dashoffset 1.4s cubic-bezier(.4,0,.2,1)" }} />
      <text x={size/2} y={size/2 + 7} textAnchor="middle"
        fontSize={size*0.19} fontWeight={800} fill={C.dark} fontFamily={FH}>{score}%</text>
    </svg>
  );
};

/* ─── NAVBAR ───────────────────────────────────── */
function Navbar({ onDashboard }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, transition:"all 0.3s",
      background: scrolled ? "rgba(13,27,62,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid rgba(255,255,255,0.08)` : "none",
      padding:"0 clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center",
        justifyContent:"space-between", height:70 }}>
        <div style={{ fontFamily:FH, fontSize:22, fontWeight:800, color:C.white, letterSpacing:"-0.02em" }}>
          Blinkz<span style={{ color:C.gold }}>OS</span>
        </div>
        <div style={{ display:"flex", gap:32, alignItems:"center" }}
          className="hidden md:flex">
          {["Features","How It Works","Pricing"].map(l => (
            <a key={l} href="#" style={{ fontFamily:FB, fontSize:14, fontWeight:500,
              color:"rgba(255,255,255,0.75)", textDecoration:"none", transition:"color 0.2s" }}
              onMouseEnter={e=>e.currentTarget.style.color=C.white}
              onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.75)"}>{l}</a>
          ))}
        </div>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <button onClick={onDashboard} style={{ fontFamily:FH, fontSize:13, fontWeight:600,
            color:C.gold, background:"transparent", border:`1.5px solid ${C.gold}`,
            borderRadius:8, padding:"8px 18px", cursor:"pointer", transition:"all 0.2s" }}
            onMouseEnter={e=>{ e.currentTarget.style.background=C.gold; e.currentTarget.style.color=C.dark; }}
            onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.color=C.gold; }}>
            View Dashboard
          </button>
          <Btn variant="primary" style={{ padding:"9px 20px", fontSize:13 }}>
            Join Waitlist
          </Btn>
        </div>
      </div>
    </nav>
  );
}

/* ─── HERO ─────────────────────────────────────── */
function Hero({ onDashboard }) {
  return (
    <section style={{ background:`linear-gradient(135deg, ${C.navy} 0%, #0A2040 50%, #122850 100%)`,
      minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden",
      padding:"120px clamp(20px,5vw,80px) 80px" }}>
      {/* Grid bg */}
      <div style={{ position:"absolute", inset:0, opacity:0.04,
        backgroundImage:"linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
        backgroundSize:"60px 60px" }} />
      {/* Glow */}
      <div style={{ position:"absolute", top:"20%", right:"10%", width:500, height:500,
        background:`radial-gradient(circle, ${C.brand}22 0%, transparent 70%)`, borderRadius:"50%" }} />

      <div style={{ maxWidth:1200, margin:"0 auto", width:"100%",
        display:"flex", gap:60, alignItems:"center", flexWrap:"wrap" }}>
        {/* Left */}
        <div style={{ flex:"1 1 480px", minWidth:300 }}>
          <Pill color={C.gold}><Zap size={11} /> Operational Intelligence Platform</Pill>
          <h1 style={{ fontFamily:FH, fontSize:"clamp(38px,6vw,68px)", fontWeight:800,
            color:C.white, lineHeight:1.08, margin:"20px 0 24px", letterSpacing:"-0.03em" }}>
            Your Business Should Run<br/>
            <span style={{ color:C.gold }}>Without You.</span>
          </h1>
          <p style={{ fontFamily:FB, fontSize:18, color:"rgba(255,255,255,0.65)",
            lineHeight:1.7, margin:"0 0 40px", maxWidth:520 }}>
            BlinkzOS helps small businesses understand how they operate, 
            identify operational risks, and reduce dependency on the founder.
          </p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <Btn variant="primary">
              Join Waitlist <ArrowRight size={16} />
            </Btn>
            <Btn variant="outline" onClick={onDashboard}>
              View Dashboard Demo
            </Btn>
          </div>
          <div style={{ display:"flex", gap:32, marginTop:48 }}>
            {[["5.5M+","UK SMEs"], ["~80%","Lack documented processes"], ["Free","14-day trial"]].map(([v,l]) => (
              <div key={l}>
                <div style={{ fontFamily:FH, fontSize:22, fontWeight:800, color:C.gold }}>{v}</div>
                <div style={{ fontFamily:FB, fontSize:12, color:"rgba(255,255,255,0.5)", marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — floating dashboard card */}
        <div style={{ flex:"1 1 360px", minWidth:280 }}>
          <div style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.12)",
            borderRadius:20, padding:24, backdropFilter:"blur(12px)",
            boxShadow:"0 24px 80px rgba(0,0,0,0.4)" }}>
            {/* Card header */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
              <div style={{ fontFamily:FH, fontSize:14, fontWeight:700, color:C.white }}>Operational Overview</div>
              <Pill color={C.green} bg={C.green+"22"}><span style={{ width:6, height:6, borderRadius:"50%", background:C.green, display:"inline-block" }} /> Live</Pill>
            </div>
            {/* Health score row */}
            <div style={{ display:"flex", gap:16, alignItems:"center", marginBottom:20 }}>
              <HealthRing score={67} size={88} stroke={9} />
              <div>
                <div style={{ fontFamily:FB, fontSize:12, color:"rgba(255,255,255,0.5)", marginBottom:4 }}>Operational Health</div>
                <div style={{ fontFamily:FH, fontSize:26, fontWeight:800, color:C.white }}>67%</div>
                <div style={{ fontFamily:FB, fontSize:11, color:C.amber }}>⚠ Needs Attention</div>
              </div>
            </div>
            {/* Alert cards */}
            {[
              { icon:"🔴", text:"3 critical processes unowned" },
              { icon:"⚠️", text:"Founder: 70% dependency score" },
            ].map((a,i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.06)", borderRadius:10,
                padding:"10px 14px", marginBottom:8, display:"flex", gap:10, alignItems:"center" }}>
                <span style={{ fontSize:16 }}>{a.icon}</span>
                <span style={{ fontFamily:FB, fontSize:12, color:"rgba(255,255,255,0.75)" }}>{a.text}</span>
              </div>
            ))}
            {/* Process mini list */}
            <div style={{ marginTop:16, borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:14 }}>
              {[["Sales Pipeline","Founder",true,true],["Customer Support","—",true,false],["Finance","Founder",true,true]].map(([n,o,c,owned]) => (
                <div key={n} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:7, height:7, borderRadius:"50%",
                      background: owned ? C.green : C.red }} />
                    <span style={{ fontFamily:FB, fontSize:12, color:"rgba(255,255,255,0.75)" }}>{n}</span>
                  </div>
                  <span style={{ fontFamily:FB, fontSize:11, color: owned ? "rgba(255,255,255,0.4)" : C.red }}>{o}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── PROBLEM SECTION ──────────────────────────── */
function Problem() {
  const pains = [
    { icon:<AlertTriangle size={22} />, title:"Founder Bottlenecks", body:"All decisions route through one person, creating delays, burnout, and a hard ceiling on growth." },
    { icon:<FileText size={22} />, title:"Undocumented Processes", body:"Critical knowledge lives only in the founder's head — unrecorded, inaccessible, irreplaceable." },
    { icon:<Users size={22} />, title:"Ownership Gaps", body:"No one knows who is responsible for what. Tasks fall through cracks. Accountability disappears." },
    { icon:<TrendingUp size={22} />, title:"Scaling Barriers", body:"Businesses cannot grow beyond what one person can manage when delegation is impossible." },
    { icon:<Shield size={22} />, title:"Continuity Risk", body:"When the founder is absent, critical operations fail. No system captures operational knowledge." },
    { icon:<Eye size={22} />, title:"Zero Visibility", body:"Founders cannot see how their business truly functions — making intelligent decisions impossible." },
  ];
  return (
    <section style={{ background:C.off, padding:"100px clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <SectionLabel>The Problem</SectionLabel>
          <SectionTitle>Most small businesses run entirely<br/>inside the founder's head.</SectionTitle>
          <p style={{ fontFamily:FB, fontSize:17, color:C.mid, margin:"20px auto 0", maxWidth:540, lineHeight:1.7 }}>
            The result is operational fragility — a business that cannot scale, delegate, or survive without its founder.
          </p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20 }}>
          {pains.map((p,i) => (
            <div key={i} style={{ background:C.white, borderRadius:16, padding:"28px 28px",
              border:`1px solid ${C.border}`, transition:"transform 0.2s,box-shadow 0.2s" }}
              onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(27,79,140,0.1)"; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>
              <div style={{ width:48, height:48, borderRadius:12, background:C.brand+"15",
                display:"flex", alignItems:"center", justifyContent:"center", color:C.brand, marginBottom:16 }}>
                {p.icon}
              </div>
              <div style={{ fontFamily:FH, fontSize:16, fontWeight:700, color:C.dark, marginBottom:8 }}>{p.title}</div>
              <div style={{ fontFamily:FB, fontSize:14, color:C.mid, lineHeight:1.65 }}>{p.body}</div>
            </div>
          ))}
        </div>
        {/* Pull quote */}
        <div style={{ marginTop:60, background:C.navy, borderRadius:20, padding:"40px 48px",
          display:"flex", gap:32, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ flex:"0 0 auto", width:60, height:60, borderRadius:16,
            background:C.gold+"22", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span style={{ fontSize:28 }}>💡</span>
          </div>
          <div style={{ flex:1, minWidth:200 }}>
            <div style={{ fontFamily:FH, fontSize:"clamp(16px,2.5vw,22px)", fontWeight:700, color:C.white, lineHeight:1.45, marginBottom:8 }}>
              "If the founder leaves for two weeks — which parts of your business stop working, and why?"
            </div>
            <div style={{ fontFamily:FB, fontSize:13, color:"rgba(255,255,255,0.45)" }}>
              If you cannot answer this clearly, BlinkzOS was built for you.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SOLUTION SECTION ─────────────────────────── */
function Solution() {
  const features = [
    { icon:<BarChart2 size={22} />, title:"Process Mapping", body:"Document every business function — sales, marketing, finance, support — in a structured, visible system." },
    { icon:<Users size={22} />, title:"Ownership Visibility", body:"Assign every process to a responsible individual. Eliminate 'nobody knows who handles that'." },
    { icon:<Activity size={22} />, title:"Operational Health Scoring", body:"Get a real-time composite score showing exactly how structurally sound your business is." },
    { icon:<AlertTriangle size={22} />, title:"Risk Detection", body:"Automated alerts surface ownership gaps, undocumented critical processes, and founder dependency." },
  ];
  return (
    <section style={{ background:C.white, padding:"100px clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"flex", gap:80, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 380px" }}>
            <SectionLabel>The Solution</SectionLabel>
            <SectionTitle>Other tools manage tasks.<br/><span style={{ color:C.brand }}>BlinkzOS explains operations.</span></SectionTitle>
            <p style={{ fontFamily:FB, fontSize:16, color:C.mid, lineHeight:1.75, margin:"24px 0 40px", maxWidth:460 }}>
              BlinkzOS gives you the operational intelligence to understand how your business truly functions —
              then shows you exactly what needs to change.
            </p>
            <Btn variant="outlineBlue">See How It Works <ChevronRight size={16} /></Btn>
          </div>
          <div style={{ flex:"1 1 380px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            {features.map((f,i) => (
              <div key={i} style={{ background:C.off, borderRadius:14, padding:"24px 20px",
                border:`1px solid ${C.border}` }}>
                <div style={{ color:C.brand, marginBottom:12 }}>{f.icon}</div>
                <div style={{ fontFamily:FH, fontSize:14, fontWeight:700, color:C.dark, marginBottom:6 }}>{f.title}</div>
                <div style={{ fontFamily:FB, fontSize:13, color:C.mid, lineHeight:1.6 }}>{f.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── OIL SECTION ──────────────────────────────── */
function OIL() {
  const cards = [
    { num:"01", title:"Operational Health Score", badge:"67%", badgeColor:C.amber,
      pts:["Composite score from 4 weighted factors","Process coverage & ownership clarity","Critical process coverage","Responsibility distribution across team"] },
    { num:"02", title:"Founder Dependency Insights", badge:"70%", badgeColor:C.red,
      pts:["Calculates % of critical ops owned by founder","Surfaces single points of operational failure","No other SME tool measures this directly","Actionable — shows exactly what to delegate"] },
    { num:"03", title:"Operational Risk Alerts", badge:"3 Alerts", badgeColor:C.accent,
      pts:["'3 critical processes have no owner'","'Customer support is undocumented'","Specific to your actual business data","Not generic recommendations"] },
  ];
  return (
    <section style={{ background:`linear-gradient(135deg, ${C.navy} 0%, #0A2040 100%)`,
      padding:"100px clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <SectionLabel>Core Innovation</SectionLabel>
          <SectionTitle light>The Operational Intelligence Layer</SectionTitle>
          <p style={{ fontFamily:FB, fontSize:16, color:"rgba(255,255,255,0.55)", margin:"20px auto 0", maxWidth:520, lineHeight:1.7 }}>
            The platform automatically analyses your business structure and produces three categories of real-time operational intelligence.
          </p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20 }}>
          {cards.map((c,i) => (
            <div key={i} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)",
              borderRadius:20, padding:"32px 28px", backdropFilter:"blur(8px)" }}>
              <div style={{ fontFamily:FH, fontSize:11, fontWeight:700, color:"#4A6A9E", letterSpacing:"0.1em", marginBottom:16 }}>
                {c.num}
              </div>
              <div style={{ fontFamily:FH, fontSize:18, fontWeight:700, color:C.white, marginBottom:20 }}>{c.title}</div>
              <div style={{ display:"inline-block", background:c.badgeColor+"22", color:c.badgeColor,
                borderRadius:10, padding:"8px 18px", fontFamily:FH, fontSize:22, fontWeight:800, marginBottom:20 }}>
                {c.badge}
              </div>
              {c.pts.map((p,pi) => (
                <div key={pi} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:10 }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:C.gold,
                    marginTop:6, flexShrink:0 }} />
                  <div style={{ fontFamily:FB, fontSize:13, color:"rgba(255,255,255,0.65)", lineHeight:1.55 }}>{p}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── HOW IT WORKS ─────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n:1, title:"Create Your Business", body:"Add your business profile — name, industry, team size — in under 60 seconds." },
    { n:2, title:"Map Your Processes", body:"Document the key operations that make your business run: sales, support, finance, and more." },
    { n:3, title:"Assign Ownership", body:"Designate a responsible individual for each process and mark which ones are critical." },
    { n:4, title:"View Your Intelligence", body:"Instantly see your Operational Health Score, risk alerts, and founder dependency analysis." },
  ];
  return (
    <section style={{ background:C.off, padding:"100px clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:64 }}>
          <SectionLabel>How It Works</SectionLabel>
          <SectionTitle>Operational clarity in four steps.</SectionTitle>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16, position:"relative" }}>
          {steps.map((s,i) => (
            <div key={i} style={{ background:C.white, borderRadius:16, padding:"32px 24px",
              border:`1px solid ${C.border}`, position:"relative", textAlign:"center" }}>
              <div style={{ width:52, height:52, borderRadius:16,
                background: i===3 ? C.gold : C.brand, color:C.white,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontFamily:FH, fontSize:22, fontWeight:800, margin:"0 auto 20px" }}>{s.n}</div>
              <div style={{ fontFamily:FH, fontSize:16, fontWeight:700, color:C.dark, marginBottom:10 }}>{s.title}</div>
              <div style={{ fontFamily:FB, fontSize:13, color:C.mid, lineHeight:1.65 }}>{s.body}</div>
              {i < 3 && (
                <div style={{ position:"absolute", right:-10, top:"50%", transform:"translateY(-50%)",
                  color:C.light, fontSize:20, zIndex:2 }}>→</div>
              )}
            </div>
          ))}
        </div>
        <div style={{ textAlign:"center", marginTop:48 }}>
          <div style={{ fontFamily:FH, fontSize:16, fontWeight:600, color:C.brand }}>
            Complete business operational clarity achieved in a single session.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── DASHBOARD PREVIEW ────────────────────────── */
function DashboardPreview({ onOpen }) {
  return (
    <section style={{ background:C.navy, padding:"80px clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <SectionLabel>Product Preview</SectionLabel>
          <SectionTitle light>See your operational intelligence<br/>dashboard in action.</SectionTitle>
          <p style={{ fontFamily:FB, fontSize:15, color:"rgba(255,255,255,0.5)", margin:"16px auto 32px", maxWidth:440 }}>
            Real-time insights. Zero configuration required.
          </p>
          <Btn variant="primary" onClick={onOpen}>
            Open Live Dashboard Demo <ArrowRight size={16} />
          </Btn>
        </div>

        {/* Mini dashboard preview */}
        <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)",
          borderRadius:20, padding:24, marginTop:40, overflow:"hidden" }}>
          {/* Fake browser bar */}
          <div style={{ display:"flex", gap:6, marginBottom:20 }}>
            {[C.red, C.amber, C.green].map(c => (
              <div key={c} style={{ width:10, height:10, borderRadius:"50%", background:c }} />
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12 }}>
            {[
              { label:"Health Score", val:"67%", sub:"⚠ Needs attention", color:C.amber },
              { label:"Founder Dependency", val:"70%", sub:"High risk level", color:C.red },
              { label:"Owned Processes", val:"5/8", sub:"3 unassigned", color:C.accent },
              { label:"Critical Covered", val:"4/6", sub:"2 at risk", color:C.gold },
            ].map(m => (
              <div key={m.label} style={{ background:"rgba(255,255,255,0.06)",
                borderRadius:12, padding:"18px 16px" }}>
                <div style={{ fontFamily:FB, fontSize:11, color:"rgba(255,255,255,0.45)", marginBottom:6 }}>{m.label}</div>
                <div style={{ fontFamily:FH, fontSize:28, fontWeight:800, color:m.color }}>{m.val}</div>
                <div style={{ fontFamily:FB, fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:4 }}>{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── PRICING ──────────────────────────────────── */
function Pricing() {
  const [annual, setAnnual] = useState(false);
  const plans = [
    { name:"Starter", price: annual ? 15 : 19, tag:"Early-Stage Founders", color:C.accent, featured:false,
      features:["1 business profile","Up to 15 processes","Up to 5 team members","Operational Health Score","Basic risk alerts","Standard dashboard"] },
    { name:"Growth", price: annual ? 39 : 49, tag:"Core Commercial Tier", color:C.brand, featured:true,
      features:["1 business profile","Unlimited processes","Up to 20 team members","Full Intelligence Layer","Advanced risk alerts","Founder Dependency Insights","Priority email support"] },
    { name:"Scale", price: annual ? 79 : 99, tag:"Established Businesses", color:C.navy, featured:false,
      features:["Up to 5 business profiles","Unlimited processes","Unlimited team members","All intelligence features","Advanced reporting","Multi-business dashboard","Dedicated support"] },
  ];
  return (
    <section style={{ background:C.white, padding:"100px clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <SectionLabel>Pricing</SectionLabel>
          <SectionTitle>Simple, transparent pricing.</SectionTitle>
          <div style={{ display:"flex", gap:0, background:C.off, borderRadius:10, padding:4,
            width:"fit-content", margin:"28px auto 0" }}>
            {["Monthly","Annual (Save 20%)"].map((t,i) => (
              <button key={t} onClick={() => setAnnual(i===1)} style={{
                background: (i===1) === annual ? C.brand : "transparent",
                color: (i===1) === annual ? C.white : C.mid,
                border:"none", borderRadius:8, padding:"8px 20px",
                fontFamily:FH, fontSize:13, fontWeight:600, cursor:"pointer", transition:"all 0.2s" }}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20, alignItems:"start" }}>
          {plans.map((p,i) => (
            <div key={i} style={{ borderRadius:20, overflow:"hidden",
              border: p.featured ? `2px solid ${C.brand}` : `1px solid ${C.border}`,
              boxShadow: p.featured ? `0 20px 60px ${C.brand}22` : "none",
              transform: p.featured ? "scale(1.03)" : "scale(1)" }}>
              {p.featured && (
                <div style={{ background:C.gold, padding:"8px 0", textAlign:"center",
                  fontFamily:FH, fontSize:11, fontWeight:700, color:C.dark, letterSpacing:"0.08em" }}>
                  MOST POPULAR
                </div>
              )}
              <div style={{ background: p.featured ? C.brand : C.off, padding:"32px 28px" }}>
                <div style={{ fontFamily:FH, fontSize:18, fontWeight:700,
                  color: p.featured ? C.white : C.dark }}>{p.name}</div>
                <div style={{ fontFamily:FB, fontSize:12, color: p.featured ? "rgba(255,255,255,0.55)" : C.light, marginTop:4 }}>{p.tag}</div>
                <div style={{ margin:"20px 0 0" }}>
                  <span style={{ fontFamily:FH, fontSize:42, fontWeight:800,
                    color: p.featured ? C.gold : C.brand }}>£{p.price}</span>
                  <span style={{ fontFamily:FB, fontSize:13, color: p.featured ? "rgba(255,255,255,0.5)" : C.light }}>/month</span>
                </div>
              </div>
              <div style={{ background:C.white, padding:"24px 28px 32px" }}>
                {p.features.map((f,fi) => (
                  <div key={fi} style={{ display:"flex", gap:10, alignItems:"center", marginBottom:10 }}>
                    <CheckCircle size={14} color={C.green} />
                    <span style={{ fontFamily:FB, fontSize:13, color:C.mid }}>{f}</span>
                  </div>
                ))}
                <button style={{ width:"100%", marginTop:20, padding:"13px 0",
                  background: p.featured ? C.brand : "transparent",
                  color: p.featured ? C.white : C.brand,
                  border: `1.5px solid ${C.brand}`,
                  borderRadius:10, fontFamily:FH, fontSize:14, fontWeight:700, cursor:"pointer",
                  transition:"all 0.2s" }}
                  onMouseEnter={e=>{ e.currentTarget.style.background=C.brand; e.currentTarget.style.color=C.white; }}
                  onMouseLeave={e=>{ if(!p.featured){ e.currentTarget.style.background="transparent"; e.currentTarget.style.color=C.brand; } }}>
                  Get Started Free
                </button>
              </div>
            </div>
          ))}
        </div>
        <p style={{ textAlign:"center", fontFamily:FB, fontSize:13, color:C.light, marginTop:32 }}>
          14-day free trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}

/* ─── WAITLIST ─────────────────────────────────── */
function Waitlist() {
  const [form, setForm] = useState({ name:"", email:"", business:"" });
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const submit = () => {
    if(!form.name || !form.email) { setErr("Please fill in your name and email."); return; }
    setErr(""); setDone(true);
  };
  return (
    <section style={{ background:`linear-gradient(135deg, ${C.brand} 0%, ${C.navy} 100%)`,
      padding:"100px clamp(20px,5vw,80px)" }}>
      <div style={{ maxWidth:640, margin:"0 auto", textAlign:"center" }}>
        <SectionLabel>Early Access</SectionLabel>
        <SectionTitle light>Join the BlinkzOS waitlist.</SectionTitle>
        <p style={{ fontFamily:FB, fontSize:16, color:"rgba(255,255,255,0.6)", margin:"18px 0 44px", lineHeight:1.7 }}>
          Be among the first businesses to gain operational intelligence. 
          Early access members receive a free extended trial and priority onboarding.
        </p>
        {done ? (
          <div style={{ background:"rgba(16,185,129,0.15)", border:"1px solid rgba(16,185,129,0.4)",
            borderRadius:16, padding:"32px 40px" }}>
            <CheckCircle size={40} color={C.green} style={{ margin:"0 auto 12px" }} />
            <div style={{ fontFamily:FH, fontSize:20, fontWeight:700, color:C.white }}>You're on the list!</div>
            <div style={{ fontFamily:FB, fontSize:14, color:"rgba(255,255,255,0.6)", marginTop:8 }}>
              We'll be in touch soon. Welcome to BlinkzOS, {form.name}.
            </div>
          </div>
        ) : (
          <div style={{ background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.15)",
            borderRadius:20, padding:"36px 32px", backdropFilter:"blur(12px)" }}>
            {[["Your Name","name","text"],["Email Address","email","email"],["Business Name","business","text"]].map(([label,field,type]) => (
              <div key={field} style={{ marginBottom:16, textAlign:"left" }}>
                <label style={{ fontFamily:FH, fontSize:12, fontWeight:600, color:"rgba(255,255,255,0.6)",
                  display:"block", marginBottom:6, letterSpacing:"0.04em" }}>{label}</label>
                <input type={type} value={form[field]}
                  onChange={e => setForm(prev => ({ ...prev, [field]:e.target.value }))}
                  placeholder={label}
                  style={{ width:"100%", background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)",
                    borderRadius:10, padding:"12px 16px", fontFamily:FB, fontSize:14, color:C.white,
                    outline:"none", boxSizing:"border-box" }} />
              </div>
            ))}
            {err && <div style={{ fontFamily:FB, fontSize:12, color:C.red, marginBottom:12 }}>{err}</div>}
            <Btn variant="primary" onClick={submit} style={{ width:"100%", justifyContent:"center", marginTop:8 }}>
              Request Early Access <ArrowRight size={16} />
            </Btn>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── FOOTER ────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background:C.navy, borderTop:`1px solid rgba(255,255,255,0.07)`,
      padding:"60px clamp(20px,5vw,80px) 40px" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:40, marginBottom:48 }}>
          <div style={{ flex:"0 0 240px" }}>
            <div style={{ fontFamily:FH, fontSize:24, fontWeight:800, color:C.white, marginBottom:12 }}>
              Blinkz<span style={{ color:C.gold }}>OS</span>
            </div>
            <div style={{ fontFamily:FB, fontSize:13, color:"rgba(255,255,255,0.45)", lineHeight:1.7, maxWidth:220 }}>
              Operational intelligence for founder-led businesses.
            </div>
          </div>
          {[
            { label:"Product", links:["Features","Pricing","Roadmap","Changelog"] },
            { label:"Company", links:["About","Blog","Careers","Contact"] },
            { label:"Legal", links:["Privacy Policy","Terms of Service","Cookie Policy"] },
          ].map(col => (
            <div key={col.label}>
              <div style={{ fontFamily:FH, fontSize:12, fontWeight:700, color:"rgba(255,255,255,0.3)",
                letterSpacing:"0.08em", marginBottom:16 }}>{col.label.toUpperCase()}</div>
              {col.links.map(l => (
                <div key={l} style={{ marginBottom:10 }}>
                  <a href="#" style={{ fontFamily:FB, fontSize:13, color:"rgba(255,255,255,0.5)",
                    textDecoration:"none", transition:"color 0.2s" }}
                    onMouseEnter={e=>e.currentTarget.style.color=C.white}
                    onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.5)"}>{l}</a>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:28,
          display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
          <div style={{ fontFamily:FB, fontSize:12, color:"rgba(255,255,255,0.3)" }}>
            © 2025 BlinkzOS. All rights reserved. Founded by Ejike Felix Odika · Birmingham, UK.
          </div>
          <div style={{ fontFamily:FB, fontSize:12, color:"rgba(255,255,255,0.3)" }}>
            blinkzos.vercel.app
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── FULL DASHBOARD ────────────────────────────── */
function Dashboard({ onBack }) {
  const [activeNav, setActiveNav] = useState("overview");
  const [processes, setProcesses] = useState(PROCESSES);
  const [showAdd, setShowAdd] = useState(false);
  const [newProc, setNewProc] = useState({ name:"", cat:"Sales", owner:"", critical:false });
  const [score, setScore] = useState(67);

  const owned = processes.filter(p=>p.status==="owned").length;
  const total = processes.length;
  const critical = processes.filter(p=>p.critical);
  const critOwned = critical.filter(p=>p.status==="owned").length;
  const founderProcesses = processes.filter(p=>p.owner==="Founder");
  const founderDep = Math.round((founderProcesses.filter(p=>p.critical).length / Math.max(critical.length,1))*100);
  const unowned = processes.filter(p=>p.status==="unowned");

  const addProcess = () => {
    if(!newProc.name) return;
    const proc = { ...newProc, id:Date.now(), status:newProc.owner?"owned":"unowned" };
    setProcesses(prev => [...prev, proc]);
    setShowAdd(false);
    setNewProc({ name:"", cat:"Sales", owner:"", critical:false });
    setScore(prev => Math.min(100, prev + 3));
  };

  const navItems = [
    { key:"overview", icon:<Home size={16}/>, label:"Overview" },
    { key:"processes", icon:<FileText size={16}/>, label:"Processes" },
    { key:"alerts", icon:<AlertTriangle size={16}/>, label:"Risk Alerts" },
    { key:"settings", icon:<Settings size={16}/>, label:"Settings" },
  ];

  return (
    <div style={{ display:"flex", minHeight:"100vh", background:C.off, fontFamily:FB }}>
      {/* Sidebar */}
      <div style={{ width:220, background:C.navy, display:"flex", flexDirection:"column",
        padding:"0 0 24px", flexShrink:0 }}>
        {/* Logo */}
        <div style={{ padding:"20px 20px 16px", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ fontFamily:FH, fontSize:20, fontWeight:800, color:C.white }}>
            Blinkz<span style={{ color:C.gold }}>OS</span>
          </div>
          <div style={{ fontFamily:FB, fontSize:11, color:"rgba(255,255,255,0.35)", marginTop:4 }}>
            Operational Intelligence
          </div>
        </div>
        {/* Business selector */}
        <div style={{ margin:"14px 12px", background:"rgba(255,255,255,0.06)",
          borderRadius:10, padding:"10px 12px", display:"flex", justifyContent:"space-between",
          alignItems:"center", cursor:"pointer" }}>
          <div>
            <div style={{ fontSize:12, fontWeight:600, color:C.white, fontFamily:FH }}>My Agency Ltd</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.4)", marginTop:2 }}>2–10 employees</div>
          </div>
          <ChevronDown size={14} color="rgba(255,255,255,0.4)" />
        </div>
        {/* Nav */}
        <nav style={{ flex:1, padding:"8px 10px" }}>
          {navItems.map(item => (
            <button key={item.key} onClick={() => setActiveNav(item.key)}
              style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
                borderRadius:10, border:"none", cursor:"pointer", textAlign:"left", marginBottom:2, transition:"all 0.15s",
                background: activeNav===item.key ? "rgba(255,255,255,0.1)" : "transparent",
                color: activeNav===item.key ? C.white : "rgba(255,255,255,0.5)",
                fontFamily:FH, fontSize:13, fontWeight: activeNav===item.key ? 600 : 400 }}>
              {item.icon} {item.label}
              {item.key==="alerts" && unowned.length > 0 && (
                <span style={{ marginLeft:"auto", background:C.red, color:C.white,
                  borderRadius:"50%", width:18, height:18, display:"flex", alignItems:"center",
                  justifyContent:"center", fontSize:10, fontWeight:700 }}>{unowned.length}</span>
              )}
            </button>
          ))}
        </nav>
        {/* Back button */}
        <div style={{ padding:"0 10px" }}>
          <button onClick={onBack} style={{ width:"100%", padding:"9px 12px", background:"rgba(255,255,255,0.06)",
            border:"none", borderRadius:10, color:"rgba(255,255,255,0.5)", fontFamily:FH, fontSize:12,
            cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
            ← Back to Website
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Header */}
        <div style={{ background:C.white, borderBottom:`1px solid ${C.border}`,
          padding:"0 28px", height:64, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ fontFamily:FH, fontSize:17, fontWeight:700, color:C.dark }}>
            {activeNav==="overview"?"Dashboard Overview": activeNav==="processes"?"Processes":
              activeNav==="alerts"?"Risk Alerts":"Settings"}
          </div>
          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            <div style={{ position:"relative" }}>
              <Bell size={18} color={C.mid} />
              {unowned.length>0 && <div style={{ position:"absolute", top:-4, right:-4,
                width:8, height:8, borderRadius:"50%", background:C.red }} />}
            </div>
            <div style={{ width:32, height:32, borderRadius:10, background:C.brand,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontFamily:FH, fontSize:13, fontWeight:700, color:C.white }}>E</div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, overflow:"auto", padding:24 }}>

          {/* ─ OVERVIEW ─ */}
          {activeNav==="overview" && (
            <div>
              {/* Score cards row */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:16, marginBottom:24 }}>
                {[
                  { label:"Operational Health", val:<HealthRing score={score} size={72} stroke={8} />, sub: score>=70?"Good":"Needs attention", color:score>=70?C.green:C.amber },
                  { label:"Founder Dependency", val:<div style={{ fontFamily:FH, fontSize:36, fontWeight:800, color:founderDep>=60?C.red:C.amber }}>{founderDep}%</div>, sub:"of critical ops", color:founderDep>=60?C.red:C.amber },
                  { label:"Processes Owned", val:<div style={{ fontFamily:FH, fontSize:36, fontWeight:800, color:C.accent }}>{owned}/{total}</div>, sub:`${total-owned} unassigned`, color:C.accent },
                  { label:"Critical Covered", val:<div style={{ fontFamily:FH, fontSize:36, fontWeight:800, color:critOwned===critical.length?C.green:C.amber }}>{critOwned}/{critical.length}</div>, sub:"critical processes", color:C.gold },
                ].map((m,i) => (
                  <div key={i} style={{ background:C.white, borderRadius:14, padding:"20px 20px",
                    border:`1px solid ${C.border}`, textAlign:"center" }}>
                    <div style={{ fontFamily:FH, fontSize:11, fontWeight:600, color:C.light,
                      letterSpacing:"0.06em", marginBottom:12 }}>{m.label.toUpperCase()}</div>
                    <div style={{ display:"flex", justifyContent:"center", marginBottom:6 }}>{m.val}</div>
                    <div style={{ fontFamily:FB, fontSize:12, color:m.color }}>{m.sub}</div>
                  </div>
                ))}
              </div>

              {/* Active alerts + process map */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:16 }}>
                {/* Alerts */}
                <div style={{ background:C.white, borderRadius:14, padding:"20px",
                  border:`1px solid ${C.border}` }}>
                  <div style={{ fontFamily:FH, fontSize:14, fontWeight:700, color:C.dark, marginBottom:16 }}>Active Alerts</div>
                  {ALERTS.map((a,i) => {
                    const conf = { critical:{ bg:C.redSoft, color:C.red, icon:<AlertTriangle size={14}/> },
                      warning:{ bg:C.amberSoft, color:C.amber, icon:<AlertTriangle size={14}/> },
                      info:{ bg:C.greenSoft, color:C.green, icon:<TrendingUp size={14}/> } }[a.type];
                    return (
                      <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start",
                        padding:"10px 12px", borderRadius:10, background:conf.bg,
                        color:conf.color, marginBottom:8 }}>
                        <div style={{ marginTop:1, flexShrink:0 }}>{conf.icon}</div>
                        <div style={{ fontFamily:FB, fontSize:12, lineHeight:1.5 }}>{a.msg}</div>
                      </div>
                    );
                  })}
                </div>
                {/* Quick process list */}
                <div style={{ background:C.white, borderRadius:14, padding:"20px",
                  border:`1px solid ${C.border}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                    <div style={{ fontFamily:FH, fontSize:14, fontWeight:700, color:C.dark }}>Processes</div>
                    <button onClick={() => setActiveNav("processes")} style={{ fontFamily:FH, fontSize:12,
                      color:C.brand, background:"none", border:"none", cursor:"pointer", fontWeight:600 }}>
                      View all
                    </button>
                  </div>
                  {processes.slice(0,6).map((p,i) => (
                    <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                      padding:"8px 0", borderBottom: i<5 ? `1px solid ${C.border}` : "none" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div style={{ width:8, height:8, borderRadius:"50%",
                          background: p.status==="owned" ? C.green : C.red }} />
                        <div>
                          <div style={{ fontFamily:FH, fontSize:12, fontWeight:600, color:C.dark }}>{p.name}</div>
                          <div style={{ fontFamily:FB, fontSize:10, color:C.light }}>{p.cat}</div>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                        {p.critical && <Pill color={C.red} bg={C.redSoft}>Critical</Pill>}
                        <span style={{ fontFamily:FB, fontSize:11, color: p.status==="owned"?C.mid:C.red }}>{p.owner}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ─ PROCESSES ─ */}
          {activeNav==="processes" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                <div style={{ fontFamily:FH, fontSize:15, fontWeight:600, color:C.mid }}>
                  {processes.length} processes · {processes.filter(p=>p.status==="unowned").length} unassigned
                </div>
                <Btn variant="primary" onClick={() => setShowAdd(true)} style={{ padding:"10px 20px", fontSize:13 }}>
                  <Plus size={15} /> Add Process
                </Btn>
              </div>
              <div style={{ background:C.white, borderRadius:14, border:`1px solid ${C.border}`, overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse" }}>
                  <thead>
                    <tr style={{ background:C.off }}>
                      {["Process","Category","Owner","Critical","Status"].map(h => (
                        <th key={h} style={{ padding:"12px 16px", textAlign:"left", fontFamily:FH,
                          fontSize:11, fontWeight:700, color:C.light, letterSpacing:"0.06em",
                          borderBottom:`1px solid ${C.border}` }}>{h.toUpperCase()}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {processes.map((p,i) => (
                      <tr key={p.id} style={{ borderBottom: i<processes.length-1?`1px solid ${C.border}`:"none" }}
                        onMouseEnter={e=>e.currentTarget.style.background=C.off}
                        onMouseLeave={e=>e.currentTarget.style.background=""}>
                        <td style={{ padding:"12px 16px" }}>
                          <div style={{ fontFamily:FH, fontSize:13, fontWeight:600, color:C.dark }}>{p.name}</div>
                        </td>
                        <td style={{ padding:"12px 16px" }}>
                          <span style={{ fontFamily:FB, fontSize:12, color:C.mid }}>{p.cat}</span>
                        </td>
                        <td style={{ padding:"12px 16px" }}>
                          <span style={{ fontFamily:FB, fontSize:12,
                            color: p.status==="unowned"?C.red:C.dark }}>{p.owner}</span>
                        </td>
                        <td style={{ padding:"12px 16px" }}>
                          {p.critical
                            ? <Pill color={C.red} bg={C.redSoft}>Critical</Pill>
                            : <Pill color={C.light} bg={C.off}>Standard</Pill>}
                        </td>
                        <td style={{ padding:"12px 16px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                            <div style={{ width:7, height:7, borderRadius:"50%",
                              background: p.status==="owned"?C.green:C.red }} />
                            <span style={{ fontFamily:FB, fontSize:12,
                              color: p.status==="owned"?C.green:C.red }}>
                              {p.status==="owned"?"Assigned":"Unassigned"}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add process modal */}
              {showAdd && (
                <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)",
                  display:"flex", alignItems:"center", justifyContent:"center", zIndex:2000 }}>
                  <div style={{ background:C.white, borderRadius:20, padding:"32px 28px",
                    width:420, maxWidth:"90vw", boxShadow:"0 24px 80px rgba(0,0,0,0.3)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
                      <div style={{ fontFamily:FH, fontSize:17, fontWeight:700, color:C.dark }}>Add Process</div>
                      <button onClick={()=>setShowAdd(false)} style={{ background:"none", border:"none",
                        cursor:"pointer", color:C.light }}><X size={20}/></button>
                    </div>
                    {[["Process Name","name","text"],["Assigned Owner","owner","text"]].map(([label,field,type]) => (
                      <div key={field} style={{ marginBottom:16 }}>
                        <label style={{ fontFamily:FH, fontSize:12, fontWeight:600, color:C.mid,
                          display:"block", marginBottom:6 }}>{label}</label>
                        <input type={type} value={newProc[field]}
                          onChange={e=>setNewProc(prev=>({...prev,[field]:e.target.value}))}
                          placeholder={label}
                          style={{ width:"100%", border:`1px solid ${C.border}`, borderRadius:8,
                            padding:"11px 14px", fontFamily:FB, fontSize:13, color:C.dark,
                            outline:"none", boxSizing:"border-box" }} />
                      </div>
                    ))}
                    <div style={{ marginBottom:16 }}>
                      <label style={{ fontFamily:FH, fontSize:12, fontWeight:600, color:C.mid,
                        display:"block", marginBottom:6 }}>Category</label>
                      <select value={newProc.cat} onChange={e=>setNewProc(prev=>({...prev,cat:e.target.value}))}
                        style={{ width:"100%", border:`1px solid ${C.border}`, borderRadius:8,
                          padding:"11px 14px", fontFamily:FB, fontSize:13, color:C.dark, outline:"none" }}>
                        {["Sales","Marketing","Support","Finance","Operations","HR"].map(o=>(
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
                      <input type="checkbox" id="critical" checked={newProc.critical}
                        onChange={e=>setNewProc(prev=>({...prev,critical:e.target.checked}))} />
                      <label htmlFor="critical" style={{ fontFamily:FH, fontSize:13, fontWeight:600, color:C.dark }}>
                        Mark as Critical Process
                      </label>
                    </div>
                    <div style={{ display:"flex", gap:10 }}>
                      <button onClick={()=>setShowAdd(false)} style={{ flex:1, padding:"12px",
                        background:"none", border:`1px solid ${C.border}`, borderRadius:10,
                        fontFamily:FH, fontSize:14, fontWeight:600, color:C.mid, cursor:"pointer" }}>
                        Cancel
                      </button>
                      <button onClick={addProcess} style={{ flex:1, padding:"12px",
                        background:C.brand, border:"none", borderRadius:10,
                        fontFamily:FH, fontSize:14, fontWeight:700, color:C.white, cursor:"pointer" }}>
                        Add Process
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─ ALERTS ─ */}
          {activeNav==="alerts" && (
            <div>
              {/* Summary row */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:24 }}>
                {[
                  { label:"Unowned Critical", val:critical.filter(p=>p.status==="unowned").length, color:C.red, bg:C.redSoft },
                  { label:"Founder Dependency", val:`${founderDep}%`, color:founderDep>=60?C.red:C.amber, bg:founderDep>=60?C.redSoft:C.amberSoft },
                  { label:"Unowned Processes", val:unowned.length, color:C.amber, bg:C.amberSoft },
                ].map(m => (
                  <div key={m.label} style={{ background:m.bg, borderRadius:12, padding:"18px 16px" }}>
                    <div style={{ fontFamily:FB, fontSize:11, color:m.color, marginBottom:6 }}>{m.label}</div>
                    <div style={{ fontFamily:FH, fontSize:32, fontWeight:800, color:m.color }}>{m.val}</div>
                  </div>
                ))}
              </div>

              {/* Alert details */}
              <div style={{ background:C.white, borderRadius:14, border:`1px solid ${C.border}`, padding:"20px" }}>
                <div style={{ fontFamily:FH, fontSize:14, fontWeight:700, color:C.dark, marginBottom:16 }}>
                  Operational Risk Alerts
                </div>
                {ALERTS.map((a,i) => {
                  const conf = {
                    critical:{ bg:"#FFF5F5", color:C.red, label:"CRITICAL", icon:<AlertTriangle size={16}/> },
                    warning:{ bg:"#FFFBEB", color:C.amber, label:"WARNING", icon:<AlertTriangle size={16}/> },
                    info:{ bg:C.greenSoft, color:C.green, label:"INFO", icon:<TrendingUp size={16}/> }
                  }[a.type];
                  return (
                    <div key={i} style={{ display:"flex", gap:14, alignItems:"flex-start",
                      padding:"16px", borderRadius:12, background:conf.bg, marginBottom:10 }}>
                      <div style={{ color:conf.color, marginTop:2 }}>{conf.icon}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:4 }}>
                          <Pill color={conf.color} bg={conf.color+"22"}>{conf.label}</Pill>
                        </div>
                        <div style={{ fontFamily:FB, fontSize:13, color:C.dark, lineHeight:1.5 }}>{a.msg}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Unowned processes table */}
              <div style={{ background:C.white, borderRadius:14, border:`1px solid ${C.border}`,
                padding:"20px", marginTop:16 }}>
                <div style={{ fontFamily:FH, fontSize:14, fontWeight:700, color:C.dark, marginBottom:16 }}>
                  Processes Without Owners ({unowned.length})
                </div>
                {unowned.map((p,i) => (
                  <div key={p.id} style={{ display:"flex", justifyContent:"space-between",
                    alignItems:"center", padding:"10px 0",
                    borderBottom: i<unowned.length-1?`1px solid ${C.border}`:"none" }}>
                    <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                      <div style={{ width:8, height:8, borderRadius:"50%", background:C.red }} />
                      <div>
                        <div style={{ fontFamily:FH, fontSize:13, fontWeight:600, color:C.dark }}>{p.name}</div>
                        <div style={{ fontFamily:FB, fontSize:11, color:C.light }}>{p.cat}</div>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                      {p.critical && <Pill color={C.red} bg={C.redSoft}>Critical</Pill>}
                      <button onClick={() => setActiveNav("processes")}
                        style={{ fontFamily:FH, fontSize:12, fontWeight:600, color:C.brand,
                          background:"none", border:`1px solid ${C.brand}`, borderRadius:6,
                          padding:"4px 10px", cursor:"pointer" }}>
                        Assign
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─ SETTINGS ─ */}
          {activeNav==="settings" && (
            <div style={{ background:C.white, borderRadius:14, border:`1px solid ${C.border}`, padding:"32px" }}>
              <div style={{ fontFamily:FH, fontSize:17, fontWeight:700, color:C.dark, marginBottom:8 }}>
                Business Settings
              </div>
              <div style={{ fontFamily:FB, fontSize:13, color:C.light, marginBottom:28 }}>
                Manage your business profile and account settings.
              </div>
              {[["Business Name","My Agency Ltd"],["Industry","Professional Services"],["Team Size","2–10 employees"],["Owner","Ejike Felix Odika"]].map(([label,val]) => (
                <div key={label} style={{ marginBottom:18 }}>
                  <label style={{ fontFamily:FH, fontSize:12, fontWeight:600, color:C.mid,
                    display:"block", marginBottom:6 }}>{label}</label>
                  <input defaultValue={val} style={{ width:"100%", border:`1px solid ${C.border}`,
                    borderRadius:8, padding:"11px 14px", fontFamily:FB, fontSize:13, color:C.dark,
                    outline:"none", maxWidth:400, boxSizing:"border-box" }} />
                </div>
              ))}
              <Btn variant="primary" style={{ marginTop:8 }}>Save Changes</Btn>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

/* ─── ROOT APP ──────────────────────────────────── */
export default function App() {
  const [view, setView] = useState("landing");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent = `* { margin:0; padding:0; box-sizing:border-box; } body { overflow-x:hidden; } input,select,textarea { outline:none; } button { outline:none; } ::-webkit-scrollbar { width:6px; } ::-webkit-scrollbar-track { background:transparent; } ::-webkit-scrollbar-thumb { background:#CBD5E1; border-radius:3px; }`;
    document.head.appendChild(style);
  }, []);

  if (view === "dashboard") {
    return <Dashboard onBack={() => setView("landing")} />;
  }

  return (
    <div style={{ fontFamily:FB }}>
      <Navbar onDashboard={() => setView("dashboard")} />
      <Hero onDashboard={() => setView("dashboard")} />
      <Problem />
      <Solution />
      <OIL />
      <HowItWorks />
      <DashboardPreview onOpen={() => setView("dashboard")} />
      <Pricing />
      <Waitlist />
      <Footer />
    </div>
  );
}
