import React, { useState, useContext } from 'react';
import axios from 'axios';
import { FaSearch, FaPlay } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import GeneralCard from '../components/GeneralCard';
import MyContext from '../context/Context';

const Search = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({
        genres: [],
        artists: [],
        albums: [],
        songs: []
    });
    const [loading, setLoading] = useState(false);
    const [searchPerformed, setSearchPerformed] = useState(false);
    const { playSong } = useContext(MyContext);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setSearchPerformed(true);

        try {
            const [genresRes, artistsRes, albumsRes, songsRes] = await Promise.all([
                axios.get(`http://localhost:3000/genres?search=${encodeURIComponent(query)}`),
                axios.get(`http://localhost:3000/artists?search=${encodeURIComponent(query)}`),
                axios.get(`http://localhost:3000/albums?search=${encodeURIComponent(query)}`),
                axios.get(`http://localhost:3000/songs?search=${encodeURIComponent(query)}`)
            ]);

            setResults({
                genres: genresRes.data,
                artists: artistsRes.data,
                albums: albumsRes.data,
                songs: songsRes.data
            });
        } catch (error) {
            console.error('Error searching:', error);
            // Fallback: buscar en los datos que ya tenemos
            try {
                const [genresRes, artistsRes, albumsRes, songsRes] = await Promise.all([
                    axios.get('http://localhost:3000/genres'),
                    axios.get('http://localhost:3000/artists'),
                    axios.get('http://localhost:3000/albums'),
                    axios.get('http://localhost:3000/songs')
                ]);

                const queryLower = query.toLowerCase();
                setResults({
                    genres: genresRes.data.filter(item => item.name?.toLowerCase().includes(queryLower)),
                    artists: artistsRes.data.filter(item => item.name?.toLowerCase().includes(queryLower)),
                    albums: albumsRes.data.filter(item => item.name?.toLowerCase().includes(queryLower)),
                    songs: songsRes.data.filter(item => item.name?.toLowerCase().includes(queryLower))
                });
            } catch (fallbackError) {
                console.error('Fallback search failed:', fallbackError);
                alert('Error al realizar la búsqueda');
            }
        } finally {
            setLoading(false);
        }
    };

    const hasResults = results.genres.length > 0 || results.artists.length > 0 || 
                      results.albums.length > 0 || results.songs.length > 0;

    return (
        <div className="min-h-screen text-white p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-center">Buscar Música</h1>
                
                {/* Search Form */}
                <form onSubmit={handleSearch} className="mb-8">
                    <div className="relative max-w-2xl mx-auto">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar artistas, álbumes, canciones, géneros..."
                            className="w-full p-4 pl-12 bg-gray-800 text-white border border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder-gray-400"
                        />
                        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <button
                            type="submit"
                            disabled={loading || !query.trim()}
                            className={`absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 rounded-full font-semibold transition-colors ${
                                loading || !query.trim()
                                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                    : 'bg-slate-600 text-white hover:bg-slate-500'
                            }`}
                        >
                            {loading ? 'Buscando...' : 'Buscar'}
                        </button>
                    </div>
                </form>

                {/* Loading State */}
                {loading && (
                    <div className="text-center py-8">
                        <div className="text-gray-400 text-lg">Buscando...</div>
                    </div>
                )}

                {/* No Results */}
                {searchPerformed && !loading && !hasResults && (
                    <div className="text-center py-8">
                        <FaSearch className="text-6xl text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg mb-2">No se encontraron resultados para "{query}"</p>
                        <p className="text-gray-500 text-sm">Intenta con otros términos de búsqueda</p>
                    </div>
                )}

                {/* Results */}
                {searchPerformed && !loading && hasResults && (
                    <div className="space-y-8">
                        {/* Genres */}
                        {results.genres.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-4 text-gray-300">Géneros</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {results.genres.map((genre) => (
                                        <Link key={genre.id} to={`/genres/${genre.id}`}>
                                            <GeneralCard
                                                image={genre.image}
                                                name={genre.name}
                                                subtitle="Género"
                                            />
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Artists */}
                        {results.artists.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-4 text-gray-300">Artistas</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {results.artists.map((artist) => (
                                        <Link key={artist.id} to={`/artists/${artist.id}`}>
                                            <GeneralCard
                                                image={artist.image}
                                                name={artist.name}
                                                subtitle="Artista"
                                            />
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Albums */}
                        {results.albums.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-4 text-gray-300">Álbumes</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {results.albums.map((album) => (
                                        <Link key={album.id} to={`/albums/${album.id}`}>
                                            <GeneralCard
                                                image={album.image}
                                                name={album.name}
                                                subtitle={album.artist?.name || 'Álbum'}
                                            />
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Songs */}
                        {results.songs.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold mb-4 text-gray-300">Canciones</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                    {results.songs.map((song) => (
                                        <div
                                            key={song.id}
                                            className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:bg-gray-700 transition-colors"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-white">{song.name}</h3>
                                                    <p className="text-sm text-gray-400">
                                                        {song.album?.artist?.name || 'Artista desconocido'} • {song.album?.name || 'Álbum desconocido'}
                                                    </p>
                                                </div>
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
                                                    className="bg-slate-600 hover:bg-slate-500 text-white p-3 rounded-full transition-colors ml-4"
                                                >
                                                    <FaPlay size={12} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}

                {/* Initial State */}
                {!searchPerformed && !loading && (
                    <div className="text-center py-12">
                        <FaSearch className="text-6xl text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg mb-2">¿Qué quieres escuchar?</p>
                        <p className="text-gray-500 text-sm">Busca tu música favorita por artista, álbum, canción o género</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Search;