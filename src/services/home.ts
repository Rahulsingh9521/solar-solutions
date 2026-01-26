import { api, apiConfig } from "./api";
import { type InsertInquiry, type Inquiry } from "@/shared/schema";

export const homeService = {
  createInquiry: async (data: InsertInquiry): Promise<Inquiry> => {
    return api.post<Inquiry>(apiConfig.inquiries.create.path, data);
  }
};
