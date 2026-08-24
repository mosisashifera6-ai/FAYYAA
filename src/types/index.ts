export type LanguageCode = 'en' | 'om' | 'am';

export interface LocalizedText {
  en: string;
  om: string;
  am: string;
}

export type BodySystem = 
  | 'brain' 
  | 'heart' 
  | 'lungs' 
  | 'digestive' 
  | 'liver' 
  | 'kidneys' 
  | 'skin' 
  | 'bones' 
  | 'reproductive' 
  | 'blood'
  | 'eyes'
  | 'ears';

export type CategorySlug = 
  | 'infectious-diseases'
  | 'non-communicable'
  | 'cancers'
  | 'womens-health'
  | 'mens-health'
  | 'child-health'
  | 'adolescent-health'
  | 'mental-health'
  | 'nutrition'
  | 'first-aid';

export interface Category {
  id: string;
  slug: CategorySlug;
  icon: string;
  color: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface Disease {
  id: string;
  slug: string;
  categorySlug: CategorySlug;
  bodySystem: BodySystem;
  severity: 'low' | 'moderate' | 'high' | 'critical';
  isFeatured?: boolean;
  views?: number;
  title: LocalizedText;
  summary: LocalizedText;
  simpleDescription: LocalizedText;
  causes: LocalizedText;
  riskFactors: LocalizedText;
  symptoms: LocalizedText;
  transmission?: LocalizedText;
  diagnosis: LocalizedText;
  treatmentOverview: LocalizedText;
  prevention: LocalizedText;
  complications: LocalizedText;
  emergencySigns: LocalizedText;
  mythsVsFacts: Array<{ myth: LocalizedText; fact: LocalizedText }>;
  faqs: Array<{ question: LocalizedText; answer: LocalizedText }>;
  videoUrl?: string;
  audioUrl?: string;
  animationSlug?: string;
  medicalReviewer: string;
  lastReviewed: string;
  sources: string[];
}

export interface Symptom {
  id: string;
  slug: string;
  bodySystem: BodySystem;
  isEmergency: boolean;
  name: LocalizedText;
  description: LocalizedText;
  simpleDescription: LocalizedText;
  causes: LocalizedText;
  warningSigns: LocalizedText;
  whenToSeekCare: LocalizedText;
  selfCareTips: LocalizedText;
  associatedDiseaseSlugs: string[];
}

export interface NutritionTopic {
  id: string;
  slug: string;
  ethiopianContext: boolean;
  localFoods?: string[];
  title: LocalizedText;
  summary: LocalizedText;
  benefits: LocalizedText;
  guidelines: LocalizedText;
  recommendations: LocalizedText;
  mythsFacts: Array<{ myth: LocalizedText; fact: LocalizedText }>;
}

export interface FirstAidTopic {
  id: string;
  slug: string;
  icon: string;
  isUrgent: boolean;
  title: LocalizedText;
  overview: LocalizedText;
  warningAlert: LocalizedText;
  steps: Array<{ stepNumber: number; title: LocalizedText; description: LocalizedText }>;
  emergencyNotice: LocalizedText;
}

export interface HealthVideo {
  id: string;
  slug: string;
  categorySlug: CategorySlug;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  language: LanguageCode;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  title: LocalizedText;
  description: LocalizedText;
  transcript: LocalizedText;
  medicalReviewer: string;
}

export interface HealthAnimation {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  steps: Array<{
    stepNumber: number;
    title: LocalizedText;
    description: LocalizedText;
    diagramType: string;
  }>;
}

export interface HealthFacility {
  id: string;
  name: string;
  type: 'Hospital' | 'Health Center' | 'Clinic' | 'Pharmacy' | 'Laboratory';
  region: string;
  city: string;
  address: string;
  phone: string;
  emergencyAvailable: boolean;
  services: string[];
  verified: boolean;
}

export interface HealthQuiz {
  id: string;
  slug: string;
  categorySlug: CategorySlug;
  title: LocalizedText;
  description: LocalizedText;
  questions: Array<{
    id: number;
    question: LocalizedText;
    options: Array<{ id: string; text: LocalizedText }>;
    correctOptionId: string;
    explanation: LocalizedText;
  }>;
}
