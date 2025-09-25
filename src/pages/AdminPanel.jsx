import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaCompactDisc, FaMusic, FaList } from 'react-icons/fa';

const AdminDashboard = () => {
    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-white text-center">Panel de Administración</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link
                    to="/admin/artists"
                    className="group block bg-gray-800 border border-gray-700 text-white text-center p-6 rounded-lg hover:bg-gray-700 hover:border-gray-600 transition-all shadow-md"
                >
                    <div className="flex flex-col items-center space-y-3">
                        <FaUser className="text-3xl text-gray-400 group-hover:text-white transition-colors" />
                        <h3 className="text-lg font-semibold">Administrar Artistas</h3>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300">
                            Gestionar información de artistas
                        </p>
                    </div>
                </Link>
                <Link
                    to="/admin/albums"
                    className="group block bg-gray-800 border border-gray-700 text-white text-center p-6 rounded-lg hover:bg-gray-700 hover:border-gray-600 transition-all shadow-md"
                >
                    <div className="flex flex-col items-center space-y-3">
                        <FaCompactDisc className="text-3xl text-gray-400 group-hover:text-white transition-colors" />
                        <h3 className="text-lg font-semibold">Administrar Álbumes</h3>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300">
                            Gestionar colecciones de música
                        </p>
                    </div>
                </Link>
                <Link
                    to="/admin/songs"
                    className="group block bg-gray-800 border border-gray-700 text-white text-center p-6 rounded-lg hover:bg-gray-700 hover:border-gray-600 transition-all shadow-md"
                >
                    <div className="flex flex-col items-center space-y-3">
                        <FaMusic className="text-3xl text-gray-400 group-hover:text-white transition-colors" />
                        <h3 className="text-lg font-semibold">Administrar Canciones</h3>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300">
                            Gestionar archivos de música
                        </p>
                    </div>
                </Link>
                <Link
                    to="/admin/genres"
                    className="group block bg-gray-800 border border-gray-700 text-white text-center p-6 rounded-lg hover:bg-gray-700 hover:border-gray-600 transition-all shadow-md"
                >
                    <div className="flex flex-col items-center space-y-3">
                        <FaList className="text-3xl text-gray-400 group-hover:text-white transition-colors" />
                        <h3 className="text-lg font-semibold">Administrar Géneros</h3>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300">
                            Gestionar categorías musicales
                        </p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;