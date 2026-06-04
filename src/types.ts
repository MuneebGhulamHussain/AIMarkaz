export interface BotPackage {
  id: string;
  name: string;
  badge: string;
  description: string;
  features: string[];
  prices: {
    basic: number;
    standard: number;
    premium: number;
  };
  supportedPlatforms: string[];
  exampleUseCases: string[];
  iconName: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;
  detailedDescription: string;
  keyBenefits: string[];
  useCaseDescription: string;
  platforms: string[];
  features: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface IntegrationPlatform {
  id: string;
  name: string;
  description: string;
  colorClass: string;
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
}
