export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
  requirements: string[];
}

export const careerOpenings: CareerOpening[] = [
  {
    id: "ai-corporate-trainer",
    title: "AI & Digital Productivity Trainer (Corporate & Evening Cohorts)",
    department: "Professional & Corporate Training",
    type: "Full-Time / Part-Time Faculty",
    location: "Al Karama, Dubai + Client Sites",
    summary:
      "Lead hands-on workshops on trending AI tools, workplace automation, digital marketing, and business productivity for working professionals and corporate teams across the UAE.",
    requirements: [
      "2+ years of practical industry experience using AI & productivity workflows",
      "Strong facilitation skills for adult learners and corporate groups",
      "Availability for select evening or weekend cohorts in Dubai",
    ],
  },
  {
    id: "nri-admissions-counsellor",
    title: "Senior Academic & NRI Admissions Counsellor",
    department: "University Admissions & Study Abroad",
    type: "Full-Time",
    location: "Al Karama, Dubai",
    summary:
      "Advise UAE families and working professionals on NRI admissions to India, accredited online degrees, and global study abroad applications across UK, Canada, Europe, and Australia.",
    requirements: [
      "Proven experience in Indian NRI/CIWG admissions or international higher education",
      "High attention to documentation, university portals, and ethical counselling",
      "Excellent English communication; Hindi/Malayalam/Arabic a plus",
    ],
  },
  {
    id: "ielts-language-instructor",
    title: "IELTS, PTE & Business English Instructor",
    department: "Language Training & Study Abroad",
    type: "Full-Time / Visiting",
    location: "Al Karama, Dubai / Hybrid",
    summary:
      "Deliver structured exam preparation and diagnostic speaking/writing feedback for university applicants and working professionals.",
    requirements: [
      "CELTA / TESOL / DELTA or equivalent English teaching qualification",
      "Track record helping learners achieve Band 7.0–8.5 outcomes",
      "Structured, encouraging coaching style",
    ],
  },
  {
    id: "attestation-client-coordinator",
    title: "Attestation, Equivalency & Student Relations Coordinator",
    department: "Attestation & Operations",
    type: "Full-Time",
    location: "Al Karama, Dubai",
    summary:
      "Coordinate client document intake, MOFA attestation workflows, UAE MOE equivalency tracking, and front-desk consultation scheduling.",
    requirements: [
      "Familiarity with UAE MOFA, embassy legalisation, or MOE equivalency processes",
      "Organised, detail-oriented, and warm client communication",
      "Proficiency in CRM tracking and MS Office / Google Workspace",
    ],
  },
];
