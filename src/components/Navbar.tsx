// src/components/Navbar.tsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { logout } = useAuth();

  return (
    <div className="w-full bg-gray-800 text-white p-4 flex justify-between">
      <div className="flex gap-6">  
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/modules">Modules</Link>
        <Link to="/submodules">Submodules</Link>
        <Link to="/dailylogs">Daily Logs</Link>
        <Link to="/history">History</Link>
      </div>

      <button
        onClick={logout}
        className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
      >
        Logout
      </button>
      
    </div>
  );
};

export default Navbar;
