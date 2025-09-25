import React, { useEffect, useState, useContext } from 'react';
import axios from "axios";
import ListHorinzontal from "../components/ListHorinzontal";
import MyContext from '../context/Context';
import TabsHeader from '../components/TabsHeader';
import { FaPlay, FaPause, FaHeart } from 'react-icons/fa';

const Home = () => {
    const [genres, setGenres] = useState([]);
    const [artists, setArtists] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [songs, setSongs] = useState([]);
    const { playSong } = useContext(MyContext);
    const [activeTab, setActiveTab] = useState('genres');

    useEffect(() => {
        fetchGenres();
        fetchArtists();
        fetchAlbums();
        fetchSongs();
    }, []);
   
    const fetchGenres = async () => {
        try {
            const response = await axios.get("http://localhost:3000/genres");
            setGenres(response.data);
        } catch (error) {
            console.error("Error fetching genres:", error);
        }

    };
    const fetchArtists = async () => {
        try {
            const response = await axios.get("http://localhost:3000/artists");
            setArtists(response.data);
        } catch (error) {
            console.error("Error fetching artists:", error);
        }

    };
    const fetchAlbums = async () => {
        try {
            const response = await axios.get("http://localhost:3000/albums");
            setAlbums(response.data);
        } catch (error) {
            console.error("Error fetching albums:", error);
        }

    };
    const fetchSongs = async () => {
        try {
            const response = await axios.get("http://localhost:3000/songs");
            setSongs(response.data);
        } catch (error) {
            console.error("Error fetching songs:", error);
        }

    };
    return (
        <div className="min-h-screen text-white p-6">
            <TabsHeader activeTab={activeTab} onTabChange={setActiveTab} />
            
            {activeTab === 'genres' && (
                <div className="space-y-6">
                    <ListHorinzontal
                        items={genres}
                        getName={(item) => item.name}
                        getImage={(item) => item.image}
                        getLink={(item) => `/genre/${item.id}`}
                    />
                </div>
            )}
            
            {activeTab === 'artists' && (
                <div className="space-y-6">
                    <ListHorinzontal
                        items={artists}
                        getName={(item) => item.name}
                        getImage={(item) => item.image}
                        getLink={(item) => `/artist/${item.id}`}
                    />
                </div>
            )}
            
            {activeTab === 'albums' && (
                <div className="space-y-6">
                    <ListHorinzontal
                        items={albums}
                        getName={(item) => item.name}
                        getImage={(item) => item.image}
                        getLink={(item) => `/album/${item.id}`}
                    />
                </div>
            )}
            
            {activeTab === 'songs' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {songs.map((song) => (
                            <div
                                key={song.id}
                                className="bg-secondary rounded-lg shadow-lg p-4 hover:bg-tertiary transition-colors cursor-pointer"
                            >
                                <h2 className="text-lg font-semibold">{song.name}</h2>
                                <div className="flex items-center space-x-2 mt-2">
                                    <button
                                        onClick={() =>
                                            playSong({
                                                id: song.id,
                                                name: song.name,
                                                file: song.file,
                                                album: {
                                                    image: song.album?.image || '/song-placeholder.png',
                                                    name: song.album?.name || 'Desconocido',
                                                    artist: {
                                                        name: song.album?.artist?.name || 'Artista desconocido'
                                                    }
                                                }
                                            })
                                        }
                                        className="bg-green-500 hover:bg-green-400 text-black p-2 rounded-full transition-colors"
                                    >
                                        <FaPlay size={12} />
                                    </button>
                                   
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;