export interface InsertInquiry {
  name: string;
  email: string;
  phone: string;
  message?: string | null;
  type: string;
}

export interface InsertCalculatorLead {
  monthlyBill: number;
  roofArea?: number | null;
  location?: string | null;
  recommendedSize?: string | null;
  estimatedSavings?: string | null;
  name: string;
  phone: string;
  email: string;
}

export interface InsertProject {
  title: string;
  imageUrl: string;
  capacity: string;
  location: string;
  clientType: string;
  description: string;
  savings?: string | null;
  mediaType?: string | null;
}

export interface Inquiry extends InsertInquiry {
  id: number;
  createdAt?: string | Date | null;
}

export interface CalculatorLead extends InsertCalculatorLead {
  id: number;
  createdAt?: string | Date | null;
}

export interface Project extends InsertProject {
  id: number;
}

