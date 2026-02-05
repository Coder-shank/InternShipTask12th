import User from "../models/User.js";

// --------- GET USER BY ID ---------
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// --------- UPDATE USER PROFILE ---------
export const updateUser = async (req, res, next) => {
  try {
    const { name, email, bio } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, bio },
      { new: true, runValidators: true }
    ).select("-password");

    res.status(200).json({ success: true, user: updatedUser });
  } catch (error) {
    next(error);
  }
};

// --------- FOLLOW USER ---------
export const followUser = async (req, res, next) => {
  try {
    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToFollow) return res.status(404).json({ success: false, message: "User not found" });
    if (userToFollow.followers.includes(currentUser._id))
      return res.status(400).json({ success: false, message: "Already following" });

    userToFollow.followers.push(currentUser._id);
    currentUser.following.push(userToFollow._id);

    await userToFollow.save();
    await currentUser.save();

    res.status(200).json({ success: true, message: "User followed" });
  } catch (error) {
    next(error);
  }
};

// --------- UNFOLLOW USER ---------
export const unfollowUser = async (req, res, next) => {
  try {
    const userToUnfollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToUnfollow) return res.status(404).json({ success: false, message: "User not found" });
    if (!userToUnfollow.followers.includes(currentUser._id))
      return res.status(400).json({ success: false, message: "Not following" });

    userToUnfollow.followers.pull(currentUser._id);
    currentUser.following.pull(userToUnfollow._id);

    await userToUnfollow.save();
    await currentUser.save();

    res.status(200).json({ success: true, message: "User unfollowed" });
  } catch (error) {
    next(error);
  }
};

// --------- SEARCH USERS ---------
export const searchUsers = async (req, res, next) => {
  try {
    const { query } = req.query;

    const users = await User.find({
      name: { $regex: query, $options: "i" },
    }).select("-password");

    res.status(200).json({ success: true, users });
  } catch (error) {
    next(error);
  }
};
