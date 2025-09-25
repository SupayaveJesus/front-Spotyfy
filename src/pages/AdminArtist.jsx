import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Table from '../components/Table';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';

const AdminArtist = () => {
    const [artists, setArtists] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchArtists();
    }, []);

    const fetchArtists = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:3000/artists");
            setArtists(response.data);
        } catch (error) {
            console.error("Error fetching artists:", error);
            alert('Error al cargar los artistas');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (id) => {
        navigate(`/admin/artists/${id}/edit`);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este artista?")) {
            try {
                await axios.delete(`http://localhost:3000/artists/${id}`);
                setArtists(artists.filter(artist => artist.id !== id));
                alert('Artista eliminado exitosamente');
            } catch (error) {
                console.error("Error deleting artist:", error);
                
                if (error.response?.status === 404) {
                    alert('El artista no fue encontrado');
                } else if (error.response?.status === 500) {
                    alert('Error interno del servidor');
                } else {
                    alert('Error al eliminar el artista');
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
            key: 'image',
            label: 'Imagen',
            render: (image) => (
                <img
                    src={`http://localhost:3000/${image}`}
                    alt="Artist"
                    className="w-16 h-16 object-cover rounded-lg border border-gray-600"
                />
            ),
        },
        {
            key: 'genres', 
            label: 'Géneros', 
            render: (genres) => (
                <div className="flex flex-wrap gap-1">
                    {genres?.length > 0 ? (
                        genres.map((genre) => (
                            <span 
                                key={genre.id}
                                className="bg-gray-700 text-white px-2 py-1 rounded-full text-xs"
                            >
                                {genre.name}
                            </span>
                        ))
                    ) : (
                        <span className="text-gray-400 text-sm">Sin géneros</span>
                    )}
                </div>
            )
        },
    ];

    if (loading) {
        return (
            <div className="p-4">
                <div className="flex items-center justify-center min-h-64">
                    <div className="text-white text-lg">Cargando artistas...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white">Administrar Artistas</h1>
                <Link
                    to="/admin/artists/new"
                    className="bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-500 transition-colors flex items-center gap-2"
                >
                    <span>+</span>
                    Crear Nuevo Artista
                </Link>
            </div>
            
            {artists.length === 0 ? (
                <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                    <FaUser className="text-6xl mb-4 text-gray-400 mx-auto" />
                    <p className="text-gray-400 text-lg mb-4">No hay artistas registrados.</p>
                    <p className="text-gray-500 text-sm mb-6">Crea tu primer artista para comenzar tu catálogo musical.</p>
                    <Link
                        to="/admin/artists/new"
                        className="bg-slate-600 text-white px-6 py-3 rounded-lg hover:bg-slate-500 transition-colors inline-block"
                    >
                        Crear Primer Artista
                    </Link>
                </div>
            ) : (
                <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                    <Table 
                        columns={columns} 
                        data={artists} 
                        onEdit={handleEdit} 
                        onDelete={handleDelete} 
                    />
                </div>
            )}
            
            {artists.length > 0 && (
                <div className="mt-6 bg-gray-800 rounded-lg p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">
                        Total de artistas: <span className="text-white font-semibold">{artists.length}</span>
                    </p>
                </div>
            )}
        </div>
    );
};

export default AdminArtist;