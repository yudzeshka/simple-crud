import { IncomingMessage, ServerResponse } from "http";
import { UserRequest } from "../types/user";
import usersService from "../services/usersService";
import { validateUserData } from "../utils/validation";

export class UsersController {
  async getAllUsers(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      const users = usersService.getAllUsers();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(users));
    } catch (error) {
      this.handleError(res, error);
    }
  }

  async getUserById(req: IncomingMessage, res: ServerResponse, id: string) {
    try {
      const user = usersService.getUserById(id);
      if (!user) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "User not found" }));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(user));
    } catch (error: any) {
      if (error.message === "Invalid user ID") {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid user ID" }));
        return;
      } else {
        this.handleError(res, error);
      }
    }
  }

  async createUser(req: IncomingMessage, res: ServerResponse) {
    try {
      const body = await this.parseRequestBody(req);
      const userData: UserRequest = JSON.parse(body);

      const validation = validateUserData(userData);
      if (!validation.isValid) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            message: "Invalid user data",
            errors: validation.errors,
          })
        );
        return;
      }

      const newUser = usersService.createUser(userData);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(newUser));
    } catch (error: any) {
      this.handleError(res, error);
    }
  }

  async updateUser(req: IncomingMessage, res: ServerResponse, id: string) {
    try {
      const body = await this.parseRequestBody(req);
      const userData: UserRequest = JSON.parse(body);

      const Validation = validateUserData(userData);
      if (!Validation.isValid) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            message: "Invalid user data",
            errors: Validation.errors,
          })
        );
        return;
      }

      const updatedUser = usersService.updateUser(id, userData);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(updatedUser));
    } catch (error: any) {
      if (error.message === "Invalid user ID") {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid user ID" }));
      } else if (error.message === "User not found") {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "User not found" }));
      } else {
        this.handleError(res, error);
      }
    }
  }

  async deleteUser(req: IncomingMessage, res: ServerResponse, id: string) {
    try {
      const deleted = usersService.deleteUser(id);
      if (!deleted) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "User not found" }));
        return;
      }
      res.writeHead(204);
      res.end();
    } catch (error: any) {
      if (error.message === "Invalid user ID") {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid user ID" }));
      } else {
        this.handleError(res, error);
      }
    }
  }

  private parseRequestBody(req: IncomingMessage): Promise<string> {
    return new Promise((resolve, reject) => {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString();
      });
      req.on("end", () => {
        resolve(body);
      });
      req.on("error", (error) => {
        reject(error);
      });
    });
  }

  private handleError(res: ServerResponse, error: any): void {
    console.error(error);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Internal server error" }));
  }
}

export default new UsersController();
