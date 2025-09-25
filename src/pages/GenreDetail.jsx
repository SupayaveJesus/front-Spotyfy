import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import GeneralCard from '../components/GeneralCard';

const GenreDetail = () => {
    const { id } = useParams();
    const [genre, setGenre] = useState(null);

    useEffect(() => {
        fetchGenreDetail();
    }, [id]);

    const fetchGenreDetail = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/genres/${id}`);
            setGenre(response.data);
        } catch (error) {
            console.error("Error fetching genre details:", error);
        }
    };

    if (!genre) {
        return <div className="min-h-screen text-black p-6">Cargando...</div>;
    }

    return (
        <div className="min-h-screen text-black p-6">
            <h1 className="text-3xl font-bold mb-4">{genre.name}</h1>
            <p className="text-lg text-gray-400 mb-6">
                Artistas de {genre.name} ({genre.artists?.length || 0})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {genre.artists?.map((artist) => (
                    <Link key={artist.id} to={`/artists/${artist.id}`}>
                        <GeneralCard
                            image={artist.image}
                            name={artist.name}
                            subtitle={genre.name} 
                        />
                    </Link>
                ))}
            </div>
            
            {/* Mensaje si no hay artistas */}
            {(!genre.artists || genre.artists.length === 0) && (
                <p className="text-gray-400 text-center mt-8">
                    No hay artistas en este género.
                </p>
            )}
        </div>
    );
};
export default GenreDetail;