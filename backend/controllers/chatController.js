import Chat from "../models/Chat.js";
import Message from "../models/Message.js";

// --------- CREATE OR GET CHAT ---------
export const accessChat = async (req, res, next) => {
  try {
    const { userId } = req.body;

    let chat = await Chat.findOne({
      isGroupChat: false,
      users: { $all: [req.user.id, userId] },
    }).populate("users", "-password");

    if (!chat) {
      chat = await Chat.create({
        chatName: "sender",
        isGroupChat: false,
        users: [req.user.id, userId],
      });

      chat = await Chat.findById(chat._id).populate("users", "-password");
    }

    res.status(200).json(chat);
  } catch (error) {
    next(error);
  }
};

// --------- GET USER CHATS ---------
export const fetchChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ users: { $in: [req.user.id] } })
      .populate("users", "-password")
      .populate("latestMessage")
      .sort({ updatedAt: -1 });

    res.status(200).json(chats);
  } catch (error) {
    next(error);
  }
};

// --------- SEND MESSAGE ---------
export const sendMessage = async (req, res, next) => {
  try {
    const { content, chatId } = req.body;

    if (!content || !chatId) {
      return res.status(400).json({ message: "Invalid data" });
    }

    let newMessage = await Message.create({
      sender: req.user.id,
      content,
      chat: chatId,
    });

    newMessage = await newMessage.populate("sender", "name email");
    newMessage = await newMessage.populate("chat");

    await Chat.findByIdAndUpdate(chatId, { latestMessage: newMessage._id });

    res.status(201).json(newMessage);
  } catch (error) {
    next(error);
  }
};
