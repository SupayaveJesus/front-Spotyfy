import React from "react";

const MyContext = React.createContext();

export const MyProvider = ({ children }) => {
    const [currentSong, setCurrentSong] = React.useState(null);
    const [songList, setSongList] = React.useState([]);

    const playSong = (song, list = null) => {
        setCurrentSong(song);
        if (list) setSongList(list);
    };

    const playNext = () => {
        if (!currentSong || songList.length === 0) return;
        const idx = songList.findIndex(s => s.id === currentSong.id);
        if (idx >= 0 && idx < songList.length - 1) {
            setCurrentSong(songList[idx + 1]);
        }
    };

    const playPrev = () => {
        if (!currentSong || songList.length === 0) return;
        const idx = songList.findIndex(s => s.id === currentSong.id);
        if (idx > 0) {
            setCurrentSong(songList[idx - 1]);
        }
    };

    return (
        <MyContext.Provider value={{ currentSong, playSong, songList, playNext, playPrev }}>
            {children}
        </MyContext.Provider>
    );
};

export default MyContext;