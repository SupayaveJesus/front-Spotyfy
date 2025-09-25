import React from "react";

const GeneralCard = ({ image, name, subtitle }) => {
    console.log(image, name, subtitle);

    if(!image && !name && !subtitle) {
        console.log("No data provided to GeneralCard");
        return (
            <div className="bg-primary rounded-2xl shadow-md w-full h-full flex items-center justify-center">
               <p className="text-zinc-400 text-center">Todavía no hay contenido disponible</p>
            </div>
        );
    }

    return (
        <div className="relative bg-white rounded-2xl shadow-sm cursor-pointer overflow-hidden border-2 border-gray-800 hover:shadow-md transition-all w-full h-full">
            {/* Patrón geométrico */}
            <div className="absolute inset-0 opacity-5">
                <div className="w-full h-full" style={{
                    backgroundImage: `radial-gradient(circle at 25% 25%, #000 2px, transparent 2px)`,
                    backgroundSize: '20px 20px'
                }}></div>
            </div>
            <img
                src={image ? `http://localhost:3000/${image}` : '/song.placeholder.png'}
                alt={name || 'Sin nombre'}
                className="relative z-10 w-full h-56 object-cover object-center rounded-t-2xl"
            />
            <div className="relative z-10 p-4">
                {name && <h3 className="text-lg font-semibold truncate text-gray-900">{name}</h3>}
                {subtitle && <p className="text-sm text-gray-600 truncate">{subtitle}</p>}
            </div>
        </div>

    );
};

export default GeneralCard;