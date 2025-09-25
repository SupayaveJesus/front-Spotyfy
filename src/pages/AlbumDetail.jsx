import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import MyContext from '../context/Context';
import { FaPlay } from "react-icons/fa"; 

const AlbumDetail = () => {
    const { id } = useParams();
    const [album, setAlbum] = useState(null);
    const { playSong } = useContext(MyContext);

    useEffect(() => {
        fetchAlbumDetail();
    }, [id]);

    const fetchAlbumDetail = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/albums/${id}`);
            setAlbum(response.data);
        } catch (error) {
            console.error("Error fetching album:", error);
        }
    };

    const [newSongName, setNewSongName] = useState("");
    const [newSongFile, setNewSongFile] = useState(null);
    const [adding, setAdding] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [showForm, setShowForm] = useState(false);

    const handleAddSong = async (e) => {
        e.preventDefault();
        if (!newSongName || !newSongFile) return alert("Completa todos los campos");
        setAdding(true);
        try {
            const data = new FormData();
            data.append('name', newSongName);
            data.append('file', newSongFile);
            data.append('albumId', album.id);
            await axios.post(`http://localhost:3000/songs`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            setNewSongName("");
            setNewSongFile(null);
            setShowForm(false);
            fetchAlbumDetail();
            alert("Canción añadida");
        } catch (e) {
            alert("Error al añadir canción");
        }
        setAdding(false);
    };

    const handleDeleteSong = async (songId) => {
        if (!window.confirm("¿Eliminar esta canción?")) return;
        setDeleting(true);
        try {
            await axios.delete(`http://localhost:3000/songs/${songId}`);
            fetchAlbumDetail();
            alert("Canción eliminada");
        } catch (e) {
            alert("Error al eliminar canción");
        }
        setDeleting(false);
    };

    if (!album) {
        return <div className="min-h-screen text-white p-6">Cargando...</div>;
    }

    return (
        <div className="min-h-screen flex text-black">
            {/* Imagen del álbum como fondo */}
            <div
                className="w-1/3 bg-cover bg-center"
                style={{
                    backgroundImage: `url(http://localhost:3000/${album.image})`,
                }}
            ></div>

            {/* Detalles del álbum */}
            <div className="w-2/3 p-6 space-y-10">
                <h1 className="text-4xl font-bold text-black">{album.name}</h1>
                <p className="text-lg text-black">
                    Artista: {album.artist?.name || 'Desconocido'}
                </p>
                <p className="text-sm text-gray-400">
                    {album.songs?.length || 0} canciones
                </p>

                {/* Botón para mostrar el formulario de añadir */}
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition-colors mb-4"
                >
                    Añadir Música
                </button>

                {/* Formulario para añadir canción (solo si showForm) */}
                {showForm && (
                    <form className="mb-4 bg-gray-700 rounded-lg p-4" onSubmit={handleAddSong}>
                        <input
                            type="text"
                            placeholder="Nombre de la canción"
                            value={newSongName}
                            onChange={e => setNewSongName(e.target.value)}
                            className="mb-2 px-3 py-1 rounded w-full"
                            required
                        />
                        <input
                            type="file"
                            accept="audio/*,.mp3,.wav,.m4a,.ogg"
                            onChange={e => setNewSongFile(e.target.files[0])}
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

                {/* Canciones del álbum */}
                <div className="bg-gray-800 rounded-2xl shadow-md p-4 border border-gray-700">
                    <h2 className="text-2xl font-semibold mb-4 text-white">Canciones</h2>
                    <div className='space-y-2'>
                        {album.songs?.length > 0 ? (
                            album.songs.map((song) => (
                                <div
                                    key={song.id}
                                    className="flex justify-between items-center bg-gray-700 rounded-lg p-2 border border-gray-600 hover:bg-gray-600 transition-colors"
                                >
                                    <p className="text-sm text-black">{song.name}</p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() =>
                                                playSong(
                                                    {
                                                        id: song.id,
                                                        name: song.name,
                                                        file: song.file,
                                                        album: {
                                                            image: album.image,
                                                            name: album.name,
                                                            artist: {
                                                                name: album.artist?.name || 'Desconocido'
                                                            }
                                                        }
                                                    },
                                                    album.songs
                                                )
                                            }
                                            className="text-black bg-gray-600 hover:bg-gray-500 px-3 py-1 rounded text-sm transition-colors flex items-center gap-2"
                                        >
                                            <FaPlay size={12} />
                                            Reproducir
                                        </button>
                                        <button
                                            onClick={() => handleDeleteSong(song.id)}
                                            disabled={deleting}
                                            className="text-white bg-red-600 hover:bg-red-500 px-3 py-1 rounded text-sm transition-colors flex items-center gap-2"
                                        >
                                            Quitar
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400">No hay canciones en este álbum.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlbumDetail;