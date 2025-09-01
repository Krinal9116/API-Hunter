import React, { useEffect, useState } from "react";
import { getPosts, deletePost } from "../services/apiService";

function PostList({ onEdit }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    const data = await getPosts();
    setPosts(data);
  }

  async function handleDelete(id) {
    await deletePost(id);
    loadPosts();
  }

  return (
    <div>
      <h2>All Posts</h2>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button onClick={() => onEdit(post)}>✏ Edit</button>
            <button onClick={() => handleDelete(post.id)}>🗑 Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default PostList;
