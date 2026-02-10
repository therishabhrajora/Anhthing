import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <span className="font-medium">
          {user?.name || "User"}
        </span>

        <button
          onClick={() => navigate("/profile")}
          className="bg-blue-500 text-white px-4 py-1 rounded"
        >
          View Profile
        </button>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
