import React, { useContext, useRef, useState } from "react";
import { FaPlay, FaPause, FaStepBackward, FaStepForward } from "react-icons/fa";
import MyContext from "../context/Context";

const PlayerBar = () => {
    const { currentSong } = useContext(MyContext);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef(null);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleTimeUpdate = () => {
        setCurrentTime(audioRef.current.currentTime);
    };

    const handleLoadedMetadata = () => {
        setDuration(audioRef.current.duration);
    };

    const handleSeek = (e) => {
        const seekTime = e.target.value;
        audioRef.current.currentTime = seekTime;
        setCurrentTime(seekTime);
    };

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white p-4 flex flex-col space-y-2">
            {/* info de la cancion */}
            <div className="flex items-center space-x-4">
                {currentSong && (
                    <>
                        <img
                            src={`http://localhost:3000/${currentSong.album?.image}`}
                            alt={currentSong.name}
                            className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                            <h3 className="text-sm font-semibold">{currentSong.name}</h3>
                            <p className="text-xs text-zinc-400">{currentSong.album?.artist?.name}</p>
                        </div>
                    </>
                )}
            </div>

            {/* controles de reproduccion */}
            <div className="flex items-center justify-center space-x-4">
                <button className="text-white/70 hover:text-white">
                    <FaStepBackward size={16} />
                </button>
                <button
                    onClick={togglePlay}
                    className="bg-white text-black p-3 rounded-full hover:scale-105 transition-transform"
                >
                    {isPlaying ? <FaPause size={16} /> : <FaPlay size={16} />}
                </button>
                <button className="text-white/70 hover:text-white">
                    <FaStepForward size={16} />
                </button>
            </div>

            {/* barra de progreso */}
            <div className="flex items-center space-x-4">
                <span className="text-xs text-zinc-400">
                    {new Date(currentTime * 1000).toISOString().substr(14, 5)}
                </span>
                <input
                    type="range"
                    min="0"
                    max={duration}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1 bg-gray-600 rounded appearance-none cursor-pointer"
                />
                <span className="text-xs text-zinc-400">
                    {new Date(duration * 1000).toISOString().substr(14, 5)}
                </span>
            </div>

            {/* elemento audio */}
            <audio
                ref={audioRef}
                src={currentSong ? `http://localhost:3000/${currentSong.file}` : ""}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
            />
        </div>
    );
};

export default PlayerBar;
