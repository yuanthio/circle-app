import express from "express";
import routerAuth from "./routes/auth";
import cors from "cors";
import routerThreads from "./routes/threads";
import replyRoutes from "./routes/replies";
import profileRoutes from "./routes/profile";
import followRoutes from "./routes/follows";
import searchRoutes from "./routes/search";
import path from "path";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

export { io };

const PORT = 3000;

app.use("/uploads", express.static("src/uploads"));
app.use(express.json());
app.use(cors());

app.use(
  "/api/v1",
  routerAuth,
  routerThreads,
  replyRoutes,
  profileRoutes,
  followRoutes,
  searchRoutes
);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
