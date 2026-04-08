import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  PlusCircle,
  Upload,
  LogOut,
  Rocket
} from "lucide-react";

const Sidebar = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-indigo-700 via-purple-800 to-blue-900 text-white p-6 flex flex-col shadow-2xl">

      {/* 🔥 Logo */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-2xl font-bold mb-6 tracking-wide flex items-center gap-2"
      >
        <Rocket size={22} /> WebEdu
      </motion.h2>

      {/* 📌 Menu (comes right below logo) */}
      <div className="flex flex-col gap-2">

        {role === "admin" ? (
          <>
            <Link to="/admin">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl transition ${
                  location.pathname === "/admin"
                    ? "bg-white/20 backdrop-blur-lg"
                    : "hover:bg-white/10"
                }`}
              >
                <LayoutDashboard size={18} />
                Dashboard
              </motion.div>
            </Link>

            <Link to="/create-webinar">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl transition ${
                  location.pathname === "/create-webinar"
                    ? "bg-white/20 backdrop-blur-lg"
                    : "hover:bg-white/10"
                }`}
              >
                <PlusCircle size={18} />
                Create Webinar
              </motion.div>
            </Link>

            <Link to="/upload-resource">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl transition ${
                  location.pathname === "/upload-resource"
                    ? "bg-white/20 backdrop-blur-lg"
                    : "hover:bg-white/10"
                }`}
              >
                <Upload size={18} />
                Upload Resources
              </motion.div>
            </Link>
          </>
        ) : (
          <Link to="/user">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`flex items-center gap-3 p-3 rounded-xl transition ${
                location.pathname === "/user"
                  ? "bg-white/20 backdrop-blur-lg"
                  : "hover:bg-white/10"
              }`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </motion.div>
          </Link>
        )}
      </div>

      {/* 🔴 Logout (fixed bottom) */}
      <div className="mt-auto">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/")}
          className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl font-semibold shadow-lg w-full"
        >
          <LogOut size={18} />
          Logout
        </motion.button>
      </div>

    </div>
  );
};

export default Sidebar;