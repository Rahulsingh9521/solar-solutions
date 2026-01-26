import { useQuery } from "@tanstack/react-query";
import { api } from "@/shared/api-routes";
import { projectService } from "@/services/project";

export function useProjects() {
  return useQuery({
    queryKey: [api.projects.list.path],
    queryFn: async () => {
      return await projectService.getAll();
    },
  });
}

export function useProject(id: number) {
  return useQuery({
    queryKey: [api.projects.get.path, id],
    queryFn: async () => {
      const project = await projectService.getById(id);
      // Backend might return null if not found logic handled in service or throws
      // The current service logic actually throws on 404/error or returns data
      return project;
    },
    enabled: !!id,
  });
}
