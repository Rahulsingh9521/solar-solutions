import { Lead } from "@/store/slices/leadsSlice";

// Mock implementation for Admin Leads (Backend interaction can be added later)
export const leadsService = {
  getLeads: async (): Promise<Lead[]> => {
    // Simulating API call
    const storedLeads = localStorage.getItem("solar_leads");
    if (storedLeads) {
      return JSON.parse(storedLeads);
    }
    return []; // Return empty or default leads if needed
  },

  updateStatus: async (id: number, status: Lead['status']): Promise<Lead> => {
    // Simulating API call
    const storedLeads = localStorage.getItem("solar_leads");
    if (storedLeads) {
      const leads: Lead[] = JSON.parse(storedLeads);
      const index = leads.findIndex(l => l.id === id);
      if (index !== -1) {
        leads[index] = { ...leads[index], status };
        localStorage.setItem("solar_leads", JSON.stringify(leads));
        return leads[index];
      }
    }
    throw new Error("Lead not found");
  },

  deleteLead: async (id: number): Promise<void> => {
    // Simulating API call
    const storedLeads = localStorage.getItem("solar_leads");
    if (storedLeads) {
      let leads: Lead[] = JSON.parse(storedLeads);
      leads = leads.filter(l => l.id !== id);
      localStorage.setItem("solar_leads", JSON.stringify(leads));
    }
  }
};
