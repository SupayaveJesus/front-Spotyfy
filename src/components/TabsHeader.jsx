import React from "react";

const TabsHeader = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "songs", label: "Canciones" },
    { id: "artists", label: "Artistas" },
    { id: "genres", label: "Géneros" },
    { id: "albums", label: "Álbumes" },
  ];

  return (
    <div className="flex space-x-12 border-b border-gray-200 mb-8 pb-0">
        {tabs.map((tab) => (
            <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`pb-4 px-2 text-sm font-medium tracking-wider uppercase transition-all ${
                    activeTab === tab.id
                    ? "text-gray-800 border-b-2 border-gray-800"
                    : "text-gray-400 hover:text-gray-600"
                }`}
            >
                {tab.label}
            </button>
        ))}
    </div>
  );
};

export default TabsHeader;
