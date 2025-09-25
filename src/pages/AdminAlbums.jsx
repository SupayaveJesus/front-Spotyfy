import React, { useState, useEffect } from "react";
import Table from "../components/Table";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaCompactDisc } from 'react-icons/fa';

const AdminAlbums = () => {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAlbums();
    }, []);

    const fetchAlbums = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:3000/albums");
            setAlbums(response.data);
        } catch (error) {
            console.error("Error fetching albums:", error);
            alert('Error al cargar los álbumes');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (id) => {
        navigate(`/admin/albums/${id}/edit`);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este álbum?")) {
            try {
                await axios.delete(`http://localhost:3000/albums/${id}`); 
                setAlbums(albums.filter(album => album.id !== id));
                alert('Álbum eliminado exitosamente');
            } catch (error) {
                console.error("Error deleting album:", error);
                
                if (error.response?.status === 404) {
                    alert('El álbum no fue encontrado');
                } else if (error.response?.status === 400) {
                    alert('No se pudo eliminar el álbum');
                } else if (error.response?.status === 500) {
                    alert('Error interno del servidor');
                } else {
                    alert('Error al eliminar el álbum');
                }
            }
        }
    };

    const columns = [
        { 
            key: "name", 
            label: "Nombre" 
        },
        {
            key: "image",
            label: "Imagen",
            render: (image) => (
                <img
                    src={`http://localhost:3000/${image}`}
                    alt="Album"
                    className="w-16 h-16 object-cover rounded-lg border border-gray-600"
                />
            ),
        },
        {
            key: "artist", 
            label: "Artista",
            render: (artist) => artist?.name || "Sin artista",
        },
        {
            key: "songs", 
            label: "Canciones",
            render: (songs) => (
                <span className="text-gray-400">
                    {songs?.length || 0} canciones
                </span>
            ),
        }
    ];

    if (loading) {
        return (
            <div className="p-4">
                <div className="flex items-center justify-center min-h-64">
                    <div className="text-white text-lg">Cargando álbumes...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white">
                    Administrar Álbumes
                </h1>
                <Link
                    to="/admin/albums/new"
                    className="bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-500 transition-colors flex items-center gap-2"
                >
                    <span>+</span>
                    Crear Nuevo Álbum
                </Link>
            </div>
            
            {albums.length === 0 ? (
                <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                    <FaCompactDisc className="text-6xl mb-4 text-gray-400 mx-auto" />
                    <p className="text-gray-400 text-lg mb-4">No hay álbumes registrados.</p>
                    <p className="text-gray-500 text-sm mb-6">Crea tu primer álbum para agrupar las canciones de tus artistas.</p>
                    <Link
                        to="/admin/albums/new"
                        className="bg-slate-600 text-white px-6 py-3 rounded-lg hover:bg-slate-500 transition-colors inline-block"
                    >
                        Crear Primer Álbum
                    </Link>
                </div>
            ) : (
                <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                    <Table
                        columns={columns}
                        data={albums}
                        onEdit={handleEdit}
                        onDelete={handleDelete} 
                    />
                </div>
            )}
            
            {albums.length > 0 && (
                <div className="mt-6 bg-gray-800 rounded-lg p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">
                        Total de álbumes: <span className="text-white font-semibold">{albums.length}</span>
                    </p>
                </div>
            )}
        </div>
    );
};

export default AdminAlbums;