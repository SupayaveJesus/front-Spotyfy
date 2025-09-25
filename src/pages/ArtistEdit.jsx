import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const ArtistEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        image: null,
        genreIds: []
    });
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchGenres();
        if (id) {
            fetchArtist();
        }
    }, [id]);

    const fetchGenres = async () => {
        try {
            const response = await axios.get('http://localhost:3000/genres');
            setGenres(response.data);
        } catch (error) {
            console.error('Error fetching genres:', error);
        }
    };

    const fetchArtist = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/artists/${id}`);
            setFormData({
                name: response.data.name,
                image: null, // No cargar imagen existente
                genreIds: response.data.genres?.map(g => g.id) || []
            });
        } catch (error) {
            console.error("Error fetching artist:", error);
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    const handleGenreChange = (e) => {
        const selectedOptions = Array.from(e.target.selectedOptions);
        const selectedIds = selectedOptions.map(option => parseInt(option.value));
        
        setFormData({
            ...formData,
            genreIds: selectedIds
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            alert('El nombre es requerido');
            return;
        }
        
        setLoading(true);
        
        try {
            const data = new FormData();
            data.append('name', formData.name);
            
            // Solo agregar imagen si se seleccionó una
            if (formData.image) {
                data.append('image', formData.image);
            }
            
            // Agregar géneros como JSON string (como espera tu backend)
            if (formData.genreIds.length > 0) {
                data.append('genreIds', JSON.stringify(formData.genreIds));
            }
            
            console.log('Datos a enviar:', {
                name: formData.name,
                image: formData.image ? formData.image.name : 'sin imagen',
                genreIds: formData.genreIds
            });
            
            if (id) {
                // ✅ USAR PATCH en lugar de PUT (para edición parcial)
                await axios.patch(`http://localhost:3000/artists/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                // ✅ POST para crear (requiere imagen)
                if (!formData.image) {
                    alert('La imagen es requerida para crear un artista');
                    return;
                }
                
                await axios.post('http://localhost:3000/artists', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            
            navigate('/admin/artists');
            alert('Artista guardado exitosamente');
            
        } catch (error) {
            console.error("Error completo:", error);
            
            if (error.response) {
                const errorData = error.response.data;
                console.error("Error del servidor:", errorData);
                
                if (errorData.errors) {
                    // Errores de validación
                    const errorMessages = Object.values(errorData.errors).join(', ');
                    alert(`Errores de validación: ${errorMessages}`);
                } else {
                    // Otros errores
                    const errorMsg = errorData.message || errorData.error || 'Error desconocido';
                    alert(`Error: ${errorMsg}`);
                }
            } else {
                alert(`Error de conexión: ${error.message}`);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 bg-gray-800 rounded-lg shadow-lg max-w-lg mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-white text-center">
                {id ? 'Editar Artista' : 'Crear Artista'}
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
                        placeholder="Nombre del artista"
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                        required
                    />
                </div>
                
                <div>
                    <label className="block text-white font-medium mb-2">
                        Imagen {!id && <span className="text-red-400">*</span>}
                    </label>
                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={handleChange}
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 file:bg-gray-600 file:text-white file:border-0 file:rounded file:px-3 file:py-1 file:mr-3"
                        required={!id} // Solo requerido al crear
                    />
                    {id && (
                        <p className="text-sm text-gray-400 mt-1">
                            💡 Deja vacío para mantener la imagen actual
                        </p>
                    )}
                </div>
                
                <div>
                    <label className="block text-white font-medium mb-2">Géneros</label>
                    <select
                        multiple
                        value={formData.genreIds}
                        onChange={handleGenreChange}
                        className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                    >
                        {genres.map((genre) => (
                            <option key={genre.id} value={genre.id}>
                                {genre.name}
                            </option>
                        ))}
                    </select>
                    <p className="text-sm text-gray-400 mt-1">
                        Mantén presionado Ctrl/Cmd para seleccionar múltiples géneros
                    </p>
                </div>
                
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-3 rounded-lg font-semibold transition duration-300 ${
                        loading 
                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                            : 'bg-blue-600 text-white hover:bg-blue-500'
                    }`}
                >
                    {loading ? 'Guardando...' : (id ? 'Actualizar' : 'Crear')}
                </button>
            </form>
        </div>
    );
};

export default ArtistEdit;