export type ViewState = 'HOME' | 'SERVICES' | 'PORTFOLIO' | 'ORDER' | 'CLIENT_AREA' | 'CONTACT';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  priceStart: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export interface OrderFormState {
  serviceType: string;
  projectDescription: string;
  surfaceArea: number;
  budget: string;
}

export interface ProjectStatus {
  id: string;
  name: string;
  status: 'En attente' | 'En cours' | 'Validation' | 'Terminé';
  progress: number;
  lastUpdate: string;
}

export enum AiAdviceStatus {
  IDLE,
  LOADING,
  SUCCESS,
  ERROR
}