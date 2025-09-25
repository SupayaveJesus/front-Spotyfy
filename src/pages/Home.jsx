import React, { useEffect, useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import axios from "axios";
import ListHorinzontal from "../components/ListHorinzontal";
import MyContext from '../context/Context';
import TabsHeader from '../components/TabsHeader';
import { FaPlay, FaPause, FaHeart } from 'react-icons/fa';

const Home = () => {
    const location = useLocation();
    const [genres, setGenres] = useState([]);
    const [artists, setArtists] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [songs, setSongs] = useState([]);
    const { playSong } = useContext(MyContext);
    const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'genres');

    useEffect(() => {
        fetchGenres();
        fetchArtists();
        fetchAlbums();
        fetchSongs();
    }, []);

    // Actualizar tab cuando llegue desde sidebar
    useEffect(() => {
        if (location.state?.activeTab) {
            setActiveTab(location.state.activeTab);
        }
    }, [location.state]);
   
    const fetchGenres = async () => {
        try {
            const response = await axios.get("http://localhost:3000/genres");
            console.log('Géneros obtenidos:', response.data);
            setGenres(response.data);
        } catch (error) {
            console.error("Error fetching genres:", error);
        }
    };
    
    const fetchArtists = async () => {
        try {
            const response = await axios.get("http://localhost:3000/artists");
            console.log('Artistas obtenidos:', response.data);
            setArtists(response.data);
        } catch (error) {
            console.error("Error fetching artists:", error);
        }
    };
    
    const fetchAlbums = async () => {
        try {
            const response = await axios.get("http://localhost:3000/albums");
            console.log('Álbumes obtenidos:', response.data);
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
                        getLink={(item) => `/genres/${item.id}`}
                    />
                </div>
            )}
            
            {activeTab === 'artists' && (
                <div className="space-y-6">
                    <ListHorinzontal
                        items={artists}
                        getName={(item) => item.name}
                        getImage={(item) => item.image}
                        getLink={(item) => `/artists/${item.id}`}
                    />
                </div>
            )}
            
            {activeTab === 'albums' && (
                <div className="space-y-6">
                    <ListHorinzontal
                        items={albums}
                        getName={(item) => item.name}
                        getImage={(item) => item.image}
                        getLink={(item) => `/albums/${item.id}`}
                    />
                </div>
            )}
            
            {activeTab === 'songs' && (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {songs.map((song) => (
                            <div
                                key={song.id}
                                className="bg-gray-800 rounded-lg shadow-lg p-4 hover:bg-gray-700 transition-all cursor-pointer group border border-gray-700"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="relative">
                                        <img
                                            src={song.album?.image ? `http://localhost:3000/${song.album.image}` : '/song-placeholder.png'}
                                            alt={song.album?.name}
                                            className="w-12 h-12 object-cover rounded-md"
                                        />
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
                                            className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all rounded-md"
                                        >
                                            <FaPlay size={16} />
                                        </button>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-white font-medium truncate">{song.name}</h3>
                                        <p className="text-gray-400 text-sm truncate">
                                            {song.album?.artist?.name || 'Artista desconocido'}
                                        </p>
                                    </div>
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