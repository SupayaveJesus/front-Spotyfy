import React, { useState, useEffect } from 'react';
import Table from '../components/Table';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const AdminGenres = () => {
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchGenres();
    }, []);

    const fetchGenres = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:3000/genres");
            setGenres(response.data);
        } catch (error) {
            console.error("Error fetching genres:", error);
            alert('Error al cargar los géneros');
        } finally {
            setLoading(false);
        }
    };

    const navigate = useNavigate();
    
    const handleEdit = (id) => { 
        navigate(`/admin/genres/${id}/edit`);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este género?")) {
            try {
                await axios.delete(`http://localhost:3000/genres/${id}`); 
                setGenres(genres.filter(genre => genre.id !== id));
                alert('Género eliminado exitosamente');
            } catch (error) {
                console.error("Error deleting genre:", error);
                
                if (error.response?.status === 404) {
                    alert('El género no fue encontrado');
                } else if (error.response?.status === 500) {
                    alert('Error interno del servidor');
                } else {
                    alert('Error al eliminar el género');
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
                    alt="Genre"
                    className="w-16 h-16 object-cover rounded-lg border border-gray-600"
                />
            ),
        },
    ];

    if (loading) {
        return (
            <div className="p-4">
                <div className="flex items-center justify-center min-h-64">
                    <div className="text-white text-lg">Cargando géneros...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white">Administrar Géneros</h1>
                <Link
                    to="/admin/genres/new"
                    className="bg-slate-600 text-white px-6 py-2 rounded-lg hover:bg-slate-500 transition-colors flex items-center gap-2"
                >
                    <span>+</span>
                    Crear Nuevo Género
                </Link>
            </div>
            
            {genres.length === 0 ? (
                <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                    <div className="text-6xl mb-4">🎵</div>
                    <p className="text-gray-400 text-lg mb-4">No hay géneros registrados.</p>
                    <Link
                        to="/admin/genres/new"
                        className="bg-slate-600 text-white px-6 py-3 rounded-lg hover:bg-slate-500 transition-colors inline-block"
                    >
                        Crear Primer Género
                    </Link>
                </div>
            ) : (
                <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                    <Table 
                        columns={columns} 
                        data={genres} 
                        onEdit={handleEdit} 
                        onDelete={handleDelete} 
                    />
                </div>
            )}
            
            {genres.length > 0 && (
                <div className="mt-6 bg-gray-800 rounded-lg p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm">
                        Total de géneros: <span className="text-white font-semibold">{genres.length}</span>
                    </p>
                </div>
            )}
        </div>
    );
};

export default AdminGenres;