import Sidebar from "./Sidebar";
import { Outlet, useLocation } from "react-router-dom";
import { bgClasses } from "../utils/background";
import PlayerBar from "./PlayerBard";

const Layout = () => {
    const location = useLocation();
    const bgClass = bgClasses(location.pathname);

  return (
    <div className="flex h-screen bg-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className={`flex-1 overflow-y-auto p-6 ${bgClass} pb-24`}>
          <Outlet />
        </main>
        <PlayerBar />
      </div>
    </div>
  );
};

export default Layout;
