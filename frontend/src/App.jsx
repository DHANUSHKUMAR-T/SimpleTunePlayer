import React, { useEffect, useState } from "react";
import SongList from "./components/SongList";
import Player from "./components/Player";

function App() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/songs")
      .then((res) => res.json())
      .then((data) => setSongs(data));
  }, []);

  return (
    <div>
      <h1>🎵 SimpleTunePlayer</h1>
      <SongList songs={songs} onSelect={setCurrentSong} />

      {currentSong && (
        <Player
          currentSong={currentSong}
          songs={songs}
          onNext={() => {
            const index = songs.findIndex((s) => s.id === currentSong.id);
            const nextSong = songs[(index + 1) % songs.length];
            setCurrentSong(nextSong);
          }}
          onPrev={() => {
            const index = songs.findIndex((s) => s.id === currentSong.id);
            const prevSong = songs[(index - 1 + songs.length) % songs.length];
            setCurrentSong(prevSong);
          }}
        />
      )}
    </div>
  );
}

export default App;