import dotenv from "dotenv";
import { createServer } from "http";
import { requestHandler } from "./app";

dotenv.config();

const PORT = process.env.PORT || 4000;

const server = createServer(requestHandler);

server.listen(PORT, () => {
  console.log(
    `Server is running on port ${PORT} in ${process.env.NODE_ENV} mode`
  );
});

server.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EADDRINUSE") {
    console.log(`Port ${PORT} is already in use`);
  } else {
    console.log(`Server error: ${error}`);
  }
  process.exit(1);
});

process.on("SIGINT", () => {
  server.close(() => {
    console.log("Server is shutting down");
    process.exit(0);
  });
});

export default server;
