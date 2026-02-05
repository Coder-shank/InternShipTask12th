import Post from "../models/Post.js";

// -------- CREATE POST --------
export const createPost = async (req, res, next) => {
  try {
    const { content } = req.body;
    const media = req.file?.path; // Cloudinary URL

    const post = await Post.create({
      user: req.user.id,
      content,
      media,
    });

    res.status(201).json({ success: true, post });
  } catch (error) {
    next(error);
  }
};

// -------- GET ALL POSTS --------
export const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate("user", "name email").sort({ createdAt: -1 });
    res.status(200).json({ success: true, posts });
  } catch (error) {
    next(error);
  }
};

// -------- LIKE / UNLIKE POST --------
export const likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: "Post not found" });

    const index = post.likes.indexOf(req.user.id);
    if (index === -1) post.likes.push(req.user.id);
    else post.likes.splice(index, 1);

    await post.save();
    res.status(200).json({ success: true, likes: post.likes });
  } catch (error) {
    next(error);
  }
};
