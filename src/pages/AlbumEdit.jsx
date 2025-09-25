import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const AlbumEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',        
        image: null,
        artistId: ''     
    });
    const [artists, setArtists] = useState([]);

    useEffect(() => {
        fetchArtists();
        if (id) {
            fetchAlbum();
        }
    }, [id]);

    const fetchArtists = async () => {
        try {
            const response = await axios.get('http://localhost:3000/artists');
            setArtists(response.data);
        } catch (error) {
            console.error('Error fetching artists:', error);
        }
    };

    const fetchAlbum = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/albums/${id}`);
            setFormData({
                name: response.data.name,                    
                image: null,
                artistId: response.data.artist?.id || ''     
            });
        } catch (error) {
            console.error("Error fetching album:", error);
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
        
        // Validación
        if (!formData.name.trim()) {
            alert('El nombre es requerido');
            return;
        }
        if (!formData.artistId) {
            alert('Selecciona un artista');
            return;
        }
        
        const data = new FormData();
        data.append('name', formData.name);
        data.append('artistId', formData.artistId);
        if (formData.image) {
            data.append('image', formData.image);
        }
        
        try {
            if (id) {
                await axios.patch(`http://localhost:3000/albums/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await axios.post('http://localhost:3000/albums', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            navigate('/admin/albums');
        } catch (error) {
            console.error("Error saving album:", error);
            alert('Error al guardar el álbum');
        }
    };

    return (
        <div className="p-6 bg-gray-800 rounded-lg shadow-lg max-w-lg mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-white text-center">
                {id ? 'Editar Álbum' : 'Crear Álbum'}
            </h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-white font-medium mb-2">Nombre</label>
                    <input
                        type="text"
                        name="name"              
                        value={formData.name}    
                        onChange={handleChange}
                        placeholder="Nombre del álbum"
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder-gray-400"
                        required
                    />
                </div>
                <div>
                    <label className="block text-white font-medium mb-2">Imagen</label>
                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={handleChange}
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 file:bg-gray-600 file:text-white file:border-0 file:rounded file:px-3 file:py-1 file:mr-3"
                    />
                </div>
                <div>
                    <label className="block text-white font-medium mb-2">Artista</label>
                    <select
                        name="artistId"              
                        value={formData.artistId}    
                        onChange={handleChange}
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                        required
                    >
                        <option value="" className="bg-gray-700 text-white">Seleccionar Artista</option>
                        {artists.map((artist) => (
                            <option key={artist.id} value={artist.id} className="bg-gray-700 text-white">
                                {artist.name}
                            </option>
                        ))}
                    </select>
                </div>
                <button
                    type="submit"
                    className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-500 transition duration-300"
                >
                    {id ? 'Actualizar' : 'Crear'}
                </button>
            </form>
        </div>
    );
};

export default AlbumEdit;