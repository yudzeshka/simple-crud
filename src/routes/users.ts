import { IncomingMessage, ServerResponse } from "http";
import usersController from "../controllers/usersController";

export const usersRoutes = (req: IncomingMessage, res: ServerResponse) => {
  const { method, url } = req;
  const urlParts = url?.split("/") || [];

  if (method === "GET" && url === "/api/users") {
    usersController.getAllUsers(req, res);
    return;
  }

  if (
    method === "GET" &&
    urlParts.length === 4 &&
    urlParts[1] === "api" &&
    urlParts[2] === "users"
  ) {
    const userId = urlParts[3];
    usersController.getUserById(req, res, userId);
    return;
  }

  if (method === "POST" && url === "/api/users") {
    usersController.createUser(req, res);
    return;
  }

  if (
    method === "PUT" &&
    urlParts.length === 4 &&
    urlParts[1] === "api" &&
    urlParts[2] === "users"
  ) {
    const userId = urlParts[3];
    usersController.updateUser(req, res, userId);
    return;
  }

  if (
    method === "DELETE" &&
    urlParts.length === 4 &&
    urlParts[1] === "api" &&
    urlParts[2] === "users"
  ) {
    const userId = urlParts[3];
    usersController.deleteUser(req, res, userId);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Endpoint not found" }));
};
