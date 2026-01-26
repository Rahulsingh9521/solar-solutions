import { InsertInquiry, InsertCalculatorLead, Inquiry, CalculatorLead, Project } from './schema';

export const errorSchemas = {
  validation: {
    message: "Validation Error",
  },
  notFound: {
    message: "Not Found",
  },
  internal: {
    message: "Internal Server Error",
  },
};

export const api = {
  inquiries: {
    create: {
      method: 'POST' as const,
      path: '/api/inquiries',
    },
  },
  calculator: {
    create: {
      method: 'POST' as const,
      path: '/api/calculator-leads',
    },
  },
  projects: {
    list: {
      method: 'GET' as const,
      path: '/api/projects',
    },
    get: {
      method: 'GET' as const,
      path: '/api/projects/:id',
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type InquiryInput = InsertInquiry;
export type CalculatorLeadInput = InsertCalculatorLead;
export type ProjectResponse = Project;

