import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const theme = {
  green: "#1DBF73",
  greenDark: "#19a463",
  greenLight: "#e8faf2",
  greenMid: "#d1f5e3",
  gray50: "#f9fafb",
  gray100: "#f3f4f6",
  gray200: "#e5e7eb",
  gray300: "#d1d5db",
  gray400: "#9ca3af",
  gray500: "#6b7280",
  gray600: "#4b5563",
  gray700: "#374151",
  gray800: "#1f2937",
  gray900: "#111827",
  white: "#ffffff",
  shadow: "0 2px 12px rgba(0,0,0,0.08)",
  shadowMd: "0 4px 24px rgba(0,0,0,0.12)",
  shadowLg: "0 8px 40px rgba(0,0,0,0.14)",
  radius: "14px",
  radiusSm: "8px",
  radiusLg: "20px",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const categories = [
  { id: 1, icon: "🎨", label: "Design & Creative", count: "12.4k services", color: "#fef3c7" },
  { id: 2, icon: "💻", label: "Development & Tech", count: "18.2k services", color: "#dbeafe" },
  { id: 3, icon: "📈", label: "Digital Marketing", count: "9.7k services", color: "#fce7f3" },
  { id: 4, icon: "🎬", label: "Video & Animation", count: "7.3k services", color: "#ede9fe" },
  { id: 5, icon: "✍️", label: "Writing & Content", count: "11.1k services", color: "#dcfce7" },
  { id: 6, icon: "🤖", label: "AI Services", count: "5.8k services", color: "#ffedd5" },
  { id: 7, icon: "🎵", label: "Music & Audio", count: "4.2k services", color: "#fef9c3" },
  { id: 8, icon: "📊", label: "Business", count: "8.9k services", color: "#e0f2fe" },
];

const featuredFreelancers = [
  {
    id: 1, name: "Sarah Chen", avatar: "SC", title: "Full-Stack Developer",
    rating: 4.9, reviews: 342, price: 85, delivery: "3 days",
    badge: "Top Rated", tags: ["React", "Node.js", "PostgreSQL"],
    desc: "I will build you a modern web app with React and Node.js",
    color: "#6366f1",
  },
  {
    id: 2, name: "Marcus Williams", avatar: "MW", title: "Brand Designer",
    rating: 5.0, reviews: 218, price: 120, delivery: "5 days",
    badge: "Pro", tags: ["Branding", "Figma", "Logo"],
    desc: "I will create a stunning brand identity for your business",
    color: "#ec4899",
  },
  {
    id: 3, name: "Aisha Patel", avatar: "AP", title: "SEO Specialist",
    rating: 4.8, reviews: 501, price: 60, delivery: "7 days",
    badge: "Top Rated", tags: ["SEO", "Analytics", "Content"],
    desc: "I will optimize your website to rank #1 on Google",
    color: "#f59e0b",
  },
  {
    id: 4, name: "Carlos Rivera", avatar: "CR", title: "Video Editor",
    rating: 4.9, reviews: 167, price: 95, delivery: "4 days",
    badge: "Rising Talent", tags: ["Premiere Pro", "After Effects", "Color"],
    desc: "I will edit your videos with cinematic quality and effects",
    color: "#10b981",
  },
];

const testimonials = [
  {
    name: "Jennifer K.", role: "Startup Founder", avatar: "JK", color: "#8b5cf6",
    text: "Found an incredible developer within hours. The quality of work exceeded all expectations. The platform made everything seamless from payment to delivery.",
    rating: 5,
  },
  {
    name: "David M.", role: "Marketing Director", avatar: "DM", color: "#0ea5e9",
    text: "I've used other freelance platforms but this one is on another level. The filtering tools helped me find exactly what I needed at the right price.",
    rating: 5,
  },
  {
    name: "Priya S.", role: "E-commerce Owner", avatar: "PS", color: "#f43f5e",
    text: "As a buyer, the escrow payment system gives me complete peace of mind. The seller dashboard is intuitive and the commission is fair.",
    rating: 5,
  },
];

const mockGigs = [
  { id: 1, title: "Build a React web application with modern UI", seller: "Sarah Chen", avatar: "SC", color: "#6366f1", rating: 4.9, reviews: 342, price: 85, delivery: "3 days", category: "Development", tags: ["React", "TypeScript"], image: "💻" },
  { id: 2, title: "Design a complete brand identity & logo", seller: "Marcus Williams", avatar: "MW", color: "#ec4899", rating: 5.0, reviews: 218, price: 120, delivery: "5 days", category: "Design", tags: ["Logo", "Branding"], image: "🎨" },
  { id: 3, title: "SEO optimization to rank your site on Google", seller: "Aisha Patel", avatar: "AP", color: "#f59e0b", rating: 4.8, reviews: 501, price: 60, delivery: "7 days", category: "Marketing", tags: ["SEO", "Traffic"], image: "📈" },
  { id: 4, title: "Professional video editing with color grading", seller: "Carlos Rivera", avatar: "CR", color: "#10b981", rating: 4.9, reviews: 167, price: 95, delivery: "4 days", category: "Video", tags: ["Editing", "Motion"], image: "🎬" },
  { id: 5, title: "Write compelling blog posts & articles", seller: "Emma Johnson", avatar: "EJ", color: "#a78bfa", rating: 4.7, reviews: 289, price: 45, delivery: "2 days", category: "Writing", tags: ["Blog", "Copywriting"], image: "✍️" },
  { id: 6, title: "AI chatbot development with GPT-4 integration", seller: "Alex Kim", avatar: "AK", color: "#06b6d4", rating: 4.9, reviews: 124, price: 200, delivery: "7 days", category: "AI", tags: ["GPT-4", "Python"], image: "🤖" },
];

const mockMessages = [
  { id: 1, sender: "Sarah Chen", avatar: "SC", color: "#6366f1", text: "Hi! I've reviewed your project requirements and I can definitely help. When would you like to start?", time: "10:32 AM", mine: false },
  { id: 2, sender: "You", avatar: "ME", color: theme.green, text: "Great! I need the homepage and dashboard done by next week.", time: "10:35 AM", mine: true },
  { id: 3, sender: "Sarah Chen", avatar: "SC", color: "#6366f1", text: "Absolutely, that's very doable. I'll start with the wireframes today and share them for approval.", time: "10:37 AM", mine: false },
  { id: 4, sender: "You", avatar: "ME", color: theme.green, text: "Perfect. Should I send over the design files?", time: "10:40 AM", mine: true },
];

const mockOrders = [
  { id: "#ORD-2847", gig: "Build React Web Application", seller: "Sarah Chen", status: "In Progress", dueDate: "Mar 10, 2026", price: 255, avatar: "SC", color: "#6366f1" },
  { id: "#ORD-2831", gig: "Brand Identity Design", seller: "Marcus Williams", status: "Delivered", dueDate: "Feb 28, 2026", price: 360, avatar: "MW", color: "#ec4899" },
  { id: "#ORD-2819", gig: "SEO Optimization", seller: "Aisha Patel", status: "Completed", dueDate: "Feb 20, 2026", price: 180, avatar: "AP", color: "#f59e0b" },
];

const mockTransactions = [
  { id: "TXN-001", type: "Earning", desc: "React App Development", amount: "+$204", date: "Mar 1", status: "Cleared" },
  { id: "TXN-002", type: "Withdrawal", desc: "Stripe Payout", amount: "-$500", date: "Feb 28", status: "Completed" },
  { id: "TXN-003", type: "Earning", desc: "Logo Design Package", amount: "+$96", date: "Feb 25", status: "Cleared" },
  { id: "TXN-004", type: "Earning", desc: "SEO Consultation", amount: "+$48", date: "Feb 22", status: "Pending" },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────
const Stars = ({ rating, size = 14 }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ fontSize: size, color: i < full ? "#fbbf24" : (i === full && half ? "#fbbf24" : theme.gray300) }}>
          {i < full ? "★" : (i === full && half ? "⯨" : "☆")}
        </span>
      ))}
    </span>
  );
};

const Badge = ({ children, color = theme.green, bg }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: "3px 10px", borderRadius: 999, fontSize: 12, fontWeight: 600,
    color: color, background: bg || (color + "18"),
  }}>{children}</span>
);

const Avatar = ({ initials, color, size = 36 }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: color + "22", color, display: "flex",
    alignItems: "center", justifyContent: "center",
    fontWeight: 700, fontSize: size * 0.33, flexShrink: 0,
    border: `2px solid ${color}33`,
  }}>{initials}</div>
);

const Btn = ({ children, variant = "primary", onClick, style = {}, small }) => {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: small ? "8px 18px" : "12px 28px",
    borderRadius: 999, fontWeight: 600, cursor: "pointer",
    fontSize: small ? 13 : 15, border: "none", transition: "all 0.2s",
    whiteSpace: "nowrap", ...style,
  };
  const variants = {
    primary: { background: theme.green, color: "#fff" },
    outline: { background: "transparent", color: theme.green, border: `2px solid ${theme.green}` },
    ghost: { background: "transparent", color: theme.gray600 },
    danger: { background: "#fee2e2", color: "#dc2626" },
    dark: { background: theme.gray800, color: "#fff" },
  };
  return <button style={{ ...base, ...variants[variant] }} onClick={onClick}>{children}</button>;
};

const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: theme.white, borderRadius: theme.radius,
    boxShadow: theme.shadow, border: `1px solid ${theme.gray100}`,
    overflow: "hidden", transition: "all 0.22s",
    cursor: onClick ? "pointer" : "default", ...style,
  }}>{children}</div>
);

const Input = ({ placeholder, value, onChange, type = "text", style = {} }) => (
  <input
    type={type} placeholder={placeholder} value={value} onChange={onChange}
    style={{
      width: "100%", padding: "11px 16px", borderRadius: theme.radiusSm,
      border: `1.5px solid ${theme.gray200}`, fontSize: 14, outline: "none",
      background: theme.white, color: theme.gray800, boxSizing: "border-box",
      transition: "border 0.2s", ...style,
    }}
    onFocus={e => e.target.style.borderColor = theme.green}
    onBlur={e => e.target.style.borderColor = theme.gray200}
  />
);

const StatusBadge = ({ status }) => {
  const map = {
    "In Progress": { color: "#0ea5e9", bg: "#e0f2fe" },
    "Pending": { color: "#f59e0b", bg: "#fef3c7" },
    "Delivered": { color: "#8b5cf6", bg: "#ede9fe" },
    "Completed": { color: theme.green, bg: theme.greenLight },
    "Cleared": { color: theme.green, bg: theme.greenLight },
    "Earning": { color: theme.green, bg: theme.greenLight },
    "Withdrawal": { color: "#dc2626", bg: "#fee2e2" },
  };
  const s = map[status] || { color: theme.gray500, bg: theme.gray100 };
  return <Badge color={s.color} bg={s.bg}>{status}</Badge>;
};

const Stat = ({ label, value, sub, color = theme.green }) => (
  <div style={{ padding: "20px 24px", background: theme.white, borderRadius: theme.radius, boxShadow: theme.shadow, border: `1px solid ${theme.gray100}` }}>
    <div style={{ fontSize: 26, fontWeight: 800, color }}>{value}</div>
    <div style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, marginTop: 2 }}>{label}</div>
    {sub && <div style={{ fontSize: 12, color: theme.gray400, marginTop: 2 }}>{sub}</div>}
  </div>
);

// ─── NAV ──────────────────────────────────────────────────────────────────────
const Nav = ({ page, setPage, user, setUser }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { label: "Browse", page: "browse" },
    { label: "How it works", page: "how" },
    { label: "Enterprise", page: "enterprise" },
  ];

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(255,255,255,0.97)", backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${theme.gray100}`,
      boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 64, gap: 32 }}>
        {/* Logo */}
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: theme.green, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 18 }}>F</div>
          <span style={{ fontWeight: 800, fontSize: 20, color: theme.gray900, letterSpacing: -0.5 }}>freelance<span style={{ color: theme.green }}>hub</span></span>
        </div>

        {/* Search bar - desktop */}
        <div style={{ flex: 1, maxWidth: 380, display: "flex", alignItems: "center", background: theme.gray50, border: `1.5px solid ${theme.gray200}`, borderRadius: 999, padding: "0 16px", gap: 8 }}>
          <span style={{ color: theme.gray400, fontSize: 15 }}>🔍</span>
          <input placeholder="Search for services..." style={{ border: "none", background: "transparent", outline: "none", fontSize: 14, color: theme.gray700, flex: 1, padding: "10px 0" }} />
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
          {!user ? (
            <>
              <Btn variant="ghost" onClick={() => setPage("login")} small>Sign in</Btn>
              <Btn variant="primary" onClick={() => setPage("signup")} small>Join Free</Btn>
            </>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Btn variant="ghost" onClick={() => setPage("messages")} small>💬 Messages</Btn>
              <div style={{ position: "relative" }}>
                <div onClick={() => setMenuOpen(!menuOpen)} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "6px 12px", borderRadius: 999, border: `1.5px solid ${theme.gray200}` }}>
                  <Avatar initials={user.initials} color={theme.green} size={28} />
                  <span style={{ fontSize: 14, fontWeight: 600, color: theme.gray700 }}>{user.name}</span>
                  <span style={{ fontSize: 11, color: theme.gray400 }}>▼</span>
                </div>
                {menuOpen && (
                  <div style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", background: theme.white, borderRadius: theme.radius, boxShadow: theme.shadowMd, border: `1px solid ${theme.gray100}`, width: 200, overflow: "hidden", zIndex: 200 }}>
                    {[
                      { label: "👤 Profile", page: "profile" },
                      { label: user.role === "seller" ? "📊 Seller Dashboard" : "🛒 Buyer Dashboard", page: user.role === "seller" ? "seller-dashboard" : "buyer-dashboard" },
                      { label: "📦 My Orders", page: "orders" },
                      { label: "💳 Payments", page: "payments" },
                      ...(user.role === "admin" ? [{ label: "⚙️ Admin Panel", page: "admin" }] : []),
                    ].map(item => (
                      <div key={item.page} onClick={() => { setPage(item.page); setMenuOpen(false); }} style={{ padding: "12px 20px", fontSize: 14, color: theme.gray700, cursor: "pointer", borderBottom: `1px solid ${theme.gray50}`, fontWeight: 500 }}
                        onMouseEnter={e => e.target.style.background = theme.gray50}
                        onMouseLeave={e => e.target.style.background = "transparent"}
                      >{item.label}</div>
                    ))}
                    <div onClick={() => { setUser(null); setPage("home"); setMenuOpen(false); }} style={{ padding: "12px 20px", fontSize: 14, color: "#dc2626", cursor: "pointer", fontWeight: 500 }}>🚪 Sign Out</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

// ─── PAGES ────────────────────────────────────────────────────────────────────

// HOME PAGE
const HomePage = ({ setPage }) => {
  const [query, setQuery] = useState("");
  const [animated, setAnimated] = useState(false);

  useEffect(() => { setTimeout(() => setAnimated(true), 100); }, []);

  const heroStyle = {
    background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f2d1f 100%)",
    padding: "80px 24px 100px",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  };

  return (
    <div>
      {/* HERO */}
      <section style={heroStyle}>
        {/* Background decoration */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(29,191,115,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(99,102,241,0.1) 0%, transparent 50%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 760, margin: "0 auto", position: "relative" }}>
          <div style={{
            opacity: animated ? 1 : 0, transform: animated ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)",
          }}>
            <Badge color={theme.green} bg={theme.green + "22"}>
              <span>✦</span> 2M+ freelancers ready to help
            </Badge>
            <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 900, color: "#fff", margin: "20px 0 16px", lineHeight: 1.1, letterSpacing: -1.5 }}>
              Find expert freelancers<br />
              <span style={{ color: theme.green }}>for any project</span>
            </h1>
            <p style={{ fontSize: 18, color: "#94a3b8", marginBottom: 40, lineHeight: 1.6 }}>
              From web development to design, marketing, and AI — hire top talent fast.
            </p>

            {/* Search bar */}
            <div style={{ display: "flex", gap: 0, background: "#fff", borderRadius: 999, padding: "6px 6px 6px 24px", boxShadow: "0 8px 40px rgba(0,0,0,0.3)", alignItems: "center", maxWidth: 620, margin: "0 auto" }}>
              <input
                placeholder="What service are you looking for?"
                value={query}
                onChange={e => setQuery(e.target.value)}
                style={{ flex: 1, border: "none", outline: "none", fontSize: 16, color: theme.gray800, background: "transparent" }}
              />
              <Btn onClick={() => setPage("browse")}>Search 🔍</Btn>
            </div>

            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
              {["Logo Design", "Website Development", "SEO", "Video Editing", "AI Chatbot"].map(t => (
                <span key={t} onClick={() => setPage("browse")} style={{ padding: "6px 16px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)", fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.borderColor = theme.green; e.target.style.color = theme.green; }}
                  onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.15)"; e.target.style.color = "rgba(255,255,255,0.7)"; }}
                >{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ maxWidth: 700, margin: "60px auto 0", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
          {[
            { value: "2M+", label: "Freelancers" },
            { value: "10M+", label: "Projects completed" },
            { value: "180+", label: "Countries" },
          ].map(s => (
            <div key={s.label} style={{ textAlign: "center", padding: 16 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ padding: "80px 24px", background: theme.white, maxWidth: 1200, margin: "0 auto" }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.gray900, textAlign: "center", marginBottom: 8 }}>Browse by category</h2>
        <p style={{ color: theme.gray500, textAlign: "center", marginBottom: 48 }}>Explore thousands of services across every industry</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {categories.map(cat => (
            <Card key={cat.id} onClick={() => setPage("browse")} style={{ padding: 24, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = theme.shadowMd; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = theme.shadow; }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{cat.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: theme.gray800, marginBottom: 4 }}>{cat.label}</div>
              <div style={{ fontSize: 13, color: theme.green, fontWeight: 500 }}>{cat.count}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* FEATURED FREELANCERS */}
      <section style={{ padding: "80px 24px", background: theme.gray50 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.gray900, marginBottom: 6 }}>Featured freelancers</h2>
              <p style={{ color: theme.gray500 }}>Handpicked top-rated professionals</p>
            </div>
            <Btn variant="outline" onClick={() => setPage("browse")}>View all →</Btn>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: 20 }}>
            {featuredFreelancers.map(f => (
              <Card key={f.id} onClick={() => setPage("gig")} style={{ padding: 24, cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <Avatar initials={f.avatar} color={f.color} size={48} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: theme.gray800 }}>{f.name}</div>
                    <div style={{ fontSize: 13, color: theme.gray500 }}>{f.title}</div>
                  </div>
                  <div style={{ marginLeft: "auto" }}><Badge>{f.badge}</Badge></div>
                </div>
                <p style={{ fontSize: 14, color: theme.gray600, marginBottom: 16, lineHeight: 1.5 }}>{f.desc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                  {f.tags.map(t => <span key={t} style={{ padding: "3px 10px", borderRadius: 999, background: theme.gray100, fontSize: 12, color: theme.gray600, fontWeight: 500 }}>{t}</span>)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, borderTop: `1px solid ${theme.gray100}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Stars rating={f.rating} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: theme.gray700 }}>{f.rating}</span>
                    <span style={{ fontSize: 12, color: theme.gray400 }}>({f.reviews})</span>
                  </div>
                  <div style={{ fontWeight: 700, color: theme.gray800 }}>From <span style={{ color: theme.green }}>${f.price}</span></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 24px", background: theme.white }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.gray900, marginBottom: 8 }}>How it works</h2>
          <p style={{ color: theme.gray500, marginBottom: 60 }}>Three simple steps to get your project done</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 40 }}>
            {[
              { step: "01", icon: "🔍", title: "Find your service", desc: "Browse thousands of categories or search for exactly what you need." },
              { step: "02", icon: "💬", title: "Chat & hire", desc: "Message sellers, compare packages, and hire the perfect freelancer." },
              { step: "03", icon: "🚀", title: "Get it done", desc: "Receive your work, request revisions, and release payment when satisfied." },
            ].map(s => (
              <div key={s.step} style={{ textAlign: "center" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: theme.greenLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 20px" }}>{s.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: theme.green, letterSpacing: 1, marginBottom: 8 }}>STEP {s.step}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: theme.gray800, marginBottom: 8 }}>{s.title}</div>
                <div style={{ color: theme.gray500, lineHeight: 1.6, fontSize: 14 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "80px 24px", background: theme.gray50 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: theme.gray900, textAlign: "center", marginBottom: 8 }}>Loved by thousands</h2>
          <p style={{ color: theme.gray500, textAlign: "center", marginBottom: 48 }}>Real stories from real customers</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {testimonials.map((t, i) => (
              <Card key={i} style={{ padding: 32 }}>
                <Stars rating={t.rating} size={16} />
                <p style={{ color: theme.gray600, margin: "16px 0 24px", lineHeight: 1.7, fontSize: 14 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avatar initials={t.avatar} color={t.color} size={40} />
                  <div>
                    <div style={{ fontWeight: 700, color: theme.gray800, fontSize: 14 }}>{t.name}</div>
                    <div style={{ color: theme.gray400, fontSize: 12 }}>{t.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px", background: "linear-gradient(135deg, #0f172a, #1e293b)", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: "#fff", marginBottom: 16 }}>Ready to get started?</h2>
          <p style={{ color: "#94a3b8", marginBottom: 40, fontSize: 16 }}>Join over 2 million freelancers and buyers on the world's fastest growing marketplace.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn onClick={() => setPage("signup")} style={{ padding: "14px 36px", fontSize: 16 }}>Start Buying →</Btn>
            <Btn variant="outline" style={{ padding: "14px 36px", fontSize: 16, borderColor: "#fff", color: "#fff" }}>Become a Seller</Btn>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: theme.gray900, color: theme.gray400, padding: "60px 24px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: theme.green, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 16 }}>F</div>
                <span style={{ fontWeight: 800, fontSize: 16, color: "#fff" }}>freelancehub</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7 }}>The world's work marketplace for freelancers and businesses.</p>
            </div>
            {[
              { title: "Company", links: ["About", "Careers", "Press", "Blog"] },
              { title: "Support", links: ["Help Center", "Contact Us", "Trust & Safety", "Community"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontWeight: 700, color: "#fff", marginBottom: 16, fontSize: 14 }}>{col.title}</div>
                {col.links.map(l => <div key={l} style={{ marginBottom: 10, fontSize: 13, cursor: "pointer" }}>{l}</div>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop: `1px solid ${theme.gray800}`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <span style={{ fontSize: 13 }}>© 2026 FreelanceHub, Inc. All rights reserved.</span>
            <div style={{ display: "flex", gap: 16 }}>
              {["🐦", "💼", "📘", "📸"].map((icon, i) => (
                <div key={i} style={{ width: 32, height: 32, borderRadius: "50%", background: theme.gray800, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 14 }}>{icon}</div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// AUTH PAGES
const AuthPage = ({ type, setUser, setPage }) => {
  const [form, setForm] = useState({ email: "", password: "", name: "", role: "buyer" });
  const [step, setStep] = useState(1);
  const isSignup = type === "signup";

  const handleSubmit = () => {
    const role = form.role;
    const name = form.name || form.email.split("@")[0];
    setUser({ name, initials: name.slice(0, 2).toUpperCase(), role, email: form.email });
    setPage(role === "seller" ? "seller-dashboard" : role === "admin" ? "admin" : "buyer-dashboard");
  };

  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: theme.gray50 }}>
      <Card style={{ width: "100%", maxWidth: 440, padding: 40 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: theme.green, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 24, margin: "0 auto 16px" }}>F</div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: theme.gray900, marginBottom: 6 }}>{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p style={{ color: theme.gray500, fontSize: 14 }}>{isSignup ? "Join millions of freelancers and buyers" : "Sign in to your account"}</p>
        </div>

        {/* Google login */}
        <button style={{ width: "100%", padding: "12px", borderRadius: theme.radiusSm, border: `1.5px solid ${theme.gray200}`, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 14, fontWeight: 600, color: theme.gray700, cursor: "pointer", marginBottom: 20 }}>
          <span style={{ fontSize: 18 }}>G</span> Continue with Google
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: theme.gray200 }} />
          <span style={{ color: theme.gray400, fontSize: 13 }}>or</span>
          <div style={{ flex: 1, height: 1, background: theme.gray200 }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {isSignup && <Input placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />}
          <Input placeholder="Email address" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <Input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />

          {isSignup && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, marginBottom: 8 }}>I want to:</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { value: "buyer", label: "🛒 Hire talent", desc: "Find & hire freelancers" },
                  { value: "seller", label: "💼 Sell services", desc: "Offer your expertise" },
                ].map(r => (
                  <div key={r.value} onClick={() => setForm({ ...form, role: r.value })} style={{
                    padding: "14px", borderRadius: theme.radiusSm, border: `2px solid ${form.role === r.value ? theme.green : theme.gray200}`,
                    cursor: "pointer", textAlign: "center", background: form.role === r.value ? theme.greenLight : theme.white, transition: "all 0.15s",
                  }}>
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{r.label}</div>
                    <div style={{ fontSize: 11, color: theme.gray500 }}>{r.desc}</div>
                  </div>
                ))}
              </div>
              {/* Demo: also allow admin */}
              <div onClick={() => setForm({ ...form, role: "admin" })} style={{ marginTop: 8, padding: "10px", borderRadius: theme.radiusSm, border: `2px solid ${form.role === "admin" ? theme.green : theme.gray200}`, cursor: "pointer", textAlign: "center", fontSize: 13, color: theme.gray500 }}>
                ⚙️ Admin (demo only)
              </div>
            </div>
          )}

          <Btn onClick={handleSubmit} style={{ width: "100%", justifyContent: "center", padding: "14px" }}>
            {isSignup ? "Create Account →" : "Sign In →"}
          </Btn>
        </div>

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: theme.gray500 }}>
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <span onClick={() => setPage(isSignup ? "login" : "signup")} style={{ color: theme.green, fontWeight: 600, cursor: "pointer" }}>
            {isSignup ? "Sign in" : "Sign up free"}
          </span>
        </p>
      </Card>
    </div>
  );
};

// BROWSE PAGE
const BrowsePage = ({ setPage }) => {
  const [filters, setFilters] = useState({ price: "any", rating: "any", delivery: "any", category: "all" });
  const [search, setSearch] = useState("");

  const filtered = mockGigs.filter(g => {
    if (filters.category !== "all" && g.category.toLowerCase() !== filters.category) return false;
    if (search && !g.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 8 }}>Browse Services</h1>
      <p style={{ color: theme.gray500, marginBottom: 32 }}>Showing {filtered.length} results</p>

      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 32, alignItems: "start" }}>
        {/* Sidebar filters */}
        <Card style={{ padding: 24, position: "sticky", top: 80 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 20, color: theme.gray800 }}>Filters</h3>

          <Input placeholder="Search services..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 24 }} />

          {[
            { label: "Category", key: "category", options: [{ v: "all", l: "All categories" }, { v: "development", l: "Development" }, { v: "design", l: "Design" }, { v: "marketing", l: "Marketing" }, { v: "video", l: "Video" }, { v: "writing", l: "Writing" }, { v: "ai", l: "AI Services" }] },
            { label: "Budget", key: "price", options: [{ v: "any", l: "Any budget" }, { v: "under50", l: "Under $50" }, { v: "50-100", l: "$50 - $100" }, { v: "over100", l: "Over $100" }] },
            { label: "Delivery time", key: "delivery", options: [{ v: "any", l: "Any time" }, { v: "1day", l: "Up to 1 day" }, { v: "3days", l: "Up to 3 days" }, { v: "7days", l: "Up to 7 days" }] },
            { label: "Seller rating", key: "rating", options: [{ v: "any", l: "Any rating" }, { v: "4.5", l: "4.5 & above" }, { v: "4", l: "4.0 & above" }] },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: theme.gray700, marginBottom: 10 }}>{f.label}</div>
              {f.options.map(opt => (
                <label key={opt.v} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, cursor: "pointer" }}>
                  <input type="radio" name={f.key} checked={filters[f.key] === opt.v} onChange={() => setFilters({ ...filters, [f.key]: opt.v })} style={{ accentColor: theme.green }} />
                  <span style={{ fontSize: 13, color: theme.gray600 }}>{opt.l}</span>
                </label>
              ))}
            </div>
          ))}
        </Card>

        {/* Gig grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {filtered.map(gig => (
            <Card key={gig.id} onClick={() => setPage("gig")} style={{ cursor: "pointer" }}>
              {/* Gig image */}
              <div style={{ height: 160, background: `linear-gradient(135deg, ${gig.color}22, ${gig.color}11)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56 }}>
                {gig.image}
              </div>
              <div style={{ padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <Avatar initials={gig.avatar} color={gig.color} size={30} />
                  <div style={{ fontSize: 13, fontWeight: 600, color: theme.gray700 }}>{gig.seller}</div>
                </div>
                <p style={{ fontSize: 14, fontWeight: 600, color: theme.gray800, marginBottom: 12, lineHeight: 1.4 }}>{gig.title}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
                  <Stars rating={gig.rating} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: theme.gray700 }}>{gig.rating}</span>
                  <span style={{ fontSize: 12, color: theme.gray400 }}>({gig.reviews})</span>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                  {gig.tags.map(t => <span key={t} style={{ padding: "2px 8px", borderRadius: 999, background: theme.gray100, fontSize: 11, color: theme.gray600 }}>{t}</span>)}
                </div>
                <div style={{ borderTop: `1px solid ${theme.gray100}`, paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: theme.gray400 }}>⏱ {gig.delivery}</span>
                  <div style={{ fontWeight: 700, color: theme.gray800 }}>From <span style={{ color: theme.green }}>${gig.price}</span></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// GIG PAGE
const GigPage = ({ setPage, user }) => {
  const gig = featuredFreelancers[0];
  const [selectedPkg, setSelectedPkg] = useState("standard");
  const [faqOpen, setFaqOpen] = useState(null);

  const packages = {
    basic: { name: "Basic", price: 85, delivery: "3 days", revisions: 2, desc: "Landing page with responsive design", features: ["1 page", "Responsive", "Source code", "2 revisions"] },
    standard: { name: "Standard", price: 255, delivery: "7 days", revisions: 5, desc: "Full website with up to 5 pages", features: ["5 pages", "Responsive", "Source code", "5 revisions", "SEO basics"] },
    premium: { name: "Premium", price: 510, delivery: "14 days", revisions: 10, desc: "Full-stack app with database & API", features: ["Unlimited pages", "Full-stack", "Database", "10 revisions", "SEO + deployment"] },
  };

  const pkg = packages[selectedPkg];

  const faqs = [
    { q: "What tech stack do you use?", a: "I primarily work with React, Next.js, Node.js, and PostgreSQL. I can also work with Vue.js, Python/Django, or any stack you prefer." },
    { q: "Do you offer revisions?", a: "Yes! Each package includes a set number of revisions. Additional revisions can be purchased if needed." },
    { q: "What do you need to get started?", a: "I'll need your design files (Figma/XD) or a brief description of what you want. The more detail, the better!" },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 40, alignItems: "start" }}>
        {/* Left: gig details */}
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            <Badge color={theme.gray500} bg={theme.gray100}>Development & Tech</Badge>
            <Badge color={theme.gray500} bg={theme.gray100}>Web Development</Badge>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 20, lineHeight: 1.3 }}>
            I will build a modern full-stack web application with React & Node.js
          </h1>

          {/* Seller card */}
          <Card style={{ padding: 20, marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Avatar initials="SC" color="#6366f1" size={56} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 18, color: theme.gray800 }}>Sarah Chen</div>
                <div style={{ color: theme.gray500, fontSize: 14 }}>Full-Stack Developer</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                  <Stars rating={4.9} />
                  <span style={{ fontWeight: 600, fontSize: 13 }}>4.9</span>
                  <span style={{ color: theme.gray400, fontSize: 13 }}>(342 reviews)</span>
                </div>
              </div>
              <div><Badge>Top Rated</Badge></div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 20, paddingTop: 20, borderTop: `1px solid ${theme.gray100}` }}>
              {[{ label: "From", val: "$85" }, { label: "Delivery", val: "3 days" }, { label: "Response", val: "1 hour" }].map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, color: theme.gray800, fontSize: 16 }}>{s.val}</div>
                  <div style={{ fontSize: 12, color: theme.gray400, marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Gig image */}
          <div style={{ height: 280, background: "linear-gradient(135deg, #6366f122, #8b5cf611)", borderRadius: theme.radius, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, marginBottom: 32 }}>💻</div>

          {/* Description */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: theme.gray800, marginBottom: 16 }}>About this gig</h2>
          <p style={{ color: theme.gray600, lineHeight: 1.8, marginBottom: 32 }}>
            I will build a complete, production-ready web application using React, Node.js, and PostgreSQL. With 5+ years of experience, I deliver clean, scalable, and well-documented code that's easy to maintain and extend. Each project includes a full deployment setup and post-delivery support.
          </p>

          {/* Package comparison table */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Compare packages</h2>
          <div style={{ overflowX: "auto", marginBottom: 32 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "12px 16px", background: theme.gray50, color: theme.gray600, fontWeight: 600, borderRadius: "8px 0 0 0" }}>Feature</th>
                  {Object.values(packages).map(p => (
                    <th key={p.name} style={{ textAlign: "center", padding: "12px 16px", background: theme.gray50, color: theme.gray700, fontWeight: 700 }}>{p.name}<br /><span style={{ color: theme.green, fontSize: 16 }}>${p.price}</span></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {["Delivery", "Revisions", "1 page", "5 pages", "Full-stack", "SEO + deployment"].map((feat, i) => (
                  <tr key={feat} style={{ borderBottom: `1px solid ${theme.gray100}` }}>
                    <td style={{ padding: "12px 16px", color: theme.gray600 }}>{feat}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>{i === 0 ? "3 days" : i === 1 ? "2" : i === 2 ? "✅" : i === 3 ? "—" : "—"}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center", background: theme.greenLight }}>{i === 0 ? "7 days" : i === 1 ? "5" : "✅"}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>{i === 0 ? "14 days" : i === 1 ? "10" : "✅"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Reviews */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Reviews <span style={{ color: theme.gray400, fontWeight: 400, fontSize: 16 }}>(342)</span></h2>
          {[
            { name: "James T.", rating: 5, text: "Exceptional work! Sarah delivered ahead of schedule and the code quality is outstanding.", time: "2 days ago", avatar: "JT", color: "#0ea5e9" },
            { name: "Emma R.", rating: 5, text: "Third project with Sarah and she never disappoints. Highly recommended for any React work.", time: "1 week ago", avatar: "ER", color: "#8b5cf6" },
          ].map((r, i) => (
            <div key={i} style={{ paddingBottom: 24, marginBottom: 24, borderBottom: `1px solid ${theme.gray100}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                <Avatar initials={r.avatar} color={r.color} size={36} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: theme.gray800 }}>{r.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Stars rating={r.rating} />
                    <span style={{ color: theme.gray400, fontSize: 12 }}>{r.time}</span>
                  </div>
                </div>
              </div>
              <p style={{ color: theme.gray600, fontSize: 14, lineHeight: 1.6 }}>{r.text}</p>
            </div>
          ))}

          {/* FAQ */}
          <h2 style={{ fontSize: 20, fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>FAQ</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderBottom: `1px solid ${theme.gray100}`, marginBottom: 4 }}>
              <div onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ padding: "16px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 600, color: theme.gray800, fontSize: 14 }}>{f.q}</span>
                <span style={{ color: theme.gray400 }}>{faqOpen === i ? "▲" : "▼"}</span>
              </div>
              {faqOpen === i && <p style={{ color: theme.gray600, fontSize: 14, lineHeight: 1.7, paddingBottom: 16 }}>{f.a}</p>}
            </div>
          ))}
        </div>

        {/* Right: sticky order card */}
        <div style={{ position: "sticky", top: 80 }}>
          <Card style={{ padding: 0, overflow: "hidden" }}>
            {/* Package tabs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
              {Object.entries(packages).map(([key, p]) => (
                <div key={key} onClick={() => setSelectedPkg(key)} style={{
                  padding: "14px 8px", textAlign: "center", cursor: "pointer",
                  background: selectedPkg === key ? theme.white : theme.gray50,
                  borderBottom: selectedPkg === key ? `2px solid ${theme.green}` : `2px solid ${theme.gray200}`,
                  transition: "all 0.15s",
                }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: selectedPkg === key ? theme.green : theme.gray500 }}>{p.name}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: theme.gray800 }}>${p.price}</div>
                </div>
              ))}
            </div>

            <div style={{ padding: 24 }}>
              <p style={{ color: theme.gray600, fontSize: 14, marginBottom: 20 }}>{pkg.desc}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div style={{ background: theme.gray50, borderRadius: theme.radiusSm, padding: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 18 }}>⏱</div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: theme.gray800 }}>{pkg.delivery}</div>
                  <div style={{ fontSize: 12, color: theme.gray400 }}>Delivery</div>
                </div>
                <div style={{ background: theme.gray50, borderRadius: theme.radiusSm, padding: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 18 }}>🔄</div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: theme.gray800 }}>{pkg.revisions}</div>
                  <div style={{ fontSize: 12, color: theme.gray400 }}>Revisions</div>
                </div>
              </div>
              {pkg.features.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ color: theme.green, fontWeight: 700 }}>✓</span>
                  <span style={{ fontSize: 13, color: theme.gray600 }}>{f}</span>
                </div>
              ))}

              <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${theme.gray100}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <span style={{ color: theme.gray600, fontSize: 14 }}>Total</span>
                  <span style={{ fontSize: 22, fontWeight: 900, color: theme.gray900 }}>${pkg.price}</span>
                </div>
                <Btn onClick={() => setPage("checkout")} style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: 15 }}>
                  Continue ${pkg.price} →
                </Btn>
                <Btn variant="ghost" onClick={() => setPage("messages")} style={{ width: "100%", justifyContent: "center", marginTop: 10, color: theme.gray600, fontSize: 14 }}>
                  💬 Contact Seller
                </Btn>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// SELLER DASHBOARD
const SellerDashboard = ({ user, setPage }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "📊 Overview" },
    { id: "gigs", label: "📋 My Gigs" },
    { id: "orders", label: "📦 Orders" },
    { id: "earnings", label: "💰 Earnings" },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 4 }}>Seller Dashboard</h1>
          <p style={{ color: theme.gray500 }}>Welcome back, {user?.name || "Seller"} 👋</p>
        </div>
        <Btn onClick={() => setPage("create-gig")}>+ Create New Gig</Btn>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, background: theme.gray100, padding: 4, borderRadius: theme.radiusSm, marginBottom: 32, width: "fit-content" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: "8px 20px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
            background: activeTab === t.id ? theme.white : "transparent",
            color: activeTab === t.id ? theme.gray800 : theme.gray500,
            boxShadow: activeTab === t.id ? theme.shadow : "none",
            transition: "all 0.2s",
          }}>{t.label}</button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
            <Stat label="Total Earnings" value="$8,420" sub="This month: $1,240" color={theme.green} />
            <Stat label="Active Orders" value="7" sub="2 due this week" color="#6366f1" />
            <Stat label="Total Reviews" value="342" sub="⭐ 4.9 avg rating" color="#f59e0b" />
            <Stat label="Completion Rate" value="98%" sub="Last 30 days" color="#0ea5e9" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
            <Card style={{ padding: 24 }}>
              <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Recent Orders</h3>
              {mockOrders.slice(0, 3).map(o => (
                <div key={o.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 0", borderBottom: `1px solid ${theme.gray100}` }}>
                  <Avatar initials={o.avatar} color={o.color} size={36} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: theme.gray800 }}>{o.gig}</div>
                    <div style={{ fontSize: 12, color: theme.gray400 }}>{o.id} · Due {o.dueDate}</div>
                  </div>
                  <StatusBadge status={o.status} />
                  <div style={{ fontWeight: 700, color: theme.gray800 }}>${o.price}</div>
                </div>
              ))}
            </Card>
            <Card style={{ padding: 24 }}>
              <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Wallet</h3>
              <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b)", borderRadius: theme.radius, padding: 24, color: "#fff", marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>Available Balance</div>
                <div style={{ fontSize: 32, fontWeight: 900 }}>$2,840</div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>Pending: $680</div>
              </div>
              <Btn style={{ width: "100%", justifyContent: "center" }}>Withdraw Funds</Btn>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "gigs" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {mockGigs.slice(0, 3).map(g => (
              <Card key={g.id} style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ height: 120, background: `linear-gradient(135deg, ${g.color}22, ${g.color}11)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>{g.image}</div>
                <div style={{ padding: 20 }}>
                  <p style={{ fontWeight: 600, fontSize: 14, color: theme.gray800, marginBottom: 8 }}>{g.title}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Badge>Active</Badge>
                    <div style={{ fontWeight: 700, color: theme.green }}>From ${g.price}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                    <Btn variant="outline" small style={{ flex: 1, justifyContent: "center" }}>Edit</Btn>
                    <Btn variant="ghost" small style={{ flex: 1, justifyContent: "center" }}>Preview</Btn>
                  </div>
                </div>
              </Card>
            ))}
            <div onClick={() => setPage("create-gig")} style={{ border: `2px dashed ${theme.gray200}`, borderRadius: theme.radius, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, cursor: "pointer", color: theme.gray400 }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>+</div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Create New Gig</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "earnings" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
            <Stat label="This Month" value="$1,240" color={theme.green} />
            <Stat label="Last Month" value="$2,100" color="#6366f1" />
            <Stat label="Total Earned" value="$8,420" color="#f59e0b" />
            <Stat label="Pending" value="$680" color="#0ea5e9" />
          </div>
          <Card style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, color: theme.gray800 }}>Transaction History</h3>
              <Btn variant="outline" small>Download CSV</Btn>
            </div>
            {mockTransactions.map(tx => (
              <div key={tx.id} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${theme.gray100}`, gap: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: tx.type === "Earning" ? theme.greenLight : "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                  {tx.type === "Earning" ? "💰" : "🏦"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: theme.gray800 }}>{tx.desc}</div>
                  <div style={{ fontSize: 12, color: theme.gray400 }}>{tx.id} · {tx.date}</div>
                </div>
                <StatusBadge status={tx.status} />
                <div style={{ fontWeight: 700, color: tx.type === "Earning" ? theme.green : "#dc2626", fontSize: 15 }}>{tx.amount}</div>
              </div>
            ))}
          </Card>
        </div>
      )}
    </div>
  );
};

// CREATE GIG PAGE
const CreateGigPage = ({ setPage }) => {
  const [form, setForm] = useState({ title: "", category: "", description: "", tags: "", basicPrice: "", standardPrice: "", premiumPrice: "" });
  const [step, setStep] = useState(1);

  const steps = ["Overview", "Pricing", "Description", "Gallery", "Publish"];

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 8 }}>Create a New Gig</h1>
      <p style={{ color: theme.gray500, marginBottom: 40 }}>Fill out the details to publish your service</p>

      {/* Step indicators */}
      <div style={{ display: "flex", gap: 0, marginBottom: 40, overflowX: "auto" }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center" }}>
            <div onClick={() => setStep(i + 1)} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, background: step > i ? theme.green : step === i + 1 ? theme.green : theme.gray100, color: step >= i + 1 ? "#fff" : theme.gray400, flexShrink: 0 }}>{step > i + 1 ? "✓" : i + 1}</div>
              <span style={{ fontSize: 13, fontWeight: 600, color: step === i + 1 ? theme.gray900 : theme.gray400, whiteSpace: "nowrap" }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ width: 32, height: 2, background: step > i + 1 ? theme.green : theme.gray200, margin: "0 8px" }} />}
          </div>
        ))}
      </div>

      <Card style={{ padding: 32 }}>
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: theme.gray700, display: "block", marginBottom: 8 }}>Gig Title *</label>
              <Input placeholder="I will build a modern React web application" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              <div style={{ fontSize: 12, color: theme.gray400, marginTop: 6 }}>80 characters max. Start with "I will"</div>
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: theme.gray700, display: "block", marginBottom: 8 }}>Category *</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} style={{ width: "100%", padding: "11px 16px", borderRadius: theme.radiusSm, border: `1.5px solid ${theme.gray200}`, fontSize: 14, outline: "none", background: theme.white, color: theme.gray800 }}>
                <option value="">Select a category</option>
                {categories.map(c => <option key={c.id} value={c.label}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: theme.gray700, display: "block", marginBottom: 8 }}>Search Tags</label>
              <Input placeholder="react, nodejs, web development, api" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} />
              <div style={{ fontSize: 12, color: theme.gray400, marginTop: 6 }}>Add up to 5 tags (comma separated)</div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 24 }}>Set your pricing packages</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {[
                { key: "basicPrice", label: "Basic", color: "#6366f1" },
                { key: "standardPrice", label: "Standard", color: theme.green },
                { key: "premiumPrice", label: "Premium", color: "#f59e0b" },
              ].map(pkg => (
                <div key={pkg.key} style={{ border: `2px solid ${theme.gray100}`, borderRadius: theme.radius, padding: 20 }}>
                  <div style={{ fontWeight: 700, color: pkg.color, marginBottom: 16 }}>{pkg.label}</div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontSize: 12, color: theme.gray500, display: "block", marginBottom: 4 }}>Price ($)</label>
                    <Input placeholder="Starting at" type="number" value={form[pkg.key]} onChange={e => setForm({ ...form, [pkg.key]: e.target.value })} />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ fontSize: 12, color: theme.gray500, display: "block", marginBottom: 4 }}>Delivery (days)</label>
                    <Input placeholder="e.g. 3" type="number" />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: theme.gray500, display: "block", marginBottom: 4 }}>Description</label>
                    <textarea placeholder="Describe what's included..." style={{ width: "100%", padding: "10px", borderRadius: theme.radiusSm, border: `1.5px solid ${theme.gray200}`, fontSize: 13, resize: "vertical", height: 80, boxSizing: "border-box" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <label style={{ fontSize: 13, fontWeight: 700, color: theme.gray700, display: "block", marginBottom: 8 }}>Gig Description *</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe your service in detail. What will you deliver? What does the buyer need to provide? Any requirements?" style={{ width: "100%", padding: "16px", borderRadius: theme.radiusSm, border: `1.5px solid ${theme.gray200}`, fontSize: 14, height: 240, boxSizing: "border-box", resize: "vertical", lineHeight: 1.7 }} />
            <div style={{ fontSize: 12, color: theme.gray400, marginTop: 6 }}>Minimum 120 characters. Be specific and highlight your expertise.</div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 8 }}>Add photos & videos</h3>
            <p style={{ color: theme.gray500, fontSize: 14, marginBottom: 24 }}>Showcase your work with high-quality images. This is the first thing buyers see.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {[1, 2, 3].map(i => (
                <div key={i} style={{ height: 160, border: `2px dashed ${theme.gray200}`, borderRadius: theme.radius, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", color: theme.gray400, transition: "all 0.2s" }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>📸</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Upload image</div>
                  <div style={{ fontSize: 11, marginTop: 4 }}>JPG, PNG up to 50MB</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🚀</div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: theme.gray900, marginBottom: 12 }}>Ready to publish?</h3>
            <p style={{ color: theme.gray500, marginBottom: 32, lineHeight: 1.7 }}>Your gig will be reviewed and published within 24 hours. You'll receive a notification once it's live.</p>
            <div style={{ background: theme.greenLight, borderRadius: theme.radius, padding: 20, textAlign: "left", marginBottom: 32 }}>
              {["Professional profile photo", "Clear service description", "Competitive pricing set", "High-quality portfolio images"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, fontSize: 14 }}>
                  <span style={{ color: theme.green, fontWeight: 700 }}>✓</span>
                  <span style={{ color: theme.gray700 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, paddingTop: 24, borderTop: `1px solid ${theme.gray100}` }}>
          <Btn variant="ghost" onClick={() => step > 1 ? setStep(step - 1) : setPage("seller-dashboard")}>← Back</Btn>
          <Btn onClick={() => step < 5 ? setStep(step + 1) : setPage("seller-dashboard")}>
            {step === 5 ? "Publish Gig 🚀" : "Continue →"}
          </Btn>
        </div>
      </Card>
    </div>
  );
};

// BUYER DASHBOARD
const BuyerDashboard = ({ user, setPage }) => (
  <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 4 }}>Buyer Dashboard</h1>
        <p style={{ color: theme.gray500 }}>Manage your orders and projects</p>
      </div>
      <Btn onClick={() => setPage("browse")}>Browse Services 🔍</Btn>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
      <Stat label="Active Orders" value="3" color="#6366f1" />
      <Stat label="Completed Orders" value="18" color={theme.green} />
      <Stat label="Total Spent" value="$2,140" color="#f59e0b" />
      <Stat label="Saved Gigs" value="12" color="#0ea5e9" />
    </div>

    <Card style={{ padding: 24 }}>
      <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>My Orders</h3>
      {mockOrders.map(order => (
        <div key={order.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: `1px solid ${theme.gray100}` }}>
          <Avatar initials={order.avatar} color={order.color} size={44} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: theme.gray800, marginBottom: 2 }}>{order.gig}</div>
            <div style={{ fontSize: 13, color: theme.gray500 }}>by {order.seller} · {order.id}</div>
            <div style={{ fontSize: 12, color: theme.gray400, marginTop: 2 }}>Due: {order.dueDate}</div>
          </div>
          <StatusBadge status={order.status} />
          <div style={{ fontWeight: 700, color: theme.gray800, fontSize: 16 }}>${order.price}</div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="outline" small onClick={() => setPage("messages")}>Message</Btn>
            {order.status === "Delivered" && <Btn small>Accept ✓</Btn>}
          </div>
        </div>
      ))}
    </Card>
  </div>
);

// MESSAGES PAGE
const MessagesPage = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(mockMessages);
  const [activeConv, setActiveConv] = useState(0);

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: "You", avatar: "ME", color: theme.green, text: input, time: "Now", mine: true }]);
    setInput("");
  };

  const convos = [
    { name: "Sarah Chen", avatar: "SC", color: "#6366f1", last: "Absolutely, I'll start today", time: "10:37 AM", unread: 2 },
    { name: "Marcus Williams", avatar: "MW", color: "#ec4899", last: "Logo options sent for review", time: "Yesterday", unread: 0 },
    { name: "Aisha Patel", avatar: "AP", color: "#f59e0b", last: "SEO report ready!", time: "Mar 1", unread: 0 },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 24 }}>Messages</h1>
      <Card style={{ display: "grid", gridTemplateColumns: "300px 1fr", height: 560, overflow: "hidden" }}>
        {/* Conversation list */}
        <div style={{ borderRight: `1px solid ${theme.gray100}`, overflowY: "auto" }}>
          {convos.map((c, i) => (
            <div key={i} onClick={() => setActiveConv(i)} style={{ padding: "16px 20px", cursor: "pointer", background: activeConv === i ? theme.gray50 : "transparent", borderBottom: `1px solid ${theme.gray50}`, transition: "background 0.15s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ position: "relative" }}>
                  <Avatar initials={c.avatar} color={c.color} size={40} />
                  {c.unread > 0 && <div style={{ position: "absolute", top: -2, right: -2, width: 16, height: 16, borderRadius: "50%", background: theme.green, color: "#fff", fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{c.unread}</div>}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 14, color: theme.gray800 }}>{c.name}</span>
                    <span style={{ fontSize: 11, color: theme.gray400 }}>{c.time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: theme.gray500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.last}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat area */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* Header */}
          <div style={{ padding: "16px 24px", borderBottom: `1px solid ${theme.gray100}`, display: "flex", alignItems: "center", gap: 16 }}>
            <Avatar initials={convos[activeConv].avatar} color={convos[activeConv].color} size={36} />
            <div>
              <div style={{ fontWeight: 700, color: theme.gray800 }}>{convos[activeConv].name}</div>
              <div style={{ fontSize: 12, color: theme.green }}>● Online</div>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <Btn variant="outline" small>View Order</Btn>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
            {messages.map(m => (
              <div key={m.id} style={{ display: "flex", gap: 10, flexDirection: m.mine ? "row-reverse" : "row", alignItems: "flex-end" }}>
                {!m.mine && <Avatar initials={m.avatar} color={m.color} size={28} />}
                <div style={{ maxWidth: "70%" }}>
                  <div style={{
                    padding: "12px 16px", borderRadius: 14,
                    background: m.mine ? theme.green : theme.gray100,
                    color: m.mine ? "#fff" : theme.gray800,
                    fontSize: 14, lineHeight: 1.5,
                    borderBottomRightRadius: m.mine ? 4 : 14,
                    borderBottomLeftRadius: m.mine ? 14 : 4,
                  }}>{m.text}</div>
                  <div style={{ fontSize: 11, color: theme.gray400, marginTop: 4, textAlign: m.mine ? "right" : "left" }}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: "16px 24px", borderTop: `1px solid ${theme.gray100}`, display: "flex", gap: 12, alignItems: "center" }}>
            <button style={{ width: 36, height: 36, borderRadius: "50%", border: `1.5px solid ${theme.gray200}`, background: "transparent", cursor: "pointer", fontSize: 16 }}>📎</button>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Type a message..."
              style={{ flex: 1, padding: "10px 16px", borderRadius: 999, border: `1.5px solid ${theme.gray200}`, fontSize: 14, outline: "none" }}
            />
            <button onClick={send} style={{ width: 40, height: 40, borderRadius: "50%", background: theme.green, border: "none", cursor: "pointer", color: "#fff", fontSize: 16 }}>↑</button>
          </div>
        </div>
      </Card>
    </div>
  );
};

// CHECKOUT PAGE
const CheckoutPage = ({ setPage }) => {
  const [form, setForm] = useState({ card: "", expiry: "", cvv: "", name: "" });
  const [done, setDone] = useState(false);

  if (done) return (
    <div style={{ maxWidth: 500, margin: "80px auto", padding: 24, textAlign: "center" }}>
      <div style={{ fontSize: 72, marginBottom: 24 }}>🎉</div>
      <h2 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 12 }}>Order Placed!</h2>
      <p style={{ color: theme.gray500, marginBottom: 32 }}>Your order has been placed successfully. Sarah will begin working on your project shortly.</p>
      <div style={{ background: theme.greenLight, borderRadius: theme.radius, padding: 20, marginBottom: 32 }}>
        <div style={{ fontSize: 14, color: theme.gray600 }}>Order #ORD-2848</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: theme.gray800, marginTop: 4 }}>React Web Application — Standard</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: theme.green, marginTop: 8 }}>$255.00</div>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        <Btn onClick={() => setPage("orders")}>View Orders</Btn>
        <Btn variant="outline" onClick={() => setPage("messages")}>Message Seller</Btn>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 32 }}>Checkout</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 32, alignItems: "start" }}>
        <div>
          <Card style={{ padding: 24, marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Payment Details</h3>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {["💳 Card", "🏦 Bank", "💰 Wallet"].map(m => (
                <button key={m} style={{ flex: 1, padding: "10px", borderRadius: theme.radiusSm, border: `1.5px solid ${m === "💳 Card" ? theme.green : theme.gray200}`, background: m === "💳 Card" ? theme.greenLight : "transparent", fontSize: 13, fontWeight: 600, cursor: "pointer", color: m === "💳 Card" ? theme.green : theme.gray600 }}>{m}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, display: "block", marginBottom: 6 }}>Card Number</label>
                <Input placeholder="4242 4242 4242 4242" value={form.card} onChange={e => setForm({ ...form, card: e.target.value })} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, display: "block", marginBottom: 6 }}>Expiry</label>
                  <Input placeholder="MM / YY" value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} />
                </div>
                <div>
                  <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, display: "block", marginBottom: 6 }}>CVV</label>
                  <Input placeholder="123" type="password" value={form.cvv} onChange={e => setForm({ ...form, cvv: e.target.value })} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, display: "block", marginBottom: 6 }}>Name on Card</label>
                <Input placeholder="John Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16, padding: "12px 16px", background: theme.gray50, borderRadius: theme.radiusSm }}>
              <span style={{ fontSize: 18 }}>🔒</span>
              <span style={{ fontSize: 13, color: theme.gray500 }}>Secured by Stripe. Your payment info is encrypted and never stored.</span>
            </div>
          </Card>
        </div>

        <div>
          <Card style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Order Summary</h3>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, padding: 16, background: theme.gray50, borderRadius: theme.radiusSm }}>
              <Avatar initials="SC" color="#6366f1" size={44} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: theme.gray800 }}>React Web Application</div>
                <div style={{ fontSize: 13, color: theme.gray500 }}>by Sarah Chen · Standard Package</div>
                <div style={{ fontSize: 12, color: theme.gray400, marginTop: 4 }}>⏱ 7 day delivery</div>
              </div>
            </div>
            {[
              { label: "Service fee", val: "$255.00" },
              { label: "Platform fee (5%)", val: "$12.75" },
              { label: "Tax", val: "$0.00" },
            ].map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14, color: theme.gray600 }}>
                <span>{r.label}</span><span>{r.val}</span>
              </div>
            ))}
            <div style={{ borderTop: `2px solid ${theme.gray200}`, paddingTop: 14, display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: theme.gray800 }}>Total</span>
              <span style={{ fontWeight: 900, fontSize: 20, color: theme.gray900 }}>$267.75</span>
            </div>
            <Btn onClick={() => setDone(true)} style={{ width: "100%", justifyContent: "center", padding: 14, fontSize: 15 }}>
              🔒 Place Order $267.75
            </Btn>
            <p style={{ textAlign: "center", fontSize: 12, color: theme.gray400, marginTop: 12 }}>
              By placing this order, you agree to our Terms of Service
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

// ORDERS PAGE
const OrdersPage = ({ setPage }) => (
  <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px" }}>
    <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 32 }}>My Orders</h1>
    <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
      {["All", "Active", "In Progress", "Delivered", "Completed"].map(f => (
        <button key={f} style={{ padding: "8px 18px", borderRadius: 999, border: `1.5px solid ${f === "All" ? theme.green : theme.gray200}`, background: f === "All" ? theme.greenLight : "transparent", color: f === "All" ? theme.green : theme.gray600, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>{f}</button>
      ))}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {mockOrders.map(order => (
        <Card key={order.id} style={{ padding: 24 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
            <Avatar initials={order.avatar} color={order.color} size={52} />
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: theme.gray900 }}>{order.gig}</span>
                <StatusBadge status={order.status} />
              </div>
              <div style={{ fontSize: 14, color: theme.gray500, marginBottom: 8 }}>by {order.seller} · {order.id}</div>
              <div style={{ display: "flex", gap: 24, fontSize: 13, color: theme.gray500 }}>
                <span>📅 Due: {order.dueDate}</span>
                <span>💰 ${order.price}</span>
              </div>

              {/* Progress bar */}
              {order.status === "In Progress" && (
                <div style={{ marginTop: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: theme.gray400, marginBottom: 6 }}>
                    <span>Progress</span><span>65%</span>
                  </div>
                  <div style={{ height: 6, background: theme.gray100, borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: "65%", background: theme.green, borderRadius: 999 }} />
                  </div>
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Btn variant="outline" small onClick={() => setPage("messages")}>💬 Message</Btn>
              {order.status === "Delivered" && (
                <>
                  <Btn small>✓ Accept</Btn>
                  <Btn variant="ghost" small>Request Revision</Btn>
                </>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// PAYMENTS PAGE
const PaymentsPage = ({ user }) => (
  <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px" }}>
    <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 32 }}>Payments & Billing</h1>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 32 }}>
      <Card style={{ padding: 28, background: "linear-gradient(135deg, #0f172a, #1e293b)", color: "#fff" }}>
        <div style={{ fontSize: 13, color: "#64748b", marginBottom: 8 }}>Available Balance</div>
        <div style={{ fontSize: 36, fontWeight: 900 }}>$2,840.00</div>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <Btn style={{ background: theme.green, padding: "10px 20px", fontSize: 13 }}>Withdraw</Btn>
          <Btn style={{ background: "rgba(255,255,255,0.1)", color: "#fff", padding: "10px 20px", fontSize: 13 }}>Add Funds</Btn>
        </div>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Stat label="Pending" value="$680" color="#f59e0b" />
        <Stat label="This Month" value="$1,240" color={theme.green} />
        <Stat label="Total Earned" value="$8,420" color="#6366f1" />
        <Stat label="Withdrawn" value="$5,580" color="#0ea5e9" />
      </div>
    </div>

    <Card style={{ padding: 24, marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <h3 style={{ fontWeight: 700, color: theme.gray800 }}>Transaction History</h3>
        <Btn variant="outline" small>Download Invoice</Btn>
      </div>
      {mockTransactions.map(tx => (
        <div key={tx.id} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${theme.gray100}`, gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: tx.type === "Earning" ? theme.greenLight : "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
            {tx.type === "Earning" ? "💰" : "🏦"}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: theme.gray800 }}>{tx.desc}</div>
            <div style={{ fontSize: 12, color: theme.gray400, marginTop: 2 }}>{tx.id} · {tx.date}</div>
          </div>
          <StatusBadge status={tx.status} />
          <div style={{ fontWeight: 700, fontSize: 15, color: tx.type === "Earning" ? theme.green : "#dc2626" }}>{tx.amount}</div>
        </div>
      ))}
    </Card>

    <Card style={{ padding: 24 }}>
      <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Payment Methods</h3>
      {[
        { type: "Visa", last4: "4242", exp: "12/26", icon: "💳", default: true },
        { type: "Mastercard", last4: "8888", exp: "03/27", icon: "💳", default: false },
      ].map((pm, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${theme.gray100}`, gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: theme.gray100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{pm.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: theme.gray800 }}>{pm.type} ending in {pm.last4}</div>
            <div style={{ fontSize: 12, color: theme.gray400 }}>Expires {pm.exp}</div>
          </div>
          {pm.default && <Badge>Default</Badge>}
          <Btn variant="ghost" small>Remove</Btn>
        </div>
      ))}
      <Btn variant="outline" small style={{ marginTop: 16 }}>+ Add Payment Method</Btn>
    </Card>
  </div>
);

// ADMIN PANEL
const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "📊 Overview" },
    { id: "users", label: "👥 Users" },
    { id: "gigs", label: "📋 Gigs" },
    { id: "transactions", label: "💳 Transactions" },
    { id: "settings", label: "⚙️ Settings" },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <div style={{ width: 44, height: 44, borderRadius: 10, background: "#dc2626", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 20 }}>⚙️</div>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900 }}>Admin Panel</h1>
          <p style={{ color: theme.gray500, fontSize: 14 }}>Full platform control</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 4, background: theme.gray100, padding: 4, borderRadius: theme.radiusSm, marginBottom: 32, width: "fit-content", overflowX: "auto" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: "8px 16px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", background: activeTab === t.id ? theme.white : "transparent", color: activeTab === t.id ? theme.gray800 : theme.gray500, boxShadow: activeTab === t.id ? theme.shadow : "none", transition: "all 0.2s" }}>{t.label}</button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
            <Stat label="Total Users" value="48.2K" sub="+12% this month" color="#6366f1" />
            <Stat label="Active Gigs" value="21.8K" sub="+8% this month" color={theme.green} />
            <Stat label="Monthly Revenue" value="$84K" sub="+23% vs last month" color="#f59e0b" />
            <Stat label="Disputes" value="14" sub="3 pending review" color="#dc2626" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
            <Card style={{ padding: 24 }}>
              <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Recent Activity</h3>
              {[
                { icon: "👤", text: "New seller registered: Alex Kim", time: "5 min ago", color: "#6366f1" },
                { icon: "📋", text: "Gig pending approval: Logo Design Package", time: "12 min ago", color: "#f59e0b" },
                { icon: "⚠️", text: "Dispute raised on order #ORD-2799", time: "1 hour ago", color: "#dc2626" },
                { icon: "💰", text: "Payout processed: $1,240 to Sarah Chen", time: "2 hours ago", color: theme.green },
                { icon: "🔒", text: "Suspicious login blocked: user#4829", time: "3 hours ago", color: "#ef4444" },
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: i < 4 ? `1px solid ${theme.gray100}` : "none" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: a.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{a.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: theme.gray700, fontWeight: 500 }}>{a.text}</div>
                    <div style={{ fontSize: 11, color: theme.gray400 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </Card>
            <Card style={{ padding: 24 }}>
              <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Commission Settings</h3>
              {[
                { label: "Platform Commission", val: "20%" },
                { label: "Buyer Fee", val: "5%" },
                { label: "Min Withdrawal", val: "$50" },
                { label: "Payout Cycle", val: "14 days" },
              ].map(s => (
                <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${theme.gray100}` }}>
                  <span style={{ fontSize: 13, color: theme.gray600 }}>{s.label}</span>
                  <span style={{ fontWeight: 700, color: theme.gray800 }}>{s.val}</span>
                </div>
              ))}
              <Btn variant="outline" small style={{ marginTop: 16, width: "100%", justifyContent: "center" }}>Edit Settings</Btn>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <Card style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <h3 style={{ fontWeight: 700, color: theme.gray800 }}>All Users</h3>
            <div style={{ display: "flex", gap: 10 }}>
              <Input placeholder="Search users..." style={{ width: 200 }} />
              <Btn variant="outline" small>Export</Btn>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ background: theme.gray50 }}>
                  {["User", "Role", "Joined", "Orders", "Earnings", "Status", "Actions"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: theme.gray500, fontWeight: 600, fontSize: 13 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featuredFreelancers.map((f, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${theme.gray100}` }}>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <Avatar initials={f.avatar} color={f.color} size={32} />
                        <div>
                          <div style={{ fontWeight: 600, color: theme.gray800 }}>{f.name}</div>
                          <div style={{ fontSize: 12, color: theme.gray400 }}>user@email.com</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "14px 16px" }}><Badge>Seller</Badge></td>
                    <td style={{ padding: "14px 16px", color: theme.gray500 }}>Jan 2024</td>
                    <td style={{ padding: "14px 16px", color: theme.gray700, fontWeight: 600 }}>{f.reviews}</td>
                    <td style={{ padding: "14px 16px", color: theme.green, fontWeight: 600 }}>${f.price * 8}</td>
                    <td style={{ padding: "14px 16px" }}><StatusBadge status="Completed" /></td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", gap: 6 }}>
                        <Btn variant="ghost" small>View</Btn>
                        <Btn variant="danger" small>Suspend</Btn>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {activeTab === "gigs" && (
        <Card style={{ padding: 24 }}>
          <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Gig Approval Queue</h3>
          {mockGigs.map(g => (
            <div key={g.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid ${theme.gray100}` }}>
              <div style={{ width: 50, height: 50, borderRadius: 10, background: `${g.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{g.image}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: theme.gray800 }}>{g.title}</div>
                <div style={{ fontSize: 12, color: theme.gray400 }}>by {g.seller} · {g.category} · From ${g.price}</div>
              </div>
              <Badge color="#f59e0b" bg="#fef3c7">Pending Review</Badge>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn small>✓ Approve</Btn>
                <Btn variant="danger" small>✗ Reject</Btn>
              </div>
            </div>
          ))}
        </Card>
      )}

      {activeTab === "transactions" && (
        <Card style={{ padding: 24 }}>
          <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>All Transactions</h3>
          {[...mockTransactions, ...mockTransactions].map((tx, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${theme.gray100}`, gap: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: tx.type === "Earning" ? theme.greenLight : "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                {tx.type === "Earning" ? "💰" : "🏦"}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: theme.gray800 }}>{tx.desc}</div>
                <div style={{ fontSize: 11, color: theme.gray400 }}>{tx.id} · {tx.date}</div>
              </div>
              <StatusBadge status={tx.status} />
              <div style={{ fontWeight: 700, color: tx.type === "Earning" ? theme.green : "#dc2626" }}>{tx.amount}</div>
              <Btn variant="ghost" small>Invoice</Btn>
            </div>
          ))}
        </Card>
      )}

      {activeTab === "settings" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {[
            { title: "Commission Settings", fields: [{ label: "Platform Commission (%)", val: "20" }, { label: "Buyer Service Fee (%)", val: "5" }, { label: "Minimum Gig Price ($)", val: "5" }] },
            { title: "Payout Settings", fields: [{ label: "Minimum Withdrawal ($)", val: "50" }, { label: "Payout Cycle (days)", val: "14" }, { label: "Processing Time (days)", val: "3" }] },
          ].map(section => (
            <Card key={section.title} style={{ padding: 24 }}>
              <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>{section.title}</h3>
              {section.fields.map(f => (
                <div key={f.label} style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, display: "block", marginBottom: 6 }}>{f.label}</label>
                  <Input placeholder={f.val} style={{ defaultValue: f.val }} />
                </div>
              ))}
              <Btn style={{ marginTop: 8 }}>Save Changes</Btn>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

// PROFILE PAGE
const ProfilePage = ({ user }) => (
  <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px" }}>
    <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.gray900, marginBottom: 32 }}>My Profile</h1>
    <Card style={{ padding: 32, marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 32, flexWrap: "wrap" }}>
        <div style={{ position: "relative" }}>
          <Avatar initials={user?.initials || "U"} color={theme.green} size={80} />
          <button style={{ position: "absolute", bottom: 0, right: 0, width: 26, height: 26, borderRadius: "50%", background: theme.green, border: "2px solid #fff", cursor: "pointer", color: "#fff", fontSize: 12 }}>✎</button>
        </div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.gray900 }}>{user?.name || "User"}</div>
          <div style={{ color: theme.gray500, fontSize: 14 }}>{user?.email || "user@email.com"}</div>
          <div style={{ marginTop: 8 }}><Badge>{user?.role === "seller" ? "Seller" : user?.role === "admin" ? "Admin" : "Buyer"}</Badge></div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {[
          { label: "Full Name", val: user?.name || "" },
          { label: "Email", val: user?.email || "" },
          { label: "Location", val: "San Francisco, CA" },
          { label: "Member since", val: "January 2024" },
        ].map(f => (
          <div key={f.label}>
            <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, display: "block", marginBottom: 6 }}>{f.label}</label>
            <Input placeholder={f.val || f.label} />
          </div>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray700, display: "block", marginBottom: 6 }}>Bio</label>
        <textarea placeholder="Tell buyers about yourself and your experience..." style={{ width: "100%", padding: 14, borderRadius: theme.radiusSm, border: `1.5px solid ${theme.gray200}`, fontSize: 14, height: 100, boxSizing: "border-box", resize: "vertical" }} />
      </div>
      <Btn style={{ marginTop: 20 }}>Save Changes</Btn>
    </Card>

    <Card style={{ padding: 24 }}>
      <h3 style={{ fontWeight: 700, color: theme.gray800, marginBottom: 20 }}>Security</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Btn variant="outline" style={{ width: "fit-content" }}>Change Password</Btn>
        <Btn variant="outline" style={{ width: "fit-content" }}>Enable Two-Factor Auth</Btn>
      </div>
    </Card>
  </div>
);

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const navigate = (p) => { setPage(p); scrollToTop(); };

  const pageMap = {
    home: <HomePage setPage={navigate} />,
    login: <AuthPage type="login" setUser={setUser} setPage={navigate} />,
    signup: <AuthPage type="signup" setUser={setUser} setPage={navigate} />,
    browse: <BrowsePage setPage={navigate} />,
    gig: <GigPage setPage={navigate} user={user} />,
    "seller-dashboard": <SellerDashboard user={user} setPage={navigate} />,
    "buyer-dashboard": <BuyerDashboard user={user} setPage={navigate} />,
    "create-gig": <CreateGigPage setPage={navigate} />,
    messages: <MessagesPage />,
    checkout: <CheckoutPage setPage={navigate} />,
    orders: <OrdersPage setPage={navigate} />,
    payments: <PaymentsPage user={user} />,
    admin: <AdminPanel />,
    profile: <ProfilePage user={user} />,
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", color: theme.gray800, minHeight: "100vh", background: theme.gray50 }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', 'Segoe UI', system-ui, sans-serif; }
        button { font-family: inherit; }
        input, textarea, select { font-family: inherit; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 999px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .page-enter { animation: fadeIn 0.3s ease; }
        button:hover { opacity: 0.92; }
      `}</style>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

      <Nav page={page} setPage={navigate} user={user} setUser={setUser} />

      <main className="page-enter" key={page}>
        {pageMap[page] || <HomePage setPage={navigate} />}
      </main>
    </div>
  );
}
