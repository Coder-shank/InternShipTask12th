import React from "react";

const PostCard = ({ post }) => {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h4>{post.user?.name}</h4>
      <p>{post.content}</p>
    </div>
  );
};

export default PostCard;
