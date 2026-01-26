
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { leadsService } from '@/services/admin/leads';

export interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  type: string;
  message: string;
  date: string;
  status: 'new' | 'contacted' | 'completed';
}

interface LeadsState {
  leads: Lead[];
  isLoading: boolean;
  error: string | null;
}

const initialState: LeadsState = {
  leads: [],
  isLoading: false,
  error: null,
};

// Async Thunks
export const fetchLeads = createAsyncThunk(
  'leads/fetchLeads',
  async (_, { rejectWithValue }) => {
    try {
      return await leadsService.getLeads();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateLeadStatus = createAsyncThunk(
  'leads/updateStatus',
  async ({ id, status }: { id: number; status: Lead['status'] }, { rejectWithValue }) => {
    try {
      return await leadsService.updateStatus(id, status);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteLead = createAsyncThunk(
  'leads/deleteLead',
  async (id: number, { rejectWithValue }) => {
    try {
      await leadsService.deleteLead(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchLeads.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.isLoading = false;
        state.leads = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update Status
      .addCase(updateLeadStatus.fulfilled, (state, action) => {
        const index = state.leads.findIndex(l => l.id === action.payload.id);
        if (index !== -1) {
          state.leads[index] = action.payload;
        }
      })
      // Delete
      .addCase(deleteLead.fulfilled, (state, action) => {
        state.leads = state.leads.filter(l => l.id !== action.payload);
      });
  },
});

export default leadsSlice.reducer;

