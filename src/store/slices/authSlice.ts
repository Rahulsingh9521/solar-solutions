
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authService } from '@/services/auth';
// import { User } from "@/shared/schema";
// Keeping local interface for now as mock data has specific shape (role) which might differ slightly or can be unified.
// Actually, let's unify or export User from here to avoid circular dep if services import from here.
// But services/auth imports User from here. So we keep User definition here.

export interface User {
  id: number;
  username: string; 
  name?: string;
  avatar?: string;
  role: 'admin' | 'user';
}

interface AuthState {
  user: User | null;
  users: User[];
  isLoading: boolean;
  error: string | null;
}

// Mock initial data logic
const getInitialState = (): AuthState => {
  const storedUser = localStorage.getItem("solar_user");
  const storedUsers = localStorage.getItem("solar_users_list");
  
  return {
    user: storedUser ? JSON.parse(storedUser) : null,
    users: storedUsers ? JSON.parse(storedUsers) : [
      { id: 1, username: "admin@solarecotech.com", name: "Admin User", role: "admin" },
      { id: 2, username: "user@example.com", name: "Regular User", role: "user" }
    ],
    isLoading: false,
    error: null,
  };
};

const initialState: AuthState = getInitialState();

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      return await authService.login(email, password);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ email, name, password }: { email: string; name: string; password: string }, { rejectWithValue }) => {
    try {
      return await authService.register(email, name, password);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Keep these for manual updates if needed, or purely internal logic
    updateUserRole: (state, action: PayloadAction<{ id: number; role: 'admin' | 'user' }>) => {
       const updatedUsers = state.users.map(u => 
        u.id === action.payload.id ? { ...u, role: action.payload.role } : u
      );
      state.users = updatedUsers;
      localStorage.setItem("solar_users_list", JSON.stringify(updatedUsers));
      
      if (state.user && state.user.id === action.payload.id) {
        state.user.role = action.payload.role;
        localStorage.setItem("solar_user", JSON.stringify(state.user));
      }
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        localStorage.setItem("solar_user", JSON.stringify(action.payload));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        localStorage.setItem("solar_user", JSON.stringify(action.payload));
        // Add to users list for mock
        state.users.push(action.payload);
        localStorage.setItem("solar_users_list", JSON.stringify(state.users));
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        localStorage.removeItem("solar_user");
      });
  },
});

export const { updateUserRole, clearError } = authSlice.actions;
export default authSlice.reducer;
