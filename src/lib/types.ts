export type AccentTheme = "amber" | "indigo" | "cyan" | "emerald" | "rose";

export type ServiceIconName =
  | "Palette"
  | "Code2"
  | "Share2"
  | "Box"
  | "Sparkles";

export interface ServiceProcessStep {
  title: string;
  detail: string;
}

export interface ServiceCategory {
  id: string;
  code: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  whatItIs: string;
  problemsSolved: string[];
  deliverables: string[];
  processSteps: ServiceProcessStep[];
  visualExampleImage: string;
  visualExampleCaption: string;
  accentColor: AccentTheme;
  iconName: ServiceIconName;
}

export type PortfolioCategory =
  | "Branding"
  | "Web Development"
  | "Social Media"
  | "3D Visualization"
  | "Digital Marketing";

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  tools: string[];
  image: string;
  isDemo: boolean;
  featured: boolean;
  year: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  isPlaceholder: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  initials: string;
  accent: AccentTheme;
}

export interface EditableStat {
  id: string;
  label: string;
  value: string;
  note: string;
  isPlaceholder: boolean;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteContent {
  brandName: string;
  brandTagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  companyIntro: string;
  mission: string;
  vision: string;
  approach: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  location: string;
  socialLinks: SocialLink[];
  team: TeamMember[];
  stats: EditableStat[];
}

export type EnquiryStatus = "new" | "in_review" | "replied" | "archived";

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  description: string;
  status: EnquiryStatus;
  emailDelivery: "configured_sent" | "stored_only" | "smtp_failed";
  createdAt: string;
}

export interface CmsDatabase {
  site: SiteContent;
  services: ServiceCategory[];
  portfolio: PortfolioProject[];
  testimonials: TestimonialItem[];
  enquiries: ContactEnquiry[];
}

export type PublicCmsData = Omit<CmsDatabase, "enquiries">;
