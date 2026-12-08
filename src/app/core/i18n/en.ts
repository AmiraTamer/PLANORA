/**
 * English dictionary (source copy taken from the Figma landing frame 224-1056).
 * Arabic (`ar.ts`) must provide exactly the same keys — enforced by the `Translations` type.
 */
export const EN = {
  common: {
    required: 'This field is required.',
    brandAria: 'PLANORA — AI Carbon Intelligence & FRA Readiness',
  },
  nav: {
    primary: 'Primary navigation',
    home: 'Home',
    about: 'About',
    platform: 'Platform',
    howItWorks: 'How It Works',
    calculator: 'Calculator',
    contact: 'Contact',
    signIn: 'Sign In',
    getStarted: 'Get Started',
    switchLanguage: 'Switch language to Arabic',
    otherLanguage: 'العربية',
    toggleTheme: 'Toggle color theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    imageAlt: 'Clean energy grid and sustainable landscape',
    eyebrow: 'Carbon Accounting & Reduction Platform',
    titleLead: 'Know Your Footprint. ',
    titleHighlight: 'Shrink It',
    subtitle:
      'Centralize utility bills and fuel records, calculate Scope 1 & Scope 2 emissions with full traceability, and build practical reduction plans—all in one calm workspace.',
    cta: 'Call a consultant',
    pillars: {
      scope: 'Scope 1 & Scope 2 Accounting',
      analytics: 'Intelligent Carbon Analytics',
      audit: 'Audit-Ready Reporting',
    },
  },
  about: {
    eyebrow: 'About PLANORA',
    titleBefore: 'What Is ',
    titleHighlight: 'PLANORA',
    titleAfter: '?',
    lead: 'Turning complex carbon information into clear, actionable insight.',
    body: 'Managing carbon emissions across multiple branches can be complex when operational data is scattered across spreadsheets, invoices, and departments. PLANORA brings this information together in one centralized platform, enabling organizations to collect and review branch-level data, calculate Scope 1 and Scope 2 emissions, monitor performance, and prepare structured reports for regulatory readiness.',
    imageAlt: 'Modern enterprise energy and climate infrastructure',
    captionTitle: 'Unified Carbon Data Workspace',
    captionText: 'Built for multi-site visibility, traceable calculations, and enterprise governance.',
  },
  capabilities: {
    eyebrow: 'Our Platform',
    titleBefore: 'An Integrated Environment for ',
    titleHighlight: 'Carbon Management',
    titleAfter: '.',
    subtitle:
      'Six connected capabilities designed to take your organization from raw operational records to structured climate intelligence.',
    data: {
      title: 'Carbon Data Management',
      description:
        'Centralize electricity, fuel, and facility activity records across branches and business units with clear ownership.',
      tag1: 'Multi-Site',
      tag2: 'Activity Logs',
    },
    scope: {
      title: 'Scope 1 & Scope 2 Accounting',
      description:
        'Calculate direct combustion and purchased electricity emissions using transparent, traceable factor methodologies.',
      tag1: 'Direct Fuel',
      tag2: 'Purchased Power',
    },
    document: {
      title: 'Intelligent Document Processing',
      description:
        'Extract consumption figures from utility invoices and fuel receipts automatically, with mandatory human review before finalization.',
      tag1: 'AI Extraction',
      tag2: 'Human Review',
    },
    analytics: {
      title: 'Emissions Analytics',
      description:
        'Compare monthly trends, pinpoint top emission drivers by facility or category, and monitor operational intensity over time.',
      tag1: 'Hotspot Analysis',
      tag2: 'Site Trends',
    },
    reduction: {
      title: 'Reduction Planning',
      description:
        "Set emission reduction targets, define practical improvement initiatives, and monitor progress against your organization's baseline and goals.",
      tag1: 'Baselines',
      tag2: 'Action Tracking',
    },
    reporting: {
      title: 'Reporting & Readiness',
      description:
        'Assemble consistent, reviewable carbon inventories and structured exports to support internal governance and disclosure preparation.',
      tag1: 'Audit Trail',
      tag2: 'Structured Exports',
    },
  },
  process: {
    eyebrow: 'Our Process',
    titleBefore: 'From Operational Data to ',
    titleHighlight: 'Carbon Intelligence',
    titleAfter: '.',
    subtitle:
      'A clear six-stage workflow that keeps data collection, verification, and reporting organized from start to finish.',
    organize: { title: 'Organize', description: 'Define branches, facilities, and reporting periods.' },
    collect: { title: 'Collect', description: 'Upload utility bills, fuel receipts, and activity logs.' },
    review: { title: 'Extract & Review', description: 'Verify extracted figures with human sign-off.' },
    calculate: { title: 'Calculate', description: 'Compute Scope 1 & 2 emissions transparently.' },
    analyze: { title: 'Analyze', description: 'Identify high-impact sites and monthly trends.' },
    report: { title: 'Plan & Report', description: 'Track reduction goals and export disclosures.' },
  },
  calculator: {
    eyebrow: 'Try It Yourself',
    titleBefore: 'Get a Quick Estimate of Your ',
    titleHighlight: 'Carbon Footprint',
    titleAfter: '.',
    subtitle:
      'Enter monthly electricity and fuel usage to see an illustrative Scope 1 and Scope 2 breakdown.',
    electricityLabel: 'Monthly Electricity Usage (kWh)',
    fuelLabel: 'Monthly Fuel Consumption (Liters)',
    fuelTypeLabel: 'Primary Fuel Type',
    fuelTypes: {
      diesel: 'Diesel (2.68 kgCO2e / L)',
      gasoline: 'Gasoline (2.31 kgCO2e / L)',
    },
    resultLabel: 'Estimated Monthly Footprint',
    unit: 'kgCO2e',
    largestSource: 'Largest source:',
    electricity: 'Electricity',
    fuel: 'Fuel',
    barLabel: 'Scope 2 (Electricity) vs. Scope 1 (Fuel)',
    electricityScope: 'Electricity (Scope 2)',
    fuelScope: 'Fuel Combustion (Scope 1)',
    note: 'Illustrative estimate using reference factors (0.46 kgCO2e/kWh grid average) for educational purposes only.',
    explore: 'Explore Full Carbon Insights',
    errorMin: 'Enter a value of 0 or more.',
    errorMax: 'Value is too large for a quick estimate.',
  },
  contact: {
    eyebrow: 'Get in Touch',
    titleBefore: "Let's Start a ",
    titleHighlight: 'Conversation',
    titleAfter: '.',
    subtitle:
      "Have questions about PLANORA's carbon accounting workflows or compliance readiness features? Send us a message and our team will respond.",
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    officeLabel: 'Office',
    officeValue: '[Cairo, Egypt — Office Address]',
    form: {
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Nadia Mansour',
      email: 'Work Email',
      emailPlaceholder: 'name@company.com',
      company: 'Company Name',
      companyPlaceholder: 'Organization name',
      inquiryType: 'Inquiry Type',
      subject: 'Subject',
      subjectPlaceholder: 'How can we help?',
      message: 'Message',
      messagePlaceholder: "Share a brief overview of your organization's carbon reporting goals...",
      submit: 'Send Message',
      sending: 'Sending…',
      success: 'Thank you! Your message has been received and our team will respond soon.',
      demoNote: 'Demo mode: this form is not connected to the server yet, so no message was actually sent.',
      error: 'Something went wrong while sending your message. Please try again.',
      errorEmail: 'Enter a valid email address.',
      errorMinLength: 'Please write at least 10 characters.',
    },
    inquiry: {
      demo: 'Platform Demo',
      general: 'General Inquiry',
      partnership: 'Partnership',
      support: 'Technical Support',
      consultant: 'Consultant',
    },
  },
  cta: {
    titleBefore: 'Ready to Understand Your ',
    titleHighlight: 'Carbon Footprint',
    titleAfter: '?',
    subtitle:
      "Bring clarity, structure, and confidence to your organization's Scope 1 and Scope 2 carbon accounting.",
    button: 'Get Started with PLANORA',
  },
  footer: {
    tagline: 'AI-powered carbon intelligence, accounting, and compliance readiness for modern enterprises.',
    explore: 'Explore',
    platform: 'Platform',
    capabilities: 'Capabilities',
    compliance: 'Compliance Readiness',
    experience: 'Platform Experience',
    resources: 'Resources',
    createAccount: 'Create Account',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    security: 'Data Security',
    copyright: '© 2026 PLANORA. All rights reserved.',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
  },
} as const;

/** Same shape as EN, but every leaf is a plain string. */
type DeepStrings<T> = { [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]> };
export type Translations = DeepStrings<typeof EN>;

/** Dot-separated key paths into the dictionary, e.g. 'hero.title'. */
type Paths<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Paths<T[K], `${P}${K}.`>;
}[keyof T & string];
export type TranslationKey = Paths<Translations>;
