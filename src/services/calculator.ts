import { api, apiConfig } from "./api";
import { type InsertCalculatorLead, type CalculatorLead } from "@/shared/schema";

export const calculatorService = {
  createLead: async (data: InsertCalculatorLead): Promise<CalculatorLead> => {
    return api.post<CalculatorLead>(apiConfig.calculator.create.path, data);
  }
};
