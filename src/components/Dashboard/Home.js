import React, { useState, useCallback, useEffect } from "react";
import {
  User,
  LogIn,
  Menu,
  X,
  UserCog,
  Stethoscope,
  Pill,
  HeartPulse,
  Users,
  Microscope,
  MoreHorizontal,
  ClipboardList,
  BedDouble,
  Scissors,
  Bed,
  FileText,
  FlaskConical,
  ShieldCheck,
  Receipt,
  BarChart3,
  CalendarCheck,
  Settings,
  TrendingUp,
  Gauge,
  Coins,
  Cloud,
  Headset,
  Mail,
  Phone,
  Globe,
} from "lucide-react";
import "./Home.css";
import heroImage from "../../assets/heroImage.png";
import logoIcon from "../../assets/logo-icon (1).png";
import LoginModal from "./LoginModal";

/* Nav links scroll to a section id (null = top of page) */
const navLinks = [
  { label: "Home", target: null },
  { label: "Roles", target: "hm-roles" },
  { label: "Departments", target: "hm-modules" },
  { label: "About", target: "hm-benefits" },
  { label: "Contact", target: "hm-contact" },
];

const roles = [
  { label: "Admin", icon: UserCog },
  { label: "Doctor", icon: Stethoscope },
  { label: "Pharmacist", icon: Pill },
  { label: "Nurse", icon: HeartPulse },
  { label: "Staff", icon: Users },
  { label: "Pathologist", icon: Microscope },
  { label: "& More", icon: MoreHorizontal },
];

const modules = [
  { label: "OPD Management", icon: ClipboardList },
  { label: "IPD Management", icon: BedDouble },
  { label: "OT Management", icon: Scissors },
  { label: "Bed Management", icon: Bed },
  { label: "Electronic Medical Records", tag: "(EMR)", icon: FileText },
  { label: "Pharmacy & Inventory Management", icon: Pill },
  { label: "Laboratory / Pathology", tag: "(LIS)", icon: FlaskConical },
  { label: "Insurance Management", icon: ShieldCheck },
  { label: "Billing & Finance", icon: Receipt },
  { label: "Reporting & Analysis", icon: BarChart3 },
  { label: "Appointments & Scheduling", icon: CalendarCheck },
  { label: "System & User Management", icon: Settings },
];

const benefits = [
  {
    icon: Settings,
    before: "End-to-end ",
    strong: "Hospital Operations",
    after: " on a Unified Platform",
  },
  {
    icon: TrendingUp,
    before: "Improves ",
    strong: "Operational Efficiency &",
    after: " Patient Care",
  },
  {
    icon: ShieldCheck,
    before: "Accurate, ",
    strong: "Secure & Role-based Access",
    after: "",
  },
  {
    icon: Gauge,
    before: "",
    strong: "Real-time Information",
    after: " & Better Utilisation of Resources (Beds, OT, IPD, OPD)",
  },
  {
    icon: Coins,
    before: "Greater ",
    strong: "Financial Control & Cost Optimisation",
    after: "",
  },
  {
    icon: Cloud,
    before: "",
    strong: "Scalable, Customisable",
    after: " & Future-ready (Cloud & On-premise)",
  },
];

const contacts = [
  {
    name: "Mr. Sautik",
    email: "Sautik@kloudinnovisionz.com",
    phone: "+91 70458 06834",
  },
  {
    name: "Mr. Fayez Shaikh",
    email: "Fayez@kloudinnovisionz.com",
    phone: "+91 91372 83155",
  },
];

const Brand = ({ large = false }) => (
  <div className={`hm-brand ${large ? "hm-brand-lg" : ""}`}>
    <img src={logoIcon} alt="Kloud InnovisionZ logo" className="hm-brand-logo" />
    <div className="hm-brand-text">
      <span className="hm-brand-name">Kloud InnovisionZ</span>
      <span className="hm-brand-tag">Transforming Client's Vision</span>
    </div>
  </div>
);

const Home = () => {
  const [active, setActive] = useState("Home");
  const [showLogin, setShowLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeLogin = useCallback(() => setShowLogin(false), []);

  const goTo = (link) => {
    setActive(link.label);
    setMenuOpen(false);
    if (!link.target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document
      .getElementById(link.target)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* Highlight the nav link of the section currently in view */
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const byId = {};
    navLinks.forEach((l) => {
      if (l.target) byId[l.target] = l.label;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(byId[entry.target.id]);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    Object.keys(byId).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      if (window.scrollY < 120) setActive("Home");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Close the mobile menu with Escape */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="hm-page">
      {/* ---------- 1. NAVBAR (sticky, above the hero) ---------- */}
      <div className="hm-nav-wrap">
        <header className="hm-nav">
          <Brand />

          <nav
            id="hm-menu"
            className={`hm-nav-links ${menuOpen ? "is-open" : ""}`}
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                className="hm-nav-link"
                aria-current={active === link.label ? "page" : undefined}
                onClick={() => goTo(link)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hm-nav-actions">
            <button
              type="button"
              className="hm-login-btn"
              aria-haspopup="dialog"
              onClick={() => setShowLogin(true)}
            >
              <LogIn size={20} />
              <span>Login</span>
            </button>

            <button
              type="button"
              className="hm-burger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="hm-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </header>
      </div>

      {/* ---------- 2. HERO (two columns: text | image) ---------- */}
      <section className="hm-hero">
        <div className="hm-hero-grid">
          <div className="hm-hero-content">
            <Brand large />
            <h1 className="hm-hero-title">
              Hospital
              <br />
              Management
              <br />
              System <span className="hm-hms">(HMS)</span>
            </h1>
            <p className="hm-hero-sub">
              A Comprehensive, Role-based Hospital ERP for Modern Healthcare
            </p>
          </div>

          <div className="hm-hero-visual">
            <img
              src={heroImage}
              alt="Hospital building with HMS dashboard on laptop and tablet"
              className="hm-hero-img"
            />
          </div>
        </div>
      </section>

      <main className="hm-main">
        {/* ---------- 3. ROLE STRIP ---------- */}
        <section className="hm-roles" id="hm-roles">
          <div className="hm-roles-title">
            <strong>Role-based Access</strong> for Seamless Operations
          </div>
          <ul className="hm-roles-list">
            {roles.map(({ label, icon: Icon }) => (
              <li key={label} className="hm-role">
                <Icon size={34} strokeWidth={1.6} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- 4. FEATURES + BENEFITS ---------- */}
        <section className="hm-columns">
          <div className="hm-features" id="hm-modules">
            <h2 className="hm-pill-heading">Key Features &amp; Modules</h2>
            <div className="hm-module-grid">
              {modules.map(({ label, tag, icon: Icon }) => (
                <div key={label} className="hm-module">
                  <Icon size={36} strokeWidth={1.6} />
                  <span className="hm-module-label">
                    {label}
                    {tag && <em className="hm-module-tag">{tag}</em>}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="hm-benefits" id="hm-benefits">
            <h2 className="hm-pill-heading">Business Benefits</h2>
            <ul className="hm-benefit-list">
              {benefits.map(({ icon: Icon, before, strong, after }) => (
                <li key={strong} className="hm-benefit">
                  <span className="hm-benefit-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <p>
                    {before}
                    <strong>{strong}</strong>
                    {after}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* ---------- 5. FOOTER ---------- */}
      <footer className="hm-footer" id="hm-contact">
        <svg
          className="hm-wave"
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hmWaveBlue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0b4a96" />
              <stop offset="55%" stopColor="#1b8bd0" />
              <stop offset="100%" stopColor="#1565c0" />
            </linearGradient>
            <linearGradient id="hmWaveGreen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1f8f2e" />
              <stop offset="100%" stopColor="#8bd23c" />
            </linearGradient>
          </defs>
          <path
            d="M0 140 L0 120 C400 130 800 100 1100 60 C1250 40 1360 10 1440 0 L1440 140 Z"
            fill="url(#hmWaveGreen)"
          />
          <path
            d="M0 140 L0 70 C260 20 560 20 860 70 C1120 112 1300 100 1440 70 L1440 140 Z"
            fill="url(#hmWaveBlue)"
          />
          <path
            d="M0 140 L0 105 C300 70 600 80 900 112 C1120 134 1300 128 1440 108 L1440 140 Z"
            fill="#0a3f86"
          />
        </svg>

        <div className="hm-footer-inner">
          <div className="hm-sales">
            <Headset size={54} strokeWidth={1.4} />
            <div>
              <h3>Sales Team</h3>
              <p>Get in touch for a demo or proposal.</p>
            </div>
          </div>

          {contacts.map((c) => (
            <div key={c.email} className="hm-contact">
              <div className="hm-contact-row hm-contact-name">
                <User size={22} />
                <span>{c.name}</span>
              </div>
              <div className="hm-contact-row">
                <Mail size={20} />
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </div>
              <div className="hm-contact-row hm-contact-phone">
                <Phone size={20} />
                <a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>
              </div>
            </div>
          ))}
        </div>

        <div className="hm-website-row">
          <a
            className="hm-website"
            href="https://www.kloudinnovisionz.com"
            target="_blank"
            rel="noreferrer"
          >
            <Globe size={26} />
            <span>www.kloudinnovisionz.com</span>
          </a>
        </div>
      </footer>

      {/* ---------- 6. LOGIN POPUP ---------- */}
      <LoginModal isOpen={showLogin} onClose={closeLogin} />
    </div>
  );
};

export default Home;