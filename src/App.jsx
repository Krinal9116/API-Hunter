import React, { useState } from "react";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  const [editingPost, setEditingPost] = useState(null);

  return (
    <div className="App">
      <h1>Blog Post Manager</h1>
      <PostForm editingPost={editingPost} onSaved={() => setEditingPost(null)} />
      <PostList onEdit={(post) => setEditingPost(post)} />
    </div>
  );
}

export default App;
