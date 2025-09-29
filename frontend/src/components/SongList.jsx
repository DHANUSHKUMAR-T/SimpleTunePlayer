import React from "react";

function SongList({ songs, onSelect }) {
  return (
    <div>
      <h2>Song List</h2>
      <ul>
        {songs.map((song) => (
          <li key={song.id}>
            {song.title} - {song.artist}
            <button onClick={() => onSelect(song)}>Play</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SongList;
