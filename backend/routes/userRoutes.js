import express from "express";
import {
  getUser,
  updateUser,
  followUser,
  unfollowUser,
  searchUsers,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", protect, getUser);
router.put("/update", protect, updateUser);
router.put("/follow/:id", protect, followUser);
router.put("/unfollow/:id", protect, unfollowUser);
router.get("/search", protect, searchUsers);

export default router;
