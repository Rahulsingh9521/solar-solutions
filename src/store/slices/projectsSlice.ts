import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { adminProjectsService } from '@/services/admin/projects';
import { projectService } from '@/services/project';

// Re-export Schema from shared for usage in components if needed, or define UI specific shape
// For now matching the shared schema
import { Project } from "@/shared/schema";

export type { Project };

interface ProjectsState {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ProjectsState = {
  projects: [],
  isLoading: false,
  error: null,
};

// Async Thunks
export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (_, { rejectWithValue }) => {
    try {
      // Use public service for fetching list (or admin if different)
      // For now assuming same list
      return await projectService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const addProject = createAsyncThunk(
  'projects/addProject',
  async (project: Omit<Project, "id">, { rejectWithValue }) => {
    try {
      return await adminProjectsService.create(project);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProject = createAsyncThunk(
  'projects/updateProject',
  async (project: Project, { rejectWithValue }) => {
    try {
      return await adminProjectsService.update(project);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteProject = createAsyncThunk(
  'projects/deleteProject',
  async (id: number, { rejectWithValue }) => {
    try {
      await adminProjectsService.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchProjects.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Add
      .addCase(addProject.fulfilled, (state, action) => {
        state.projects.unshift(action.payload);
      })
      // Update
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.projects.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.projects[index] = action.payload;
        }
      })
      // Delete
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter(p => p.id !== action.payload);
      });
  },
});

export default projectsSlice.reducer;

