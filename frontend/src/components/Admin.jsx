import React, { useState } from "react";

function Admin() {
  const [title, setTitle] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newSong = { title, fileUrl, imageUrl };

    await fetch("http://localhost:5000/api/songs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSong),
    });

    alert("✅ Song added!");
    setTitle("");
    setFileUrl("");
    setImageUrl("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>➕ Add New Song</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Song Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Song URL"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <br />
        <button type="submit">Add Song</button>
      </form>
    </div>
  );
}

export default Admin;
