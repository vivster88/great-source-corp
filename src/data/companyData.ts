export const MEDIA_ASSETS = {
  heroOffice: '/src/assets/images/executive_boardroom_1798701859824.jpg',
  makatiSkyline: '/src/assets/images/hero_makati_corporate_1798701859524.jpg',
} as const;

export const COMPANY_CONTACT = {
  name: 'Greatsource Corporation',
  tagline: 'A collections partner you can trust.',
  addressLine1: '2546 A. Bonifacio St., Bangkal',
  addressLine2: 'Makati City, Philippines',
  fullAddress: '2546 A. Bonifacio St., Bangkal, Makati City, Philippines',
  landline: '(02) 8887-7478',
  mobile: '0998 596 8497',
  email: 'admin@greatsourcecorp.com',
  affiliation: 'Philippine Association of Collection Agencies, Inc. (PACAI)',
} as const;

export const HERO_PILLARS = [
  'Professional service',
  'Respectful communication',
  'Lasting client relationships',
] as const;

export interface AwardEntry {
  year: string;
  period?: string;
  organization: string;
  title: string;
  note?: string;
}

export const RECOGNITION_AWARDS: AwardEntry[] = [
  {
    year: '2026',
    period: '2nd quarter',
    organization: 'PSBank',
    title: '2nd Place Top Write Off Agency',
    note: 'Recognition for the stated quarter.',
  },
  {
    year: '2020',
    period: 'March 2',
    organization: 'CCAP',
    title: 'Platinum Awardee',
    note: 'Vendor Appreciation Day',
  },
  {
    year: '2020',
    period: 'February 7',
    organization: 'Pag-IBIG',
    title: 'Top 2 Outstanding Performance and Contribution',
  },
  {
    year: '2017',
    organization: 'Maybank',
    title: 'CBL Collections Elite Awards',
  },
];

export const CLIENT_ORGANIZATIONS = [
  'Metrobank',
  'PSBank',
  'PNB',
  'RCBC',
  'Security Bank',
  'Maybank',
  'BDO',
  'HSBC',
] as const;

export interface ServiceTabItem {
  id: 'amicable' | 'legal';
  number: string;
  tabLabel: string;
  inquiryOption: string;
  leadStatement: string;
  description: string;
  points: string[];
  ctaLabel: string;
}

export const SERVICE_TABS: ServiceTabItem[] = [
  {
    id: 'amicable',
    number: '01',
    tabLabel: 'Amicable collection',
    inquiryOption: 'Amicable collection',
    leadStatement: 'A conversation before escalation.',
    description:
      'Our extrajudicial collection service focuses on communication and negotiation to pursue an amicable resolution, with the aim of avoiding court proceedings where possible.',
    points: [
      'Account assessment',
      'Collection calls and email contact',
      'Negotiation and account follow-up',
      'Written and phone reminders',
    ],
    ctaLabel: 'Discuss amicable collection',
  },
  {
    id: 'legal',
    number: '02',
    tabLabel: 'Legal collection',
    inquiryOption: 'Legal collection',
    leadStatement: 'Structured escalation when needed.',
    description:
      'When accounts cannot be resolved through amicable outreach, our legal collection process coordinates formal demand, documentation, and lawful court action with client approval.',
    points: [
      'Formal demand preparation',
      'Pre-litigation document review',
      'Counsel and court filing coordination',
      'Case tracking and writ enforcement',
    ],
    ctaLabel: 'Discuss legal collection',
  },
];

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export const MEASURED_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Understand the account',
    description: 'Assess the account and clarify your collection requirements.',
  },
  {
    number: '02',
    title: 'Make contact',
    description: 'Initiate collection calls or email communication with a professional tone.',
  },
  {
    number: '03',
    title: 'Discuss a resolution',
    description: 'Use negotiation and follow-up to work toward an appropriate next step.',
  },
  {
    number: '04',
    title: 'Review the next move',
    description: 'Consider further follow-up, field activity or referral when appropriate.',
  },
];

export const FEATURED_ROLE = {
  title: 'Remediation Specialist / Telecollector',
  intro:
    'Interested in collection and account recovery? Start a conversation with Greatsource about joining the team.',
  workOverview:
    'Account conversations are at the heart of collection work. Clear communication, thoughtful follow-up and a respectful approach help move those conversations forward.',
  highlights: [
    'Professional account communication',
    'Recovery and remediation conversations',
    'Respectful follow-up',
    'Careful attention to account information',
  ],
  disclaimer:
    'Contact the hiring team to confirm the role’s responsibilities, qualifications, work location, schedule and compensation.',
} as const;

export const CAREER_ROLE_OPTIONS = [
  'Remediation Specialist',
  'Telecollector',
  'MIS / Operations Staff',
  'Legal & Recovery Coordinator',
  'General Application',
] as const;

export const INQUIRY_TOPIC_OPTIONS = [
  'General business enquiry',
  'Amicable collection',
  'Legal collection',
  'Collaboration / Partnership',
] as const;
