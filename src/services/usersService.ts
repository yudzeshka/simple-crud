import { User, UserRequest } from "../types/user";
import { generateUUID, isValidUUID } from "../utils/validation";

class UsersService {
  private users: Map<string, User> = new Map();

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  getUserById(id: string): User | undefined {
    if (!isValidUUID(id)) {
      throw new Error("Invalid user ID");
    }
    return this.users.get(id);
  }

  createUser(userData: UserRequest): User {
    const id = generateUUID();
    const newUser: User = {
      id,
      ...userData,
    };
    this.users.set(id, newUser);
    return newUser;
  }

  updateUser(id: string, userData: UserRequest): User {
    if (!isValidUUID(id)) {
      throw new Error("Invalid user ID");
    }
    const existingUser = this.users.get(id);
    if (!existingUser) {
      throw new Error("User not found");
    }
    const updatedUser: User = {
      id,
      ...userData,
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  deleteUser(id: string): boolean {
    if (!isValidUUID(id)) {
      throw new Error("Invalid user ID");
    }
    return this.users.delete(id);
  }
}

export default new UsersService();
