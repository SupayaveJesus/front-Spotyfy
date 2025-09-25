import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const SongEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ 
        name: '',
        file: null, 
        albumId: '' 
    });
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchAlbums();
        if (id) {
            fetchSong();
        }
    }, [id]);

    const fetchAlbums = async () => {
        try {
            const response = await axios.get('http://localhost:3000/albums');
            setAlbums(response.data);
        } catch (error) {
            console.error('Error fetching albums:', error);
            alert('Error al cargar los álbumes');
        }
    };

    const fetchSong = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/songs/${id}`);
            setFormData({
                name: response.data.name,
                file: null,
                albumId: response.data.albumId || '',
            });
        } catch (error) {
            console.error('Error fetching song:', error);
            alert('Error al cargar la canción');
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            alert('El nombre es requerido');
            return;
        }
        if (!formData.albumId) {
            alert('Selecciona un álbum');
            return;
        }
        
        setLoading(true);

        try {
            if (id) {
                const data = new FormData();
                data.append('name', formData.name);
                data.append('albumId', formData.albumId);
                if (formData.file) {
                    data.append('file', formData.file);
                }

                await axios.patch(`http://localhost:3000/songs/${id}`, data, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    }
                });
            } else {
                if (!formData.file) {
                    alert('El archivo de audio es requerido');
                    return;
                }

                const data = new FormData();
                data.append('name', formData.name);
                data.append('file', formData.file);
                data.append('albumId', formData.albumId);

                await axios.post('http://localhost:3000/songs', data, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    }
                });
            }
            
            navigate('/admin/songs');
            alert('Canción guardada exitosamente');
        } catch (error) {
            console.error('Error saving song:', error);
            
            if (error.response?.status === 400) {
                const errorMsg = error.response.data.message || 
                               (error.response.data.errors ? error.response.data.errors.join(', ') : 'Datos inválidos');
                alert(`Error: ${errorMsg}`);
            } else if (error.response?.status === 404) {
                alert('La canción no fue encontrada');
            } else if (error.response?.status === 500) {
                alert('Error interno del servidor');
            } else {
                alert('Error al guardar la canción');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 bg-gray-800 rounded-lg shadow-lg max-w-lg mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-white text-center">
                {id ? 'Editar Canción' : 'Crear Canción'}
            </h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-white font-medium mb-2">
                        Nombre <span className="text-red-400">*</span>
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}          
                        onChange={handleChange}
                        placeholder="Nombre de la canción"
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder-gray-400"
                        required
                    />
                </div>
                
                <div>
                    <label className="block text-white font-medium mb-2">
                        Archivo de Audio {!id && <span className="text-red-400">*</span>}
                    </label>
                    <input
                        type="file"
                        name="file"
                        accept="audio/*,.mp3,.wav,.m4a,.ogg"
                        onChange={handleChange}
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 file:bg-gray-600 file:text-white file:border-0 file:rounded file:px-3 file:py-1 file:mr-3"
                        required={!id}
                    />
                    {id && (
                        <p className="text-sm text-gray-400 mt-1">
                            💡 Deja vacío para mantener el archivo actual
                        </p>
                    )}
                </div>
                
                <div>
                    <label className="block text-white font-medium mb-2">
                        Álbum <span className="text-red-400">*</span>
                    </label>
                    <select
                        name="albumId"
                        value={formData.albumId}
                        onChange={handleChange}
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                        required
                    >
                        <option value="" className="bg-gray-700 text-white">Seleccionar Álbum</option>
                        {albums.map((album) => (
                            <option key={album.id} value={album.id} className="bg-gray-700 text-white">
                                {album.name} {album.artist?.name && `- ${album.artist.name}`}
                            </option>
                        ))}
                    </select>
                </div>
                
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3 rounded-lg font-semibold transition duration-300 ${
                        loading 
                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                            : 'bg-slate-600 text-white hover:bg-slate-500'
                    }`}
                >
                    {loading ? 'Guardando...' : (id ? 'Actualizar Canción' : 'Crear Canción')}
                </button>
            </form>
        </div>
    );
};

export default SongEdit;