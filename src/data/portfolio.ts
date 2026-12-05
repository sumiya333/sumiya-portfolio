export interface ExperienceItem {
  role: string;
  employer: string;
  employmentType?: string;
  period: string;
  location?: string;
  isPlaceholder?: boolean;
  responsibilities: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export interface SoftwareItem {
  name: string;
  category: string;
  description: string;
  key: "quickbooks" | "appfolio" | "excel" | "office";
}

export interface EducationItem {
  institution: string;
  degree: string;
  major?: string;
  period: string;
  location: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  note: string;
}

export interface ServiceCapability {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  hasDemo?: boolean;
}

export const PORTFOLIO_CONFIG = {
  name: "Sumiya Aktar",
  initials: "SA",
  title: "Bookkeeping & Accounting Support Professional",
  heroIntro:
    "Helping businesses maintain accurate financial records through reliable bookkeeping, financial reporting, reconciliation, and organized accounting support.",
  location: "Chittagong, Bangladesh",
  // To add your photograph: place your image file in /public/images/profile.jpg
  // and set profileImage to "/images/profile.jpg". Leave empty "" to show the placeholder frame.
  profileImage: "",
  links: {
    email: "faridahammed327@gmail.com", // Replace or update anytime
    linkedin: "https://www.linkedin.com/in/sumiya-aktar-48122b454/",
    github: "https://github.com/sumiya333",
  },
  about: [
    "I am a Bookkeeping and Accounting Support Professional with practical experience supporting business bookkeeping operations. My responsibilities include financial transaction categorization, financial reporting, account reconciliation, invoice and bill management, journal entries, and maintaining accurate financial records.",
    "I have experience working with QuickBooks Online, AppFolio, and Microsoft Excel. I also communicate directly with clients to collect financial documents, clarify transactions, and support smooth bookkeeping operations.",
    "My educational background is in English, which complements my professional experience with written communication and client correspondence.",
  ],
  experiences: [
    {
      role: "Bookkeeping & Accounting Support Specialist",
      employer: "[Employer Name — Editable Placeholder]",
      employmentType: "Full-Time / Remote",
      period: "[Start Date] – [End Date / Present]",
      location: "[Location / Remote]",
      isPlaceholder: true,
      responsibilities: [
        "Categorizing and recording financial transactions.",
        "Preparing and reviewing Income Statements.",
        "Preparing and reviewing Balance Sheets.",
        "Performing bank and credit card reconciliations.",
        "Managing accounts payable and receivable records.",
        "Processing bills and invoices.",
        "Preparing and posting journal entries.",
        "Reviewing financial transactions for accuracy.",
        "Identifying and resolving discrepancies.",
        "Maintaining organized financial records.",
        "Assisting with month-end bookkeeping activities.",
        "Communicating with clients regarding missing statements, financial documents, and accounting queries.",
        "Preparing and organizing financial reports.",
        "Using Excel formulas and spreadsheets for financial data management.",
      ],
    },
  ] as ExperienceItem[],
  skillCategories: [
    {
      title: "Bookkeeping & Accounting",
      description: "Core day-to-day ledger, reconciliation, and financial statement workflows.",
      items: [
        "Bookkeeping",
        "Financial Reporting",
        "Bank Reconciliation",
        "Credit Card Reconciliation",
        "Transaction Categorization",
        "Accounts Payable",
        "Accounts Receivable",
        "General Ledger",
        "Journal Entries",
        "Invoice Processing",
        "Bill Management",
        "Income Statements",
        "Balance Sheets",
      ],
    },
    {
      title: "Accounting Software",
      description: "Cloud accounting and property management platforms used in daily operations.",
      items: ["QuickBooks Online", "AppFolio"],
    },
    {
      title: "Technical Skills",
      description: "Structured spreadsheet modeling, formulas, and clean financial data tracking.",
      items: [
        "Microsoft Excel",
        "Advanced Excel Functions",
        "Spreadsheet Management",
        "Financial Data Organization",
        "Microsoft Office",
      ],
    },
    {
      title: "Professional Skills",
      description: "Clear client correspondence, accuracy, and dependable deadline management.",
      items: [
        "Client Communication",
        "Written Communication",
        "Attention to Detail",
        "Problem Solving",
        "Time Management",
        "Organization",
      ],
    },
  ] as SkillCategory[],
  softwareTools: [
    {
      name: "QuickBooks Online",
      category: "Cloud Accounting",
      description:
        "Transaction categorization, bank feeds, reconciliations, invoicing, and financial statement preparation.",
      key: "quickbooks",
    },
    {
      name: "AppFolio",
      category: "Property Accounting",
      description:
        "Tenant and vendor ledger tracking, bill processing, and property-level financial record keeping.",
      key: "appfolio",
    },
    {
      name: "Microsoft Excel",
      category: "Spreadsheets & Reporting",
      description:
        "Structured schedules, reconciliation workbooks, and formula-driven financial data organization.",
      key: "excel",
    },
    {
      name: "Microsoft Office",
      category: "Business Productivity",
      description:
        "Client documentation, correspondence, and organized reporting packages across Word and Outlook.",
      key: "office",
    },
  ] as SoftwareItem[],
  education: [
    {
      institution: "Chittagong Independent University",
      degree: "Bachelor of Arts (BA)",
      major: "English",
      period: "January 2022 – December 2025",
      location: "Chittagong, Bangladesh",
    },
    {
      institution: "Pathatghata City Corporation College",
      degree: "Higher Secondary Certificate (HSC)",
      period: "2019",
      location: "Chittagong, Bangladesh",
    },
  ] as EducationItem[],
  languages: [
    {
      language: "English",
      proficiency: "Fluent",
      note: "Professional written correspondence, client documentation, and accounting queries.",
    },
    {
      language: "Bengali",
      proficiency: "Fluent",
      note: "Native proficiency in spoken and written communication.",
    },
  ] as LanguageItem[],
  serviceCapabilities: [
    {
      id: "bookkeeping",
      title: "Bookkeeping & Transaction Management",
      summary:
        "Consistent categorization, general ledger maintenance, and journal entry posting so books stay audit-ready.",
      highlights: [
        "Chart of accounts alignment",
        "Transaction review & cleanup",
        "Adjusting journal entries",
      ],
    },
    {
      id: "statements",
      title: "Financial Statement Preparation",
      summary:
        "Clear, accurate Income Statements and Balance Sheets prepared and reviewed for month-end visibility.",
      highlights: [
        "Monthly Income Statements",
        "Balance Sheet review",
        "Month-end close support",
      ],
      hasDemo: true,
    },
    {
      id: "reconciliation",
      title: "Bank & Credit Card Reconciliation",
      summary:
        "Line-by-line statement matching to catch missing entries, duplicates, or timing discrepancies early.",
      highlights: [
        "Bank feed verification",
        "Credit card statement matching",
        "Discrepancy resolution",
      ],
      hasDemo: true,
    },
    {
      id: "ap-ar",
      title: "Invoice and Bill Management",
      summary:
        "Organized accounts payable and receivable tracking to keep vendor bills and client invoices on schedule.",
      highlights: [
        "Vendor bill entry & coding",
        "Customer invoice processing",
        "AP / AR aging tracking",
      ],
    },
    {
      id: "excel",
      title: "Excel Financial Reporting",
      summary:
        "Clean, formula-backed spreadsheets for cash flow summaries, expense breakdowns, and supporting schedules.",
      highlights: [
        "Structured reconciliation sheets",
        "Formula-driven summaries",
        "Clean data formatting",
      ],
    },
    {
      id: "communication",
      title: "Client Communication & Accounting Support",
      summary:
        "Polite, structured follow-ups with clients for missing statements, receipts, and transaction clarifications.",
      highlights: [
        "Document collection workflows",
        "Clear written status updates",
        "Responsive query handling",
      ],
    },
  ] as ServiceCapability[],
  contact: {
    headline: "Let's Work Together",
    supportingText:
      "Looking for reliable bookkeeping and accounting support? I'd be happy to connect and discuss how I can support your business.",
  },
};
