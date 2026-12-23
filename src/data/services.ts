export interface CourseItem {
  id: string;
  title: string;
  track: string;
  format: string;
  duration: string;
  audience: string;
  summary: string;
  highlights: string[];
  image?: string;
}

export interface ServiceDivision {
  number: string;
  slug: string;
  shortTitle: string;
  title: string;
  badge: string;
  isFlagship?: boolean;
  headline: string;
  focus: string;
  deckSummary: string;
  description: string;
  deliveryModes: string[];
  image: string;
  deckImage: string;
  imageAlt: string;
  outcomes: string[];
  courses: CourseItem[];
}

export const serviceDivisions: ServiceDivision[] = [
  {
    number: "01",
    slug: "professional-corporate-ai",
    shortTitle: "Corporate & AI",
    title: "Trending Professional & Corporate Courses",
    badge: "Flagship · UAE Career Focus",
    isFlagship: true,
    headline: "Industry-Focused AI, Tech, Management & Finance Tracks for UAE Professionals",
    focus:
      "Generative AI, Power BI, Python ML, Cybersecurity, AWS/Azure, MERN, Agile, Marketing & UAE VAT",
    deckSummary:
      "Generative AI, Power BI, Python ML, Cybersecurity, AWS/Azure, MERN & UAE VAT in evening/weekend cohorts.",
    description:
      "Designed specifically for working professionals, managers, and corporate teams across Dubai and the UAE. Every programme focuses on immediate workplace impact across high-demand tech, management, marketing, and finance tracks — delivered in flexible evening, weekend, live online, or corporate on-site cohorts.",
    deliveryModes: [
      "Evening & Weekend Batches",
      "Corporate On-Site Dubai",
      "Live Hybrid Online",
    ],
    image: "/images/ai-corporate-training.jpg",
    deckImage: "/images/deck/div-1.webp",
    imageAlt: "Modern AI and corporate training workflows for UAE professionals",
    outcomes: [
      "Master high-demand UAE workplace skills from Generative AI & Power BI to AWS/Azure and UAE VAT compliance",
      "Hands-on project portfolios tailored to promotions, career switches, and Dubai employer standards",
      "Customised team upskilling aligned with international certifications and practical workflows",
    ],
    courses: [
      {
        id: "generative-ai-prompt-engineering",
        title: "Generative AI & Prompt Engineering",
        track: "01 · Trending AI",
        format: "In-Centre / Live Online",
        duration: "4 Weeks · Evening / Weekend",
        audience: "Working Professionals, Team Leads & Business Owners",
        image: "/images/courses/course-1.jpg",
        summary:
          "Generative AI for Business, AI Tools & Prompt Engineering — hands-on automation for reports, research, client workflows, and enterprise productivity.",
        highlights: [
          "Generative AI for Business operations & SOPs",
          "Structured Prompt Engineering frameworks",
          "Everyday AI Tools for UAE office workflows",
        ],
      },
      {
        id: "data-analytics-power-bi",
        title: "Data Analytics with Power BI",
        track: "02 · Analytics & BI",
        format: "In-Centre / Live Online",
        duration: "5 Weeks · Evening / Weekend",
        audience: "Analysts, Finance, Operations & Management Staff",
        image: "/images/courses/course-2.jpg",
        summary:
          "Data Analytics, Business Intelligence & Power BI Reporting — transform raw spreadsheets into interactive executive dashboards and KPI models.",
        highlights: [
          "Data modelling, Power Query & DAX formulas",
          "Executive Business Intelligence dashboards",
          "Automated KPI & management reporting",
        ],
      },
      {
        id: "data-science-ml-python",
        title: "Data Science & Machine Learning with Python",
        track: "03 · Data & ML",
        format: "In-Centre / Live Online",
        duration: "8 Weeks · Weekend / Evening",
        audience: "Aspiring Data Scientists, Engineers & Analysts",
        image: "/images/courses/course-3.jpg",
        summary:
          "Data Science with Python, Machine Learning Fundamentals & Applications — build predictive models, clean real datasets, and deploy ML insights.",
        highlights: [
          "Python, Pandas, NumPy & data visualisation",
          "Supervised & unsupervised Machine Learning",
          "Applied real-world ML capstone projects",
        ],
      },
      {
        id: "cybersecurity-ethical-hacking",
        title: "Cybersecurity & Ethical Hacking",
        track: "04 · Security",
        format: "In-Centre / Live Online",
        duration: "6–8 Weeks · Evening / Weekend",
        audience: "IT Support, Network Admins & Security Aspirants",
        image: "/images/courses/course-4.jpg",
        summary:
          "Cybersecurity Fundamentals, Ethical Hacking & Penetration Testing — learn vulnerability assessment, defensive hardening, and ethical security testing.",
        highlights: [
          "Cybersecurity & network defence fundamentals",
          "Ethical Hacking methodologies & lab practice",
          "Penetration Testing & threat mitigation",
        ],
      },
      {
        id: "cloud-computing-aws-azure",
        title: "Cloud Computing – AWS & Azure",
        track: "05 · Cloud",
        format: "In-Centre / Live Online",
        duration: "6 Weeks · Evening / Weekend",
        audience: "Developers, SysAdmins & IT Professionals",
        image: "/images/courses/course-5.jpg",
        summary:
          "AWS Cloud Practitioner & Associate-Level Preparation and Microsoft Azure Fundamentals — master cloud architecture, IAM, compute, and deployment.",
        highlights: [
          "AWS Cloud Practitioner & Associate prep",
          "Microsoft Azure Fundamentals architecture",
          "Cloud security, storage & cost optimisation",
        ],
      },
      {
        id: "full-stack-mern",
        title: "Full Stack Web Development (MERN)",
        track: "06 · Software Dev",
        format: "In-Centre / Hybrid",
        duration: "10–12 Weeks · Flexible",
        audience: "Career Switchers, Graduates & Junior Developers",
        image: "/images/courses/course-6.jpg",
        summary:
          "Full Stack Web Development with MERN — build production web apps end-to-end using MongoDB, Express.js, React, and Node.js.",
        highlights: [
          "React frontend UI & state architecture",
          "Node.js, Express REST APIs & MongoDB",
          "Authentication, deployment & portfolio build",
        ],
      },
      {
        id: "project-management-agile-scrum",
        title: "Project Management & Agile Scrum",
        track: "07 · Management",
        format: "In-Centre / Corporate",
        duration: "5 Weeks · Evening / Weekend",
        audience: "Project Coordinators, Team Leads & Managers",
        image: "/images/courses/course-7.jpg",
        summary:
          "Professional Project Management, Agile & Scrum Fundamentals, and Project Planning with Microsoft Project for high-delivery UAE teams.",
        highlights: [
          "Professional Project Management lifecycle",
          "Agile & Scrum sprint ceremonies & roles",
          "Scheduling & tracking with Microsoft Project",
        ],
      },
      {
        id: "digital-marketing-social-media",
        title: "Digital Marketing & Social Media",
        track: "08 · Growth",
        format: "In-Centre / Live Online",
        duration: "6 Weeks · Weekend / Evening",
        audience: "Marketers, Entrepreneurs & Brand Managers",
        image: "/images/courses/course-8.jpg",
        summary:
          "Digital Marketing & Social Media Management — SEO, paid social & search ads, content strategy, and campaign analytics for GCC brands.",
        highlights: [
          "SEO, Google Ads & Meta social campaigns",
          "Social Media Management & content calendars",
          "Conversion tracking & AI-assisted copywriting",
        ],
      },
      {
        id: "accounting-tally-quickbooks-uae-vat",
        title: "Accounting with Tally, QuickBooks & UAE VAT",
        track: "09 · Finance & Tax",
        format: "In-Centre / Hybrid",
        duration: "6 Weeks · Evening / Weekend",
        audience: "Accountants, Bookkeepers & SME Finance Staff in UAE",
        image: "/images/courses/course-10.jpg",
        summary:
          "Computerised Accounting with TallyPrime, Cloud Accounting with QuickBooks Online & Zoho Books, and UAE VAT & Corporate Tax Compliance Fundamentals.",
        highlights: [
          "Computerised Accounting with TallyPrime",
          "QuickBooks Online & Zoho Books cloud workflows",
          "UAE VAT & Corporate Tax Compliance Fundamentals",
        ],
      },
    ],
  },
  {
    number: "02",
    slug: "logistics-supply-chain",
    shortTitle: "Logistics & Supply Chain",
    title: "Logistics & Supply Chain Training",
    badge: "Operations & Trade",
    headline: "Practical Warehouse, Freight & Supply Chain Mastery for the UAE Hub",
    focus:
      "Warehouse & inventory management, freight forwarding, Incoterms & supply chain planning",
    deckSummary:
      "Warehouse & inventory management, freight forwarding, Incoterms & supply chain planning built for the UAE hub.",
    description:
      "Built around Dubai's role as a premier global logistics and re-export gateway. Designed for warehouse supervisors, freight coordinators, procurement officers, and career switchers across Jebel Ali, Dubai South, DAFZA, and the wider GCC.",
    deliveryModes: [
      "Evening & Weekend Batches",
      "Corporate On-Site Dubai",
      "Live Hybrid Online",
    ],
    image: "/images/heroes/home-2-logistics.jpg",
    deckImage: "/images/deck/div-2.webp",
    imageAlt:
      "UAE port operations and automated supply chain warehouse training",
    outcomes: [
      "Manage end-to-end warehouse receiving, slotting, cycle counts, and ERP inventory workflows",
      "Coordinate air, sea, and land shipments with accurate Incoterms 2020 and UAE customs documentation",
      "Apply demand forecasting, KPI dashboards, and procurement analytics to lower transit delays and costs",
    ],
    courses: [
      {
        id: "warehouse-inventory-management",
        title: "Warehouse & Inventory Management",
        track: "Operations & WMS",
        format: "In-Centre / Live Online",
        duration: "5 Weeks · Evening / Weekend",
        audience: "Warehouse Supervisors, Storekeepers & 3PL Coordinators",
        image: "/images/courses/course-9.jpg",
        summary:
          "Practical inventory control, Warehouse Management Systems (WMS), ABC/FIFO slotting, cold-chain standards, and UAE 3PL hub accuracy workflows.",
        highlights: [
          "WMS inbound, putaway, picking & dispatch workflows",
          "Safety stock calculations, ABC analysis & cycle counting",
          "Health, safety & KPI audits for Dubai 3PL facilities",
        ],
      },
      {
        id: "freight-forwarding-cargo-operations",
        title: "Freight Forwarding & Cargo Operations",
        track: "Global Trade & Customs",
        format: "In-Centre / Live Online",
        duration: "6 Weeks · Evening / Weekend",
        audience: "Freight Coordinators, Export/Import Staff & Logistics Aspirants",
        summary:
          "End-to-end sea, air, and GCC land cargo operations covering Incoterms 2020, Bills of Lading, Air Waybills, LCL/FCL consolidation, and customs clearance.",
        highlights: [
          "Incoterms 2020 cost & risk allocation mastery",
          "Shipping docs: BL, AWB, COO, packing lists & invoices",
          "Dubai Trade / customs workflows & container routing",
        ],
      },
      {
        id: "supply-chain-planning-analytics",
        title: "Supply Chain Planning & Analytics",
        track: "Planning & Procurement",
        format: "In-Centre / Corporate",
        duration: "6 Weeks · Flexible",
        audience: "Supply Chain Analysts, Procurement & Operations Managers",
        summary:
          "Sales & Operations Planning (S&OP), supplier evaluation, lead-time modelling, and Excel/BI supply chain KPI dashboards for GCC distribution networks.",
        highlights: [
          "Demand forecasting & replenishment modelling",
          "Vendor sourcing, negotiation & SLA scorecards",
          "OTIF, landed-cost & inventory turnover analytics",
        ],
      },
    ],
  },
  {
    number: "03",
    slug: "nri-online-admissions",
    shortTitle: "Admissions & Online",
    title: "University Admissions & Distance Education",
    badge: "India & Global Online",
    headline: "Transparent NRI Pathways to India & Accredited Online Degrees",
    focus:
      "NRI / CIWG quota admissions in India + accredited online & distance degrees for UAE professionals",
    deckSummary:
      "NRI / CIWG quota admissions to top Indian institutions & flexible accredited online Bachelor's and Master's degrees.",
    description:
      "Whether your family is planning undergraduate admissions in India under the NRI/CIWG quota or you are a working professional in the UAE pursuing an accredited online or distance Bachelor's or Master's degree, our advisors guide every step from university shortlisting to enrolment.",
    deliveryModes: [
      "1-on-1 Advisory (Dubai / Online)",
      "End-to-End Application Handling",
      "Document Readiness Check",
    ],
    image: "/images/heroes/hero-div-nri.jpg",
    deckImage: "/images/deck/div-3.webp",
    imageAlt:
      "University admissions to India and accredited online degree pathways",
    outcomes: [
      "Clarity on NRI / CIWG / PIO eligibility, cutoffs, and seat allocations across India",
      "Enrolment into accredited online degrees from 20+ partner countries without leaving your job",
      "Upfront guidance on UAE recognition and future degree equivalency",
    ],
    courses: [
      {
        id: "nri-india-admissions",
        title: "NRI Admissions Advisory to Top Indian Universities",
        track: "NRI Admissions",
        format: "1-on-1 Family Counselling",
        duration: "Full Admissions Cycle",
        audience: "UAE Expat & NRI Students (Grades 11–12 & Graduates)",
        summary:
          "Complete guidance for NRI, CIWG, and PIO seat categories across premier Indian Engineering, Management, Medical/Allied Health, Architecture, and Arts & Science universities.",
        highlights: [
          "Eligibility, sponsorship & embassy document checklist",
          "University shortlisting across NITs, Deemed & Top Private Universities",
          "Application filing, counselling rounds & seat confirmation support",
        ],
      },
      {
        id: "online-distance-degrees",
        title: "Accredited Online & Distance University Enrolment",
        track: "Online & Distance",
        format: "Advisory + University Enrolment",
        duration: "2–4 Year Degree Pathways",
        audience: "UAE Working Professionals Seeking Career Progression",
        summary:
          "Structured guidance on accredited online and distance BBA, BCom, MBA, MSc, and specialised degrees from recognised universities in India, UK, Europe, and beyond.",
        highlights: [
          "Accreditation & UAE MOE equivalency pre-check",
          "Flexible self-paced or live-weekend degree comparison",
          "Credit transfer, documentation & enrolment management",
        ],
      },
      {
        id: "application-scholarship-strategy",
        title: "University Application & Scholarship Masterclass",
        track: "Admissions Strategy",
        format: "1-on-1 Coaching",
        duration: "4–6 Weeks",
        audience: "Undergraduate, Postgraduate & MBA Applicants",
        summary:
          "Tailored university shortlisting, Statement of Purpose (SOP) coaching, academic CV polishing, interview preparation, and scholarship/grant positioning.",
        highlights: [
          "Bespoke shortlist matching grades, career goals & budget",
          "SOP & Letters of Recommendation editorial review",
          "Mock admission interviews & merit scholarship strategy",
        ],
      },
    ],
  },
  {
    number: "04",
    slug: "study-abroad-languages",
    shortTitle: "Study Abroad",
    title: "Language Training & Study Abroad",
    badge: "Exam Prep & Visas",
    headline: "Language Confidence & Complete Overseas Study Support",
    focus:
      "UK, USA, Canada, Australia & Europe admissions + IELTS, TOEFL, PTE, OET & modern languages",
    deckSummary:
      "UK, USA, Canada, Australia & Europe university admissions plus IELTS, TOEFL, PTE, OET, Arabic, French & German.",
    description:
      "Prepare for international classrooms and global careers with structured language training and end-to-end overseas admissions support. From achieving your target IELTS band to visa filing and pre-departure orientation, Mentorix stays with you until arrival.",
    deliveryModes: [
      "Small-Group & 1-on-1 Coaching",
      "Weekly Mock Assessments",
      "Full Visa & Pre-Departure Support",
    ],
    image: "/images/heroes/hero-div-abroad.jpg",
    deckImage: "/images/deck/div-4.webp",
    imageAlt: "International study abroad destinations and language coaching",
    outcomes: [
      "Target-score exam coaching across IELTS, TOEFL, PTE, and OET",
      "Stress-free university offers and student visa documentation",
      "Practical language fluency in English, Arabic, French, German, or Spanish",
    ],
    courses: [
      {
        id: "study-abroad-complete",
        title: "Study Abroad Complete Programme",
        track: "Study Abroad",
        format: "End-to-End Advisory",
        duration: "Intake-Based (Sep / Jan / May)",
        audience:
          "Students & Graduates Targeting UK, USA, Canada, Australia & Europe",
        summary:
          "Country and course selection, university applications, offer management, student visa documentation, accommodation guidance, and pre-departure briefings.",
        highlights: [
          "Country & ROI comparison across 5 major destinations",
          "SOP, financial documentation & student visa preparation",
          "Pre-departure briefing & arrival readiness checklist",
        ],
      },
      {
        id: "ielts-toefl-pte-oet",
        title: "IELTS, TOEFL, PTE & OET Intensive Preparation",
        track: "Exam Prep",
        format: "In-Centre / Live Online",
        duration: "4–8 Weeks · Intensive & Weekend",
        audience: "University Applicants, Healthcare Staff & Skilled Migrants",
        summary:
          "All four language skills taught with weekly full-length mock tests, individual speaking feedback, and targeted band-score strategies.",
        highlights: [
          "Diagnostic assessment & personalised score roadmap",
          "1-on-1 Speaking & Writing feedback sessions",
          "Weekly timed mock exams under test conditions",
        ],
      },
      {
        id: "modern-languages",
        title: "Arabic, French, German & Spanish Proficiency",
        track: "Languages",
        format: "In-Centre / Live Online",
        duration: "6–10 Weeks per Level",
        audience: "Professionals, Study Abroad Applicants & Everyday Learners",
        summary:
          "Beginner to advanced courses aligned to international frameworks (DELF, Goethe, CEFR) alongside conversational UAE workplace Arabic.",
        highlights: [
          "Practical speaking & workplace communication focus",
          "Aligned to DELF (French) & Goethe (German) benchmarks",
          "Small interactive groups or private tutoring",
        ],
      },
    ],
  },
  {
    number: "05",
    slug: "school-tuition",
    shortTitle: "Tuition (7–12)",
    title: "School Tuition Support (Grades 7–12)",
    badge: "Grades 7–12 · All Boards",
    headline: "Confident Learners, Measurable Exam Readiness",
    focus:
      "Personalised tutoring across British (IGCSE/A-Level), IB, American, CBSE & ICSE curricula",
    deckSummary:
      "Personalised 1-on-1 & small-group coaching in Maths, Sciences & English for British (IGCSE/A-Level), IB & CBSE.",
    description:
      "Subject specialists support Grades 7–12 students in building strong conceptual foundations, exam technique, time management, and independent study habits — connecting seamlessly with our University Admissions team for senior students.",
    deliveryModes: [
      "1-on-1 Personalised",
      "Small Focused Groups",
      "In-Centre Al Karama & Online",
    ],
    image: "/images/hero-pathway.jpg",
    deckImage: "/images/deck/div-5.webp",
    imageAlt:
      "Structured academic tuition pathway for Grades 7 to 12 students",
    outcomes: [
      "Stronger subject grades in Mathematics, Sciences, English & Business",
      "Structured past-paper mastery for IGCSE, A-Level, IB, CBSE & ICSE boards",
      "Weekly progress visibility and parent feedback updates",
    ],
    courses: [
      {
        id: "core-subject-tutoring",
        title: "Core Subject Intensive Tutoring (Maths, Science, English)",
        track: "Grades 7–12",
        format: "1-on-1 or Small Group",
        duration: "Term-Based / Ongoing",
        audience: "Students in British, American, CBSE, ICSE & IB Schools",
        summary:
          "Structured conceptual teaching tailored to each student's school syllabus, backed by weekly progress tracking and regular parent updates.",
        highlights: [
          "Diagnostic gap analysis in the first week",
          "Concept mastery + homework & test readiness",
          "Monthly parent review & study habit coaching",
        ],
      },
      {
        id: "igcse-alevel-prep",
        title: "IGCSE & A-Level Exam Preparation Programme",
        track: "British Curriculum",
        format: "Small Group / 1-on-1",
        duration: "8–16 Weeks · Exam Focused",
        audience: "Year 10–13 Students Preparing for Cambridge / Edexcel Exams",
        summary:
          "Topic-by-topic syllabus reinforcement, mark-scheme decoding, timed past-paper practice, and examiner-style feedback.",
        highlights: [
          "Past-paper walkthroughs & mark-scheme precision",
          "Exam time-management & high-weightage topic drills",
          "Mock paper grading with targeted revision plans",
        ],
      },
      {
        id: "ib-diploma-coaching",
        title: "IB Diploma Support, IA & Extended Essay Coaching",
        track: "IB Curriculum",
        format: "1-on-1 Mentorship",
        duration: "Flexible / Milestone-Based",
        audience: "IB DP1 & DP2 Students",
        summary:
          "Dedicated subject tutoring paired with structured mentorship for Theory of Knowledge (TOK), Internal Assessments (IAs), and the Extended Essay.",
        highlights: [
          "HL & SL subject support across core STEM & Humanities",
          "IA & Extended Essay research structure & rubric alignment",
          "Direct bridge to university application timelines",
        ],
      },
    ],
  },
  {
    number: "06",
    slug: "attestation-equivalency",
    shortTitle: "Attestation",
    title: "Attestation & Equivalency",
    badge: "MOFA & UAE MOE",
    headline: "Dependable Verification & Recognition for Your Credentials",
    focus:
      "MOFA attestation, UAE Ministry of Education degree equivalency & embassy legalisation",
    deckSummary:
      "End-to-end certificate verification, embassy legalisation, MOFA attestation & UAE MOE degree equivalency filing.",
    description:
      "Relocating to the UAE, applying for a Golden Visa, switching employers, or enrolling in higher studies requires documents to be properly verified. Our specialists manage MOFA attestation, embassy legalisation, and UAE Ministry of Education degree equivalency accurately and without delays.",
    deliveryModes: [
      "Document Pre-Audit",
      "End-to-End Processing",
      "Al Karama Drop-Off & Updates",
    ],
    image: "/images/global-admissions.jpg",
    deckImage: "/images/deck/div-6.webp",
    imageAlt: "UAE document attestation and degree equivalency services",
    outcomes: [
      "Accurate handling of academic, commercial, and personal certificates",
      "Compliant submissions for UAE Ministry of Education (MOE) degree equivalency",
      "Transparent milestone tracking from intake to final attested delivery",
    ],
    courses: [
      {
        id: "mofa-embassy-attestation",
        title: "Document Attestation & MOFA Processing",
        track: "Attestation",
        format: "Managed Service",
        duration: "Authority-Dependent Timeline",
        audience: "Professionals, Families & Employers across the UAE",
        summary:
          "Complete handling of home-country verification, embassy legalisation, and UAE Ministry of Foreign Affairs (MOFA) attestation for degrees, transcripts, and certificates.",
        highlights: [
          "Degree, diploma & school transcript attestation",
          "Marriage, birth & personal document legalisation",
          "Embassy & MOFA coordination with status updates",
        ],
      },
      {
        id: "moe-degree-equivalency",
        title: "UAE Ministry of Education Degree Equivalency",
        track: "Equivalency",
        format: "Consultancy & Filing",
        duration: "Managed Application",
        audience: "Professionals Seeking UAE Licensing, Gov Roles & Visas",
        summary:
          "Eligibility pre-check, document verification coordination, and submission management for UAE Ministry of Education (MOE) equivalency certificates.",
        highlights: [
          "Pre-submission accreditation & transcript check",
          "DataFlow / verification agency coordination where required",
          "Complete portal filing & follow-up until issuance",
        ],
      },
      {
        id: "credential-verification",
        title: "Academic & Professional Credential Verification",
        track: "Verification",
        format: "Advisory & Audit",
        duration: "3–10 Working Days (Typical)",
        audience: "HR Teams, University Applicants & Relocating Professionals",
        summary:
          "Verification and readiness checks for academic and professional credentials to meet UAE, GCC, and international employer or university requirements.",
        highlights: [
          "Pre-employment & HR credential audit",
          "Mismatch & missing-stamp remediation advice",
          "Seamless link with Online & Study Abroad admissions",
        ],
      },
    ],
  },
];

export function getDivisionBySlug(slug: string): ServiceDivision | undefined {
  return serviceDivisions.find((d) => d.slug === slug);
}

export function getAllCoursesWithDivision() {
  return serviceDivisions.flatMap((division) =>
    division.courses.map((course) => ({
      ...course,
      divisionNumber: division.number,
      divisionSlug: division.slug,
      divisionTitle: division.title,
      divisionShortTitle: division.shortTitle,
    }))
  );
}

export interface TrendingCourseEntry extends CourseItem {
  divisionTitle: string;
  divisionSlug: string;
}

/**
 * All 10 Trending AI & Corporate Career Courses displayed in the homepage carousel,
 * keeping course #9 Logistics mapped cleanly to Division 02 (Logistics & Supply Chain Training).
 */
export function getTrendingCarouselCourses(): TrendingCourseEntry[] {
  const corporate = serviceDivisions[0];
  const logistics = serviceDivisions[1];

  const firstEight = corporate.courses.slice(0, 8).map((c) => ({
    ...c,
    divisionTitle: corporate.title,
    divisionSlug: corporate.slug,
  }));

  const logisticsOverview: TrendingCourseEntry = {
    id: "logistics-supply-chain-management",
    title: "Logistics & Supply Chain Management",
    track: "09 · Logistics",
    format: "In-Centre / Live Online",
    duration: "6–8 Weeks · Evening / Weekend",
    audience: "Supply Chain Staff, Freight Coordinators & Operations Leads",
    image: "/images/courses/course-9.jpg",
    summary:
      "Warehouse & Inventory Management, Freight Forwarding & Cargo Operations, and Supply Chain Planning & Analytics built for the UAE trade hub.",
    highlights: [
      "Warehouse & Inventory Management systems",
      "Freight Forwarding, Incoterms & Cargo Ops",
      "Supply Chain Planning & Analytics",
    ],
    divisionTitle: logistics.title,
    divisionSlug: logistics.slug,
  };

  const vatCourse = {
    ...corporate.courses[8],
    track: "10 · Finance & Tax",
    divisionTitle: corporate.title,
    divisionSlug: corporate.slug,
  };

  return [...firstEight, logisticsOverview, vatCourse];
}
