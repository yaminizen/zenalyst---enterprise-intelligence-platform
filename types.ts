
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Integration {
  name: string;
  logo: string;
  category: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export enum AppState {
  LANDING = 'LANDING',
  DEMO = 'DEMO',
  INTEGRATIONS = 'INTEGRATIONS',
  TECHNOLOGY = 'TECHNOLOGY',
  INDUSTRY_SOLUTIONS = 'INDUSTRY_SOLUTIONS',
  REAL_ESTATE_INFRA = 'REAL_ESTATE_INFRA',
  RETAIL = 'RETAIL',
  MANUFACTURING = 'MANUFACTURING',
  BANKING = 'BANKING',
  INSURANCE = 'INSURANCE',
  TECH_COMPANIES = 'TECH_COMPANIES',
  LOGISTICS = 'LOGISTICS',
  ENERGY = 'ENERGY',
  CONTACT = 'CONTACT',
  PARTNERS = 'PARTNERS'
}
