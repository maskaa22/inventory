import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import ordersRoutes from "./src/routes/orders-routes.js";
import productsRoutes from "./src/routes/products-routes.js";
import authRoutes from "./src/routes/auth-routes.js";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/orders", ordersRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/auth", authRoutes);

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: FRONTEND_URL,
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  io.emit("activeSessions", io.of("/").sockets.size);

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);

    io.emit("activeSessions", io.of("/").sockets.size);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
