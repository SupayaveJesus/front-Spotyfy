import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { FaPlay } from "react-icons/fa";
import MyContext from '../context/Context';
import { useNavigate } from 'react-router-dom';

const ArtistDetail = () => {
    const [showForm, setShowForm] = useState(false);
    const [newAlbumName, setNewAlbumName] = useState("");
    const [newAlbumImage, setNewAlbumImage] = useState(null);
    const [adding, setAdding] = useState(false);

    const handleAddAlbum = async (e) => {
        e.preventDefault();
        if (!newAlbumName || !newAlbumImage) return alert("Completa todos los campos");
        setAdding(true);
        try {
            const data = new FormData();
            data.append('name', newAlbumName);
            data.append('image', newAlbumImage);
            data.append('artistId', artist.id);
            await axios.post(`http://localhost:3000/albums`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            setNewAlbumName("");
            setNewAlbumImage(null);
            setShowForm(false);
            fetchArtistDetail();
            alert("Álbum añadido");
        } catch {
            alert("Error al añadir álbum");
        }
        setAdding(false);
    };
    const { id } = useParams();
    const navigate = useNavigate();
    const [artist, setArtist] = useState(null);
    const { playSong } = useContext(MyContext); 

    useEffect(() => {
        fetchArtistDetail();
    }, [id]);

    const fetchArtistDetail = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/artists/${id}`);
            setArtist(response.data);
        } catch (error) {
            console.error("Error fetching artist details:", error);
        }
    };

    if (!artist) {
        return <div className="min-h-screen text-white p-6">Cargando...</div>;
    }

    return (
        <div className="min-h-screen flex text-white">
            {/* Botón para mostrar el formulario de añadir álbum */}
            <div className="absolute top-8 right-8">
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition-colors"
                >
                    Añadir Álbum
                </button>
            </div>

            {/* Formulario para añadir álbum */}
            {showForm && (
                <form className="absolute top-20 right-8 bg-gray-800 p-6 rounded-lg shadow-lg w-80 z-10" onSubmit={handleAddAlbum}>
                    <h3 className="text-lg text-white mb-2">Nuevo Álbum</h3>
                    <input
                        type="text"
                        placeholder="Nombre del álbum"
                        value={newAlbumName}
                        onChange={e => setNewAlbumName(e.target.value)}
                        className="mb-2 px-3 py-1 rounded w-full"
                        required
                    />
                    <input
                        type="file"
                        accept="image/*,.jpg,.jpeg,.png,.webp"
                        onChange={e => setNewAlbumImage(e.target.files[0])}
                        className="mb-2 px-3 py-1 rounded w-full"
                        required
                    />
                    <button
                        type="submit"
                        disabled={adding}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition-colors w-full"
                    >
                        Guardar
                    </button>
                </form>
            )}
            {/* Imagen del artista como fondo */}
            <div
                className="w-1/3 bg-cover bg-center"
                style={{
                    backgroundImage: `url(http://localhost:3000/${artist.image})`,
                }}
            ></div>

            {/* Detalles del artista */}
            <div className="w-2/3 p-6 space-y-10">
                <h1 className="text-4xl font-bold text-black">{artist.name}</h1>
                
                {/* Géneros del artista */}
                {artist.genres?.length > 0 && (
                    <div className="flex gap-2 mb-4">
                        {artist.genres.map((genre) => (
                            <span 
                                key={genre.id} 
                                className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm"
                            >
                                {genre.name}
                            </span>
                        ))}
                    </div>
                )}

                {/* Álbumes y canciones */}
                {artist.albums?.length > 0 ? (
                    artist.albums.map((album) => (
                        <div
                            key={album.id}
                            className="bg-gray-800 rounded-2xl shadow-md p-4 border border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors"
                            onClick={() => navigate(`/albums/${album.id}`)}
                        >
                            <div className="flex items-center space-x-4">
                                <img
                                    src={`http://localhost:3000/${album.image}`}
                                    alt={album.name}
                                    className="w-24 h-24 object-cover rounded-lg border border-gray-600"
                                />
                                <div>
                                    <h2 className="text-2xl font-semibold text-white">{album.name}</h2>
                                    <p className="text-sm text-gray-400">
                                        Álbum • {album.songs?.length || 0} canciones
                                    </p>
                                </div>
                            </div>
                            {/* Canciones del álbum */}
                            <div className="mt-4 space-y-2">
                                {album.songs?.length > 0 ? (
                                    album.songs.map((song) => (
                                        <div
                                            key={song.id}
                                            className="flex justify-between items-center bg-gray-700 rounded-lg p-2 border border-gray-600 hover:bg-gray-600 transition-colors"
                                        >
                                            <p className="text-sm text-white">{song.name}</p>
                                            <button
                                                onClick={e => {
                                                    e.stopPropagation();
                                                    playSong({
                                                        id: song.id,
                                                        name: song.name,
                                                        file: song.file,
                                                        album: {
                                                            image: album.image,
                                                            name: album.name,
                                                            artist: {
                                                                name: artist.name
                                                            }
                                                        }
                                                    });
                                                }}
                                                className="text-white bg-gray-600 hover:bg-gray-500 px-3 py-1 rounded text-sm transition-colors flex items-center gap-1"
                                            >
                                                <FaPlay size={12} />
                                                Reproducir
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-400">No hay canciones en este álbum.</p>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-400">Este artista no tiene álbumes.</p>
                )}
            </div>
        </div>
    );
};

export default ArtistDetail;