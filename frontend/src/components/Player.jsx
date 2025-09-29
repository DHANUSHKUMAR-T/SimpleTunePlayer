import React, { useEffect, useRef, useState } from "react";

function Player({ currentSong, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (!audioRef.current) return; // ✅ prevent null errors

    if (currentSong && isPlaying) {
      audioRef.current.play().catch((err) => {
        console.log("Playback error:", err);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [currentSong, isPlaying]);

  // Auto play when song changes
  useEffect(() => {
    if (currentSong) {
      setIsPlaying(true);
    }
  }, [currentSong]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const percent =
      (audioRef.current.currentTime / audioRef.current.duration) * 100;
    setProgress(percent || 0);
  };

  const handleSeek = (e) => {
    if (!audioRef.current) return;
    const newTime =
      (e.target.value / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(e.target.value);
  };

  const handleVolume = (e) => {
    if (!audioRef.current) return;
    const vol = e.target.value;
    setVolume(vol);
    audioRef.current.volume = vol;
  };

  return (
    <div style={{ marginTop: "20px", padding: "10px", border: "1px solid #ccc", borderRadius: "8px" }}>
      {currentSong ? (
        <>
          <h3>{currentSong.title} - {currentSong.artist}</h3>
          <audio
            ref={audioRef}
            src={`http://localhost:5000${currentSong.fileUrl}`}
            onTimeUpdate={handleTimeUpdate}
            onEnded={onNext} // auto play next song
          />
          {/* Progress bar */}
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            style={{ width: "100%" }}
          />
          {/* Controls */}
          <div style={{ marginTop: "10px" }}>
            <button onClick={onPrev}>⏮ Prev</button>
            <button onClick={togglePlay}>
              {isPlaying ? "⏸ Pause" : "▶ Play"}
            </button>
            <button onClick={onNext}>⏭ Next</button>
          </div>
          {/* Volume */}
          <div style={{ marginTop: "10px" }}>
            <label>🔊 Volume</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolume}
            />
          </div>
        </>
      ) : (
        <p>Select a song to play</p>
      )}
    </div>
  );
}

export default Player;
