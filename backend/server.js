import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import socketHandler from "./sockets/socket.js";

dotenv.config();

// --------- DATABASE CONNECT ---------
connectDB();

// --------- SERVER SETUP ---------
const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// --------- SOCKET.IO SETUP ---------
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST"],
    credentials: true,
  },
});

socketHandler(io); // Socket events handle karne ke liye separate file

// --------- START SERVER ---------
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});