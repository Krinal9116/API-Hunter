import React, { useState, useEffect } from "react";
import { createPost, updatePost } from "../services/apiService";

function PostForm({ editingPost, onSaved }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setBody(editingPost.body);
    }
  }, [editingPost]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingPost) {
      await updatePost(editingPost.id, { title, body });
    } else {
      await createPost({ title, body });
    }
    setTitle("");
    setBody("");
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingPost ? "✏️ Edit Post" : "➕ Add Post"}</h2>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <textarea
        placeholder="Enter body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <br />
      <button type="submit">{editingPost ? "Update" : "Add"}</button>
    </form>
  );
}

export default PostForm;
