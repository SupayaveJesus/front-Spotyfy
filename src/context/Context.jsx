import React from "react";

const MyContext = React.createContext();

export const MyProvider = ({ children }) => {
    const [currentSong, setCurrentSong] = React.useState(null);

    const playSong = (song) => {
        setCurrentSong(song);
    };
    
    return (
        <MyContext.Provider value={{ currentSong, playSong }}>
            {children}
        </MyContext.Provider>
    );
};

export default MyContext;