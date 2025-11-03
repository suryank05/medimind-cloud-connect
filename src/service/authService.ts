export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: "customer" | "admin";
}

class AuthService {
  async login(email: string, password: string): Promise<User> {
    try {
      // TODO: Implement with Lovable Cloud authentication
      // This is mock implementation
      const user: User = {
        id: "1",
        email,
        name: "User",
        role: "customer",
      };
      return user;
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }

  async signup(email: string, password: string, name: string): Promise<User> {
    try {
      // TODO: Implement with Lovable Cloud authentication
      const user: User = {
        id: Date.now().toString(),
        email,
        name,
        role: "customer",
      };
      return user;
    } catch (error) {
      console.error("Signup error:", error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      // TODO: Implement with Lovable Cloud authentication
      localStorage.removeItem("user");
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      // TODO: Implement with Lovable Cloud authentication
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error("Error fetching current user:", error);
      return null;
    }
  }

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    try {
      // TODO: Implement with Lovable Cloud database
      const currentUser = await this.getCurrentUser();
      if (!currentUser) {
        throw new Error("User not found");
      }
      
      const updatedUser = { ...currentUser, ...data };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    }
  }
}

export const authService = new AuthService();
