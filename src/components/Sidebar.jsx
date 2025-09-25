import { useNavigate } from "react-router-dom";
import { FaMusic, FaUser, FaCompactDisc, FaHome, FaCog, FaSearch } from "react-icons/fa";

const navegation = [
  { label: "Inicio", path: "/", tab: "genres", icon: <FaHome size={20} /> },
  { label: "Buscar", path: "/search", icon: <FaSearch size={20} /> },
  { label: "Artistas", path: "/", tab: "artists", icon: <FaUser size={20} /> },
  { label: "Álbumes", path: "/", tab: "albums", icon: <FaCompactDisc size={20} /> },
  { label: "Géneros", path: "/", tab: "genres", icon: <FaMusic size={20} /> },
  { label: "Canciones", path: "/", tab: "songs", icon: <FaMusic size={20} /> },
  { label: "Admin", path: "/admin", icon: <FaCog size={20} /> },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleNavigation = (item) => {
    if (item.tab) {
      // Navegación con tab específica para Home
      navigate("/", { state: { activeTab: item.tab } });
    } else {
      // Navegación directa a otras páginas
      navigate(item.path);
    }
  };

  return (
    <aside className="w-52 bg-gray-800 p-4 space-y-4 border-r border-white/10">
      {navegation.map((item) => (
        <button
          key={item.path + (item.tab || '')}
          onClick={() => handleNavigation(item)}
          className="flex items-center gap-3 text-sm font-medium px-3 py-2 rounded-lg transition hover:bg-white/10 text-white/80 cursor-pointer w-full text-left"
        >
          {item.icon}
          {item.label}
        </button>
      ))}
    </aside>
  );
};
export default Sidebar;
