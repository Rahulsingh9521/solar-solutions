export interface DashboardStats {
  totalLeads: number;
  activeProjects: number;
  conversionRate: number;
  revenue: string;
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    // Simulating API call
    return {
      totalLeads: 124,
      activeProjects: 12,
      conversionRate: 15.5,
      revenue: "₹2.4 Cr"
    };
  }
};
