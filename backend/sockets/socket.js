const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    // -------- JOIN USER --------
    socket.on("join", (userId) => {
      socket.join(userId);
      console.log(`User ${userId} joined room`);
    });

    // -------- SEND NOTIFICATION --------
    socket.on("sendNotification", ({ receiverId, data }) => {
      io.to(receiverId).emit("notification", data);
    });

    // -------- CHAT MESSAGE --------
    socket.on("sendMessage", ({ chatId, message }) => {
      io.to(chatId).emit("receiveMessage", message);
    });

    // -------- DISCONNECT --------
    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
};

export default socketHandler;
