import React, { useContext, useRef, useState } from "react";
import { FaPlay, FaPause, FaStepBackward, FaStepForward } from "react-icons/fa";
import MyContext from "../context/Context";

const PlayerBar = () => {
    const { currentSong, playNext, playPrev } = useContext(MyContext);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef(null);

    // Reproduce automáticamente cuando cambia la canción
    React.useEffect(() => {
        if (currentSong && audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.load();
            audioRef.current.play();
            setIsPlaying(true);
        } else {
            setIsPlaying(false);
        }
    }, [currentSong]);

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
        <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white p-2 flex items-center space-x-4 border-t border-gray-700 h-20">
            {/* Info de la canción */}
            <div className="flex items-center space-x-3 flex-1 min-w-0">
                {currentSong && (
                    <>
                        <img
                            src={`http://localhost:3000/${currentSong.album?.image}`}
                            alt={currentSong.name}
                            className="w-12 h-12 object-cover rounded"
                        />
                        <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-semibold truncate">{currentSong.name}</h3>
                            <p className="text-xs text-gray-400 truncate">{currentSong.album?.artist?.name}</p>
                        </div>
                    </>
                )}
            </div>

            {/* Controles centrales */}
            <div className="flex flex-col items-center space-y-1">
                <div className="flex items-center space-x-4">
                    <button className="text-gray-400 hover:text-white transition-colors" onClick={playPrev}>
                        <FaStepBackward size={14} />
                    </button>
                    <button
                        onClick={togglePlay}
                        className="bg-white text-black p-2 rounded-full hover:scale-105 transition-transform"
                    >
                        {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} />}
                    </button>
                    <button className="text-gray-400 hover:text-white transition-colors" onClick={playNext}>
                        <FaStepForward size={14} />
                    </button>
                </div>
                
                {/* Barra de progreso compacta */}
                <div className="flex items-center space-x-2 w-80">
                    <span className="text-xs text-gray-400 w-8">
                        {new Date(currentTime * 1000).toISOString().substr(14, 5)}
                    </span>
                    <input
                        type="range"
                        min="0"
                        max={duration}
                        value={currentTime}
                        onChange={handleSeek}
                        className="flex-1 h-1 bg-gray-600 rounded appearance-none cursor-pointer"
                    />
                    <span className="text-xs text-gray-400 w-8">
                        {new Date(duration * 1000).toISOString().substr(14, 5)}
                    </span>
                </div>
            </div>

            {/* Espacio derecho para volumen u otros controles */}
            <div className="w-32"></div>

            {/* Elemento audio */}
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
