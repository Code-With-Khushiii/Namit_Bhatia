import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Menu, Linkedin, Lightbulb, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Financial Operations Analyst with experience in financial reporting, ERP transaction analysis, accounting and tax research, Excel dashboards, and data reconciliation. Analyzed and validated 500+ ERP transactions, reduced reporting cycle time by 40%, and identified $18K+ in annual cost-saving opportunities through financial and operational analysis. Expertise spans Excel, SAP ERP, variance analysis, management reporting, pricing analysis, process improvement, and operational decision support.";

  const experience = [
    {
      company: "GolfNorth Properties",
      role: "Accounts Payable Analyst",
      location: "Ontario, Canada",
      dates: "Aug. 2026 - Present",
      highlights: [
        "Process and verify invoices across multiple entities using NetSuite, ensuring accurate accounts payable records and compliance with payment terms and due dates.",
        "Manage accounts payable transactions, process vendor payments, and maintain timely payment schedules to support efficient financial operations.",
        "Reconcile vendor statements, investigate payment discrepancies, and resolve invoice-related issues through effective communication with vendors and internal stakeholders.",
        "Support month-end and year-end close activities by validating payment documentation, maintaining financial records, and ensuring AP transaction accuracy.",
        "Maintain organized accounts payable documentation and monitor invoice workflows to improve record accuracy, audit readiness, and reporting reliability.",
        "Utilize NetSuite, Microsoft Excel, and Microsoft Office to streamline invoice processing, vendor account management, and accounts payable reporting while supporting continuous process improvements."
      ]
    },
    {
      company: "Reliasat",
      role: "Data Analytics",
      location: "Montreal, QC",
      dates: "May 2025 - Aug. 2025",
      highlights: [
        "Analyzed and validated 500+ ERP transactions to strengthen reconciliation accuracy, record integrity, and management reporting reliability across 4+ operational data categories.",
        "Maintained structured datasets, investigated transaction inconsistencies, and contributed to weekly planning, resource allocation, and business performance reporting.",
        "Automated Excel-based reconciliation workflows using advanced formulas and reporting tools, reducing manual review effort by 25% and improving recurring validation efficiency.",
        "Prepared 10+ cross-functional reports summarizing transaction trends, quality gaps, and business insights for finance, operations, and stakeholder teams.",
        "Supported inventory, procurement, and month-end reporting by maintaining ERP records, monitoring operational data quality, and improving visibility into recurring workflow bottlenecks across cross-functional teams."
      ]
    },
    {
      company: "Wilfrid Laurier University",
      role: "Research Assistant - Accounting",
      location: "Waterloo, ON | Remote",
      dates: "May 2024 - Aug. 2024",
      highlights: [
        "Researched stock market reactions across 3 key taxation themes — tax policy changes, corporate tax avoidance, and tax aggressiveness — by collecting, organizing, and analyzing financial, accounting, and market data.",
        "Analyzed research findings across 4 areas: corporate taxation, business ownership structures, managerial decision-making, and firm responses to tax policy changes, identifying trends and supporting research conclusions.",
        "Prepared structured research summaries and practical guidelines covering 4 key areas — corporate taxation, tax planning, ownership structures, and tax avoidance strategies — for CPA professionals and accounting students.",
        "Synthesized financial, taxation, and market research into actionable insights and practitioner-focused recommendations, strengthening the quality, clarity, and practical application of research outcomes."
      ]
    },
    {
      company: "Wilf's Restaurant & Bar",
      role: "Operations Coordinator",
      location: "Waterloo, ON",
      dates: "Sep. 2022 - Apr. 2026",
      highlights: [
        "Coordinated daily transaction tracking, order workflows, and cash-flow processes across 100+ customer transactions, maintaining accurate records and supporting efficient business operations.",
        "Built Excel-based tracking tools and dashboards to monitor operating metrics, transaction trends, and performance indicators, improving management visibility into daily performance.",
        "Reconciled transaction records, order details, and cash-flow inputs while monitoring inventory usage and order volumes to support accurate reporting and replenishment planning."
      ]
    }
  ];

  const projects = [
    {
      title: "Business Intelligence & Customer Analytics",
      subtitle: "Shopify E-Commerce Case Study",
      category: "Business Intelligence",
      introduction: "Built Excel-based forecasting, reporting, and customer analytics tools for a Shopify e-commerce case study, reducing recurring report preparation time and improving visibility into pricing, product, and customer trends.",
      problem: "The e-commerce business lacked a consolidated way to track pricing trends, product performance, and customer behavior, relying on manual, time-consuming report preparation for recurring business reviews.",
      objective: "Design Excel-based forecasting and analytics tools that reduce recurring report preparation time while surfacing actionable pricing, product, and customer insights.",
      methodology: [
        "Built Excel-based forecasting models to project sales and demand trends.",
        "Designed reporting templates consolidating pricing, product performance, and customer behavior data.",
        "Applied PivotTables and advanced formulas to automate recurring report generation.",
        "Created customer analytics views to surface behavioral and purchasing trends."
      ],
      results: [
        "Reduced recurring report preparation time by 40%.",
        "Improved visibility into pricing trends and product performance for business decision-making.",
        "Delivered a reusable analytics toolkit for ongoing customer behavior tracking."
      ],
      conclusion: "Demonstrated the ability to convert raw e-commerce transaction data into forecasting and analytics tools that reduced manual reporting effort and improved business visibility.",
      link: ""
    },
    {
      title: "Financial Operations Analysis",
      subtitle: "NCR Railways Project",
      category: "Financial Operations",
      introduction: "Conducted financial and operational analysis across rail freight workflows for the NCR Railways project, uncovering over $18K in annual efficiency gains through cost analysis and process review.",
      problem: "Rail freight operations lacked a structured financial review process, leaving cost inefficiencies and process gaps unidentified across recurring workflows.",
      objective: "Apply financial and operational analysis techniques to rail freight workflows to identify cost-saving opportunities and process improvements.",
      methodology: [
        "Conducted cost analysis across rail freight operational workflows.",
        "Performed data reconciliation to validate financial and operational records.",
        "Identified process gaps through structured workflow review.",
        "Quantified efficiency opportunities and documented recommendations."
      ],
      results: [
        "Uncovered over $18K in annual efficiency gains through cost and process analysis.",
        "Identified process gaps affecting rail freight operational efficiency.",
        "Delivered data-backed recommendations for operational cost savings."
      ],
      conclusion: "Applied structured financial and operational analysis to convert rail freight workflow data into over $18K in identified annual efficiency gains.",
      link: ""
    }
  ];

  const skillCategories = [
    {
      icon: TrendingUp,
      title: 'Financial & Business Analysis',
      skills: ['Financial Reporting', 'Financial Analysis', 'Data Reconciliation', 'Variance Analysis', 'Pricing Analysis', 'Trend Analysis', 'Cost Analysis', 'Management Reporting', 'Forecasting', 'Financial Modeling']
    },
    {
      icon: Target,
      title: 'Operations & Supply Chain',
      skills: ['ERP Transaction Analysis', 'Order Workflow Analysis', 'Process Improvement', 'Operational Reporting', 'Resource Allocation', 'Inventory Analysis', 'Procurement Analysis', 'Supply Chain Operations', 'Transaction Reconciliation']
    },
    {
      icon: Lightbulb,
      title: 'Technical Tools',
      skills: ['Microsoft Excel', 'PivotTables', 'VLOOKUP', 'Excel Dashboards', 'SAP ERP', 'Power BI', 'Microsoft Office Suite', 'Data Visualization', 'Reporting Automation']
    }
  ];

  const education = [
    {
      school: "Wilfrid Laurier University",
      degree: "Bachelor of Business Administration, Finance & Operations",
      location: "Waterloo, ON",
      dates: "April 2026",
      details: "Undergraduate study in finance and operations, covering financial reporting, business analysis, and operational decision support."
    }
  ];

  const papers: { title: string; publication: string; year: string; link: string }[] = [];

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="relative flex items-center justify-center">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 flex-shrink-0">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="absolute right-0 md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Namit Bhatia"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-black mb-6 tracking-wide leading-tight break-words">
              NAMIT BHATIA
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Financial Operations Analyst · Supply Chain & Business Operations
            </div>
            <div className="text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-brown/80 mb-1">
              WATERLOO, ON · PGWP HOLDER
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'ERP TRANSACTIONS VALIDATED', value: '500+', detail: 'Reconciliation & Reporting Accuracy' },
              { label: 'REPORTING CYCLE REDUCTION', value: '40%', detail: 'Excel Automation & Analytics' },
              { label: 'ANNUAL COST SAVINGS IDENTIFIED', value: '$18K+', detail: 'Financial & Operational Analysis' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Financial Operations Analyst specializing in ERP transaction analysis, financial reporting, and Excel-driven reconciliation across finance and operations functions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: TrendingUp,
                title: 'Financial Reporting',
                detail: 'Analyzed and validated 500+ ERP transactions, strengthening reconciliation accuracy and management reporting reliability across operational data categories.'
              },
              {
                icon: Target,
                title: 'Process Improvement',
                detail: 'Automated Excel-based reconciliation workflows, reducing reporting cycle time by 40% and manual review effort while improving recurring validation efficiency.'
              },
              {
                icon: Lightbulb,
                title: 'Operational Analysis',
                detail: 'Identified $18K+ in annual cost-saving opportunities through financial and operational analysis across supply chain and business workflows.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Financial operations, accounts payable, and business operations experience across accounts payable, data analytics, academic research, and hospitality operations.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Business intelligence, customer analytics, and financial operations projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed methodology or project documentation?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project details.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>

              {projects[selectedProject].link && (
                <div>
                  <h3 className="text-lg font-display text-black mb-3 tracking-wide">LINK</h3>
                  <a
                    href={projects[selectedProject].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Financial analysis, operations & supply chain, and technical reporting tools expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} · {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Papers Published Section */}
      {papers.length > 0 && (
      <section id="papers" className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">PAPERS PUBLISHED</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Research and publications in accounting, finance, and taxation.
            </p>
          </div>
          <div className="space-y-8">
            {papers.map((paper, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                <p className="text-brown font-medium mb-2">{paper.publication} · {paper.year}</p>
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                >
                  View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 tracking-wide leading-tight break-words">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss financial operations analysis, ERP reporting, or supply chain and business operations opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+12268813681"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (226) 881-3681
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/namit-bhatia/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:bhatianamit03@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                bhatianamit03@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2026 Namit Bhatia · Financial Operations & Business Analysis.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
