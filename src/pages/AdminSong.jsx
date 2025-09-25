import React, { useState, useEffect } from 'react';
import Table from '../components/Table';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FaPlay } from 'react-icons/fa';

const AdminSong = () => {
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSongs();
    }, []);

    const fetchSongs = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:3000/songs');
            setSongs(response.data);
        } catch (error) {
            console.error('Error fetching songs:', error);
            alert('Error al cargar las canciones');
        } finally {
            setLoading(false);
        }
    };

    const navigate = useNavigate();
    
    const handleEdit = (id) => {
        navigate(`/admin/songs/${id}/edit`);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar esta canción?')) {
            try {
                await axios.delete(`http://localhost:3000/songs/${id}`);
                setSongs(songs.filter(song => song.id !== id));
                alert('Canción eliminada exitosamente');
            } catch (error) {
                console.error('Error deleting song:', error);
                
                if (error.response?.status === 404) {
                    alert('La canción no fue encontrada');
                } else if (error.response?.status === 500) {
                    alert('Error interno del servidor');
                } else {
                    alert('Error al eliminar la canción');
                }
            }
        }
    };

    const columns = [
        { 
            key: 'name', 
            label: 'Nombre' 
        },
        {
            key: 'file',
            label: 'Archivo',
            render: (file) => (
                <a
                    href={`http://localhost:3000/${file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white hover:underline transition-colors flex items-center gap-2"
                >
                    <FaPlay size={12} />
                    Reproducir
                </a>
            ),
        },
        {
            key: 'album',
            label: 'Álbum',
            render: (album) => album?.name || 'Sin álbum',
        },
        {
            key: 'album',
            label: 'Artista',
            render: (album) => album?.artist?.name || 'Sin artista',
        },
    ];

    if (loading) {
        return (
            <div className="p-4">
                <div className="flex items-center justify-center min-h-64">
                    <div className="text-white text-lg">Cargando canciones...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white">Administrar Canciones</h1>
                <Link
                    to="/admin/songs/new"
                    className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-500 transition-colors flex items-center gap-2"
                >
                    <span>+</span>
                    Crear Nueva Canción
                </Link>
            </div>
            
            {songs.length === 0 ? (
                <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                    <p className="text-gray-400 text-lg mb-4">No hay canciones registradas.</p>
                    <Link
                        to="/admin/songs/new"
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition-colors inline-block"
                    >
                        Crear Primera Canción
                    </Link>
                </div>
            ) : (
                <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                    <Table 
                        columns={columns} 
                        data={songs} 
                        onEdit={handleEdit} 
                        onDelete={handleDelete} 
                    />
                </div>
            )}
            
            {songs.length > 0 && (
                <div className="mt-6 bg-gray-800 rounded-lg p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">
                        Total de canciones: <span className="text-white font-semibold">{songs.length}</span>
                    </p>
                </div>
            )}
        </div>
    );
};

export default AdminSong;