import { api, apiConfig, buildUrl } from "./api";
import { type Project } from "@/shared/schema";

export const projectService = {
  getAll: async (): Promise<Project[]> => {
    return api.get<Project[]>(apiConfig.projects.list.path);
  },
  
  getById: async (id: number): Promise<Project> => {
    const url = buildUrl(apiConfig.projects.get.path, { id });
    return api.get<Project>(url);
  }
};
