// server.js
const express = require('express');
const path = require('path');
const cors = require('cors');  // <--- add this
const app = express();
const PORT = 5000;

app.use(cors());  // <--- allow frontend to talk to backend

// Serve static music files
app.use('/music', express.static(path.join(__dirname, 'music')));

// Sample songs metadata
const songs = [
  { id: 1, title: "Thangapoovey", artist: "Anirudh Ravichander ", fileUrl: "/music/Thangapoovey.mp3" },
  { id: 2, title: "Salambala", artist: "Anirudh Ravichander ", fileUrl: "/music/Salambala.mp3" },
  { id: 3, title: "Powerhouse", artist: "Anirudh Ravichander ", fileUrl: "/music/Powerhouse.mp3" },
  { id: 4, title: "Oorum_Blood", artist: "Sai Abhyankkar ", fileUrl: "/music/Oorum_Blood.mp3" },
  { id: 5, title: "Kaathalenum", artist: "A.R.Rahman ", fileUrl: "/music/Kaathalenum.mp3" }
];

// API route to get all songs
app.get('/api/songs', (req, res) => {
  res.json(songs);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
