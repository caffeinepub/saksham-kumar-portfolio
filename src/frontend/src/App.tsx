import { Badge } from "@/components/ui/badge";
import {
  Award,
  Briefcase,
  ChevronRight,
  Download,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Star,
  User,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "competencies", label: "Key Competencies", icon: Star },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Zap },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "contact", label: "Contact", icon: Mail },
];

const EDUCATION = [
  {
    degree: "PGDM (Finance)",
    institution: "ISBR Business School",
    location: "Bangalore",
    period: "2025 – 2027",
    result: "ONGOING",
  },
  {
    degree: "Bachelor of Commerce (Honours)",
    institution: "Jain University",
    location: "Bangalore",
    period: "2019 – 2022",
    result: "CGPA 7.317",
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "Sheyn International School",
    location: "Jamshedpur",
    period: "2017 – 2019",
    board: "CBSE Board",
    stream: "Commerce Stream",
    subjects: "Accountancy, Business Studies, Economics, English, Mathematics",
    result: "79%",
  },
  {
    degree: "Secondary (Class X)",
    institution: "Ethnic Academy",
    location: "Jamshedpur",
    period: "2016 – 2017",
    board: "CBSE Board",
    subjects: "English, Mathematics, Science, Social Science, Hindi",
    result: "69%",
  },
];

const KEY_COMPETENCIES = [
  {
    title: "Financial Analysis",
    description:
      "Proficient in reading and interpreting financial statements, ratio analysis, and deriving actionable insights from financial data.",
  },
  {
    title: "Equity Research",
    description:
      "Skilled in evaluating equity instruments, analyzing company fundamentals, and assessing investment potential.",
  },
  {
    title: "Corporate Finance",
    description:
      "Solid understanding of capital structure, valuation methods, and corporate financial decision-making.",
  },
  {
    title: "Data Interpretation",
    description:
      "Experienced in structuring and analyzing data using Microsoft Excel to support financial decisions.",
  },
  {
    title: "Business Analysis",
    description:
      "Ability to assess business models, market dynamics, and operational challenges with structured thinking.",
  },
  {
    title: "Entrepreneurial Mindset",
    description:
      "Demonstrated ability to conceptualize, launch, and manage a business venture from ideation to execution.",
  },
];

const EXPERIENCE = [
  {
    role: "Co-Founder, Beverage Startup",
    company: "Buzz Bean Beverages",
    period: "Oct 2022 – Aug 2024",
    points: [
      "Conceptualized and developed a ₹60 priced ready-to-drink cold coffee brand, collaborating with food consultants for product formulation and quality.",
      "Executed pilot launch by distributing 1000 units across local retail stores and managing vendor coordination.",
      "Conducted market validation, analyzed customer demand, and evaluated product-market fit before strategically discontinuing the venture.",
    ],
  },
  {
    role: "Associate Trainee Intern",
    company: "Tata Steel",
    period: "Jul 2022 – Sep 2022",
    points: [
      "Supported Corporate Social Responsibility (CSR) initiatives by assisting in project coordination and documentation.",
      "Prepared presentations and reports to track program impact and communicate insights to stakeholders.",
    ],
  },
];

const SKILLS = [
  {
    category: "Finance & Analysis",
    items: [
      "Financial Statement Analysis",
      "Ratio Analysis",
      "Equity Research",
      "Financial Reporting",
      "Investment Analysis",
    ],
  },
  {
    category: "Data & Tools",
    items: ["Microsoft Excel", "Data Analysis", "Data Interpretation"],
  },
  {
    category: "Corporate Finance & Markets",
    items: ["Corporate Finance", "Financial Markets", "Business Analysis"],
  },
  {
    category: "Business & Management",
    items: [
      "Analytical Thinking",
      "Problem Solving",
      "Decision Making",
      "Business Research",
    ],
  },
];

const CERTIFICATIONS = [
  "Financial Education and Financial Markets (FE-FM) – Stockathon Academy",
  "Bloomberg Market Concepts",
  "Tally ERP 9 Certification",
  "Understanding Financial Statements – Coursera",
];

const PROJECTS = [
  {
    title: "PCL Research Project – Cryptocurrency in India",
    description:
      "Analyzed market growth, regulatory challenges, and potential legislative impact on the Indian cryptocurrency ecosystem. Examined adoption trends, risk factors, and policy recommendations.",
    tags: ["Research", "Cryptocurrency", "Regulation", "Finance"],
  },
  {
    title: "Research on SIP Investment Analysis",
    description:
      "Analyzed returns and risk profiles across diverse mutual fund SIP investments. Evaluated performance metrics, volatility patterns, and investor suitability for different fund categories.",
    tags: ["SIP", "Mutual Funds", "Investment", "Risk Analysis"],
  },
];

type EduEntry = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  result: string;
  board?: string;
  stream?: string;
  subjects?: string;
};

function GoldDivider() {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div
        className="h-px flex-1"
        style={{ background: "oklch(0.25 0.04 235)" }}
      />
      <div
        className="w-2 h-2 rotate-45"
        style={{ background: "oklch(0.73 0.12 75)" }}
      />
      <div
        className="h-px flex-1"
        style={{ background: "oklch(0.25 0.04 235)" }}
      />
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2
        className="text-xs font-bold tracking-[0.25em] uppercase mb-3"
        style={{ color: "oklch(0.73 0.12 75)" }}
      >
        {children}
      </h2>
      <div
        className="w-12 h-0.5"
        style={{ background: "oklch(0.73 0.12 75)" }}
      />
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    const sectionIds = [...NAV_ITEMS.map((n) => n.id), "competencies"];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        sectionRefs.current[id] = el;
      }
    }

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setSidebarOpen(false);
  };

  const closeOverlay = () => setSidebarOpen(false);

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "oklch(0.13 0.025 240)" }}
    >
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={closeOverlay}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") closeOverlay();
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-60 z-30 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{
          background: "oklch(0.11 0.028 242)",
          borderRight: "1px solid oklch(0.25 0.04 235)",
        }}
        data-ocid="sidebar.panel"
      >
        {/* Monogram */}
        <div
          className="flex flex-col items-center py-8 px-6"
          style={{ borderBottom: "1px solid oklch(0.25 0.04 235)" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mb-3"
            style={{
              background: "oklch(0.73 0.12 75)",
              color: "oklch(0.11 0.028 242)",
            }}
          >
            SK
          </div>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "oklch(0.60 0.02 225)" }}
          >
            Portfolio
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              data-ocid={`nav.${id}.link`}
              onClick={() => scrollTo(id)}
              className="w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all duration-200"
              style={{
                color:
                  activeSection === id
                    ? "oklch(0.73 0.12 75)"
                    : "oklch(0.60 0.02 225)",
                background:
                  activeSection === id ? "oklch(0.17 0.03 235)" : "transparent",
                borderRight:
                  activeSection === id
                    ? "2px solid oklch(0.73 0.12 75)"
                    : "2px solid transparent",
              }}
            >
              <Icon size={16} />
              {label}
              {activeSection === id && (
                <ChevronRight size={12} className="ml-auto" />
              )}
            </button>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div
          className="px-6 py-4"
          style={{ borderTop: "1px solid oklch(0.25 0.04 235)" }}
        >
          <p className="text-xs" style={{ color: "oklch(0.45 0.02 225)" }}>
            Saksham Kumar © {new Date().getFullYear()}
          </p>
        </div>
      </aside>

      {/* Mobile hamburger */}
      <button
        type="button"
        className="fixed top-4 left-4 z-40 lg:hidden p-2 rounded-md"
        style={{
          background: "oklch(0.17 0.03 235)",
          color: "oklch(0.73 0.12 75)",
        }}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        data-ocid="sidebar.toggle"
        aria-label="Toggle navigation"
      >
        <div
          className="w-5 h-0.5 mb-1"
          style={{ background: "oklch(0.73 0.12 75)" }}
        />
        <div
          className="w-5 h-0.5 mb-1"
          style={{ background: "oklch(0.73 0.12 75)" }}
        />
        <div
          className="w-5 h-0.5"
          style={{ background: "oklch(0.73 0.12 75)" }}
        />
      </button>

      {/* Main content */}
      <main className="flex-1 lg:ml-60 overflow-y-auto">
        {/* HERO */}
        <section
          id="home"
          className="min-h-screen flex items-center px-8 lg:px-16 py-20"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.11 0.028 242) 0%, oklch(0.15 0.03 235) 100%)",
          }}
        >
          <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-shrink-0">
              <div
                className="w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden"
                style={{
                  border: "3px solid oklch(0.73 0.12 75)",
                  boxShadow: "0 0 32px oklch(0.73 0.12 75 / 0.25)",
                }}
              >
                <img
                  src="/assets/uploads/whatsapp_image_2026-03-26_at_4.19.50_pm-019d29c9-cbf3-7769-8b53-d8f9d0e2682c-2.jpeg"
                  alt="Saksham Kumar"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div>
              <p
                className="text-xs tracking-[0.3em] uppercase mb-3"
                style={{ color: "oklch(0.73 0.12 75)" }}
              >
                Welcome to my portfolio
              </p>
              <h1
                className="text-4xl lg:text-6xl font-bold uppercase tracking-wide mb-3"
                style={{
                  color: "oklch(0.92 0.01 220)",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Saksham
                <br />
                <span style={{ color: "oklch(0.73 0.12 75)" }}>Kumar</span>
              </h1>
              <p
                className="text-base mb-5"
                style={{ color: "oklch(0.65 0.02 225)" }}
              >
                Aspiring Finance Professional | PGDM (Finance)
              </p>
              <p
                className="text-sm leading-relaxed mb-8 max-w-lg"
                style={{ color: "oklch(0.60 0.02 225)" }}
              >
                Blend of analytical expertise and entrepreneurial execution.
                Strong capabilities in financial analysis, equity research, and
                corporate finance.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/assets/uploads/whatsapp_image_2026-03-26_at_4.19.49_pm-019d29c9-c984-76fa-a785-a5b3f9eb9d77-1.jpeg"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.primary_button"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md transition-all duration-200 hover:scale-105"
                  style={{
                    background: "oklch(0.73 0.12 75)",
                    color: "oklch(0.11 0.028 242)",
                  }}
                >
                  <ExternalLink size={15} /> View Resume
                </a>
                <a
                  href="/assets/uploads/whatsapp_image_2026-03-26_at_4.19.49_pm-019d29c9-c984-76fa-a785-a5b3f9eb9d77-1.jpeg"
                  download="Saksham_Kumar_Resume"
                  data-ocid="hero.secondary_button"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md border transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: "oklch(0.73 0.12 75)",
                    color: "oklch(0.73 0.12 75)",
                    background: "transparent",
                  }}
                >
                  <Download size={15} /> Download Resume
                </a>
                <a
                  href="https://www.linkedin.com/in/saksham-kumar-0435a3201?trk=contact-info"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.linkedin_button"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md border transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: "oklch(0.73 0.12 75)",
                    color: "oklch(0.73 0.12 75)",
                    background: "transparent",
                  }}
                >
                  <Linkedin size={15} /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.13 0.025 240)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>About Me</SectionHeading>
            <GoldDivider />
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3
                  className="text-xl font-semibold mb-4"
                  style={{ color: "oklch(0.88 0.01 220)" }}
                >
                  Aspiring Finance Professional
                </h3>
                <p
                  className="text-sm leading-7"
                  style={{ color: "oklch(0.60 0.02 225)" }}
                >
                  Pursuing PGDM (Finance) with a blend of analytical expertise
                  and entrepreneurial execution. Led a startup initiative in the
                  FMCG space, working closely with consultants and agencies on
                  product development. Strong capabilities in financial
                  analysis, data interpretation, and structured problem-solving.
                  Skilled in MS Excel and financial modeling fundamentals.
                  Actively seeking opportunities in Financial Analysis, Equity
                  Research, and Corporate Finance.
                </p>
                <div className="mt-6 flex gap-3">
                  {["English", "Hindi"].map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: "oklch(0.17 0.03 235)",
                        color: "oklch(0.73 0.12 75)",
                        border: "1px solid oklch(0.73 0.12 75 / 0.4)",
                      }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-5">
                <h3
                  className="text-xs font-bold tracking-widest uppercase mb-5"
                  style={{ color: "oklch(0.73 0.12 75)" }}
                >
                  Contact Details
                </h3>
                {[
                  { icon: MapPin, label: "Location", value: "Bangalore" },
                  { icon: Phone, label: "Phone", value: "8210425600" },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "sakshamkr23@gmail.com",
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0"
                      style={{ background: "oklch(0.17 0.03 235)" }}
                    >
                      <Icon
                        size={15}
                        style={{ color: "oklch(0.73 0.12 75)" }}
                      />
                    </div>
                    <div>
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.50 0.02 225)" }}
                      >
                        {label}
                      </p>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "oklch(0.85 0.015 220)" }}
                      >
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.17 0.03 235)" }}
                  >
                    <Linkedin
                      size={15}
                      style={{ color: "oklch(0.73 0.12 75)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.50 0.02 225)" }}
                    >
                      LinkedIn
                    </p>
                    <a
                      href="https://www.linkedin.com/in/saksham-kumar-0435a3201?trk=contact-info"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium hover:underline"
                      style={{ color: "oklch(0.73 0.12 75)" }}
                      data-ocid="about.linkedin.link"
                    >
                      saksham-kumar-0435a3201
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KEY COMPETENCIES */}
        <section
          id="competencies"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.13 0.025 240)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>Key Competencies</SectionHeading>
            <GoldDivider />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {KEY_COMPETENCIES.map((comp, idx) => (
                <div
                  key={comp.title}
                  className="p-5 rounded-lg"
                  style={{
                    background: "oklch(0.17 0.03 235)",
                    border: "1px solid oklch(0.25 0.04 235)",
                  }}
                  data-ocid={`competencies.item.${idx + 1}`}
                >
                  <div
                    className="w-6 h-0.5 mb-3"
                    style={{ background: "oklch(0.73 0.12 75)" }}
                  />
                  <h3
                    className="text-sm font-semibold mb-2"
                    style={{ color: "oklch(0.88 0.01 220)" }}
                  >
                    {comp.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "oklch(0.60 0.02 225)" }}
                  >
                    {comp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section
          id="education"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.15 0.028 238)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>Education</SectionHeading>
            <GoldDivider />
            <div className="relative">
              <div
                className="absolute left-4 top-0 bottom-0 w-px"
                style={{
                  background:
                    "linear-gradient(to bottom, oklch(0.73 0.12 75), oklch(0.73 0.12 75 / 0.1))",
                }}
              />
              <div className="space-y-8 pl-12">
                {(EDUCATION as EduEntry[]).map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className="relative"
                    data-ocid={`education.item.${idx + 1}`}
                  >
                    <div
                      className="absolute -left-12 top-1.5 w-4 h-4 rounded-full border-2"
                      style={{
                        background: "oklch(0.13 0.025 240)",
                        borderColor: "oklch(0.73 0.12 75)",
                      }}
                    />
                    <div
                      className="p-5 rounded-lg"
                      style={{
                        background: "oklch(0.17 0.03 235)",
                        border: "1px solid oklch(0.25 0.04 235)",
                      }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h3
                          className="text-base font-semibold"
                          style={{ color: "oklch(0.88 0.01 220)" }}
                        >
                          {edu.degree}
                        </h3>
                        <span
                          className="text-xs px-2 py-0.5 rounded font-medium"
                          style={{
                            background: "oklch(0.73 0.12 75 / 0.15)",
                            color: "oklch(0.73 0.12 75)",
                          }}
                        >
                          {edu.result}
                        </span>
                      </div>
                      <p
                        className="text-sm font-medium mb-1"
                        style={{ color: "oklch(0.73 0.12 75)" }}
                      >
                        {edu.institution}
                      </p>
                      {edu.board && (
                        <p
                          className="text-xs mb-0.5"
                          style={{ color: "oklch(0.55 0.02 225)" }}
                        >
                          {edu.board}
                        </p>
                      )}
                      {edu.stream && (
                        <p
                          className="text-xs mb-0.5"
                          style={{ color: "oklch(0.55 0.02 225)" }}
                        >
                          {edu.stream}
                        </p>
                      )}
                      {edu.subjects && (
                        <p
                          className="text-xs mb-1"
                          style={{ color: "oklch(0.55 0.02 225)" }}
                        >
                          <span className="font-medium">Subjects:</span>{" "}
                          {edu.subjects}
                        </p>
                      )}
                      <p
                        className="text-xs"
                        style={{ color: "oklch(0.55 0.02 225)" }}
                      >
                        {edu.location} · {edu.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.13 0.025 240)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>Work Experience</SectionHeading>
            <GoldDivider />
            <div className="relative">
              <div
                className="absolute left-4 top-0 bottom-0 w-px"
                style={{
                  background:
                    "linear-gradient(to bottom, oklch(0.73 0.12 75), oklch(0.73 0.12 75 / 0.1))",
                }}
              />
              <div className="space-y-8 pl-12">
                {EXPERIENCE.map((exp, idx) => (
                  <div
                    key={exp.company}
                    className="relative"
                    data-ocid={`experience.item.${idx + 1}`}
                  >
                    <div
                      className="absolute -left-12 top-1.5 w-4 h-4 rounded-full border-2"
                      style={{
                        background: "oklch(0.13 0.025 240)",
                        borderColor: "oklch(0.73 0.12 75)",
                      }}
                    />
                    <div
                      className="p-5 rounded-lg"
                      style={{
                        background: "oklch(0.17 0.03 235)",
                        border: "1px solid oklch(0.25 0.04 235)",
                      }}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h3
                          className="text-base font-semibold"
                          style={{ color: "oklch(0.88 0.01 220)" }}
                        >
                          {exp.role}
                        </h3>
                        <span
                          className="text-xs"
                          style={{ color: "oklch(0.55 0.02 225)" }}
                        >
                          {exp.period}
                        </span>
                      </div>
                      <p
                        className="text-sm font-semibold mb-3"
                        style={{ color: "oklch(0.73 0.12 75)" }}
                      >
                        {exp.company}
                      </p>
                      <ul className="space-y-2">
                        {exp.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-sm"
                            style={{ color: "oklch(0.60 0.02 225)" }}
                          >
                            <span
                              className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ background: "oklch(0.73 0.12 75)" }}
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.15 0.028 238)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>Skills</SectionHeading>
            <GoldDivider />
            <div className="grid sm:grid-cols-2 gap-6">
              {SKILLS.map((group, idx) => (
                <div
                  key={group.category}
                  className="p-5 rounded-lg"
                  style={{
                    background: "oklch(0.17 0.03 235)",
                    border: "1px solid oklch(0.25 0.04 235)",
                  }}
                  data-ocid={`skills.item.${idx + 1}`}
                >
                  <h3
                    className="text-xs font-bold tracking-widest uppercase mb-4"
                    style={{
                      color: "oklch(0.73 0.12 75)",
                      borderBottom: "2px solid oklch(0.73 0.12 75 / 0.4)",
                      paddingBottom: "8px",
                    }}
                  >
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-3 py-1.5 rounded-md font-medium"
                        style={{
                          background: "oklch(0.13 0.025 240)",
                          color: "oklch(0.75 0.02 225)",
                          border: "1px solid oklch(0.25 0.04 235)",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section
          id="certifications"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.13 0.025 240)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>Certifications</SectionHeading>
            <GoldDivider />
            <div className="flex flex-wrap gap-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={cert}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm"
                  style={{
                    background: "oklch(0.17 0.03 235)",
                    border: "1px solid oklch(0.73 0.12 75 / 0.5)",
                    color: "oklch(0.82 0.015 220)",
                  }}
                  data-ocid={`certifications.item.${idx + 1}`}
                >
                  <Award size={14} style={{ color: "oklch(0.73 0.12 75)" }} />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.15 0.028 238)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>Projects</SectionHeading>
            <GoldDivider />
            <div className="grid md:grid-cols-2 gap-6">
              {PROJECTS.map((project, idx) => (
                <div
                  key={project.title}
                  className="p-6 rounded-lg flex flex-col gap-4"
                  style={{
                    background: "oklch(0.17 0.03 235)",
                    border: "1px solid oklch(0.25 0.04 235)",
                  }}
                  data-ocid={`projects.item.${idx + 1}`}
                >
                  <div>
                    <div
                      className="w-8 h-0.5 mb-3"
                      style={{ background: "oklch(0.73 0.12 75)" }}
                    />
                    <h3
                      className="text-base font-semibold leading-snug"
                      style={{ color: "oklch(0.88 0.01 220)" }}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <p
                    className="text-sm leading-relaxed flex-1"
                    style={{ color: "oklch(0.60 0.02 225)" }}
                  >
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="text-xs"
                        style={{
                          background: "oklch(0.73 0.12 75 / 0.15)",
                          color: "oklch(0.73 0.12 75)",
                          border: "1px solid oklch(0.73 0.12 75 / 0.3)",
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="px-8 lg:px-16 py-20"
          style={{ background: "oklch(0.13 0.025 240)" }}
        >
          <div className="max-w-5xl mx-auto">
            <SectionHeading>Get In Touch</SectionHeading>
            <GoldDivider />
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <p
                  className="text-sm leading-7 mb-8"
                  style={{ color: "oklch(0.60 0.02 225)" }}
                >
                  I&apos;m actively seeking opportunities in Financial Analysis,
                  Equity Research, and Corporate Finance. Feel free to reach out
                  — I&apos;d love to connect and discuss potential
                  collaborations.
                </p>
                <div className="space-y-5">
                  {[
                    {
                      icon: MapPin,
                      label: "Location",
                      value: "Bangalore, India",
                    },
                    { icon: Phone, label: "Phone", value: "8210425600" },
                    {
                      icon: Mail,
                      label: "Email",
                      value: "sakshamkr23@gmail.com",
                    },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-4">
                      <div
                        className="w-9 h-9 rounded-md flex items-center justify-center"
                        style={{
                          background: "oklch(0.17 0.03 235)",
                          border: "1px solid oklch(0.73 0.12 75 / 0.3)",
                        }}
                      >
                        <Icon
                          size={15}
                          style={{ color: "oklch(0.73 0.12 75)" }}
                        />
                      </div>
                      <div>
                        <p
                          className="text-xs"
                          style={{ color: "oklch(0.50 0.02 225)" }}
                        >
                          {label}
                        </p>
                        <p
                          className="text-sm"
                          style={{ color: "oklch(0.85 0.015 220)" }}
                        >
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-start justify-center gap-5">
                <h3
                  className="text-lg font-semibold"
                  style={{ color: "oklch(0.88 0.01 220)" }}
                >
                  Connect with me
                </h3>
                <a
                  href="https://www.linkedin.com/in/saksham-kumar-0435a3201?trk=contact-info"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.linkedin_button"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
                  style={{
                    background: "oklch(0.73 0.12 75)",
                    color: "oklch(0.11 0.028 242)",
                  }}
                >
                  <Linkedin size={18} /> Connect on LinkedIn
                </a>
                <a
                  href="mailto:sakshamkr23@gmail.com"
                  data-ocid="contact.email.button"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-lg font-semibold text-sm border transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: "oklch(0.73 0.12 75)",
                    color: "oklch(0.73 0.12 75)",
                    background: "transparent",
                  }}
                >
                  <Mail size={18} /> Send an Email
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          className="px-8 lg:px-16 py-8"
          style={{
            background: "oklch(0.11 0.028 242)",
            borderTop: "1px solid oklch(0.25 0.04 235)",
          }}
        >
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm" style={{ color: "oklch(0.50 0.02 225)" }}>
              <span style={{ color: "oklch(0.73 0.12 75)" }}>
                Saksham Kumar
              </span>{" "}
              · Aspiring Finance Professional
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/saksham-kumar-0435a3201?trk=contact-info"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.linkedin.link"
                className="hover:scale-110 transition-transform"
                style={{ color: "oklch(0.55 0.02 225)" }}
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:sakshamkr23@gmail.com"
                data-ocid="footer.email.link"
                className="hover:scale-110 transition-transform"
                style={{ color: "oklch(0.55 0.02 225)" }}
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
          <div
            className="max-w-5xl mx-auto mt-4 pt-4"
            style={{ borderTop: "1px solid oklch(0.20 0.03 235)" }}
          >
            <p
              className="text-xs text-center"
              style={{ color: "oklch(0.40 0.02 225)" }}
            >
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "oklch(0.73 0.12 75)" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
