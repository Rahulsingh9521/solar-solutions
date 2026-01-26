import { User } from "@/store/slices/authSlice";

// Mock implementation as requested to maintain current functionality
export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    // Simulating API latency
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockAdmin: User = { id: 1, username: "admin@solarecotech.com", name: "Admin User", role: "admin" };
    const mockUser: User = { id: 2, username: "user@example.com", name: "Regular User", role: "user" };

    if (email === mockAdmin.username && password === "admin123") {
      return mockAdmin;
    } else if (email === mockUser.username && password === "user123") {
      return mockUser;
    } 
    
    // validation demo
    if (email === mockAdmin.username) {
        throw new Error("Invalid credentials");
    }

    // Generic login for demo
    return { id: Date.now(), username: email, name: email.split('@')[0], role: "user" };
  },

  register: async (email: string, name: string, password: string): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { id: Date.now(), username: email, name: name, role: "user" };
  },

  logout: async (): Promise<void> => {
    // No-op for stateless auth
    return Promise.resolve();
  }
};
