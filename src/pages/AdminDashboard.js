import { useContext, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import { WebinarContext } from "../context/WebinarContext";
import {
  Video,
  Users,
  Trash2,
  Play,
  Square,
  Search,
  FileText,
  Eye,
  Calendar
} from "lucide-react";

const AdminDashboard = () => {
  const { webinars, deleteWebinar, deleteResource, toggleLive } =
    useContext(WebinarContext);

  const [search, setSearch] = useState("");
  const [selectedWebinar, setSelectedWebinar] = useState(null);

  // ✅ ADDED: get logged-in admin
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ OLD LOGIC REMOVED
  // const filteredWebinars = webinars.filter((w) =>
  //   w.title.toLowerCase().includes(search.toLowerCase())
  // );

  // ✅ UPDATED: filter by admin + search
  const filteredWebinars = webinars
    .filter((w) => w.adminId === user.adminId)
    .filter((w) =>
      w.title.toLowerCase().includes(search.toLowerCase())
    );

  // ❌ OLD LOGIC REMOVED
  // const totalRegistrations = webinars.reduce(
  //   (sum, w) => sum + (w.registrations?.length || 0),
  //   0
  // );

  // ✅ UPDATED: only this admin registrations
  const totalRegistrations = webinars
    .filter((w) => w.adminId === user.adminId)
    .reduce((sum, w) => sum + (w.registrations?.length || 0), 0);

  return (
    <div className="flex min-h-screen bg-black text-white">

      {/* 🌌 Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
      </div>

      <Sidebar role="admin" />

      <div className="flex-1 p-10">

        {/* 🔥 Heading */}
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>

        {/* 🔍 Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search Webinar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 p-3 rounded-xl bg-white/10 border border-white/20 backdrop-blur-xl focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        {/* 📊 Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-center hover:scale-105 transition">
            <Video className="mx-auto mb-2 text-purple-400" />
            <h2>Total Webinars</h2>
            <p className="text-3xl font-bold text-purple-400">
              {filteredWebinars.length}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-center hover:scale-105 transition">
            <Users className="mx-auto mb-2 text-green-400" />
            <h2>Registrations</h2>
            <p className="text-3xl font-bold text-green-400">
              {totalRegistrations}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-center hover:scale-105 transition">
            <Play className="mx-auto mb-2 text-blue-400" />
            <h2>Status</h2>
            <p className="text-3xl font-bold text-blue-400">
              Active
            </p>
          </div>
        </div>

        {/* 🎯 Webinar Cards */}
        {filteredWebinars.map((webinar) => (
          <motion.div
            key={webinar.id}
            whileHover={{ scale: 1.02 }}
            className="p-6 mb-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Video size={18} /> {webinar.title}
              </h2>

              <span
                className={`px-3 py-1 rounded-full text-xs ${
                  webinar.isLive
                    ? "bg-red-600"
                    : "bg-indigo-500"
                }`}
              >
                {webinar.isLive ? "LIVE" : "Scheduled"}
              </span>
            </div>

            <p className="text-gray-300 mt-2 flex items-center gap-2">
              <Calendar size={16} /> {webinar.date}
            </p>

            <p className="mt-2 font-semibold flex items-center gap-2">
              <Users size={16} />
              {webinar.registrations?.length || 0} Registrations
            </p>

            {/* 🎥 Live Control */}
            <button
              onClick={() => toggleLive(webinar.id)}
              className="mt-3 flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-1 rounded hover:scale-105 transition"
            >
              {webinar.isLive ? <Square size={16} /> : <Play size={16} />}
              {webinar.isLive ? "End Live" : "Start Live"}
            </button>

            {/* 📂 Resources */}
            <div className="mt-4">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <FileText size={16} /> Resources ({webinar.resource.length}/3)
              </h3>

              {webinar.resource.length > 0 ? (
                webinar.resource.map((res, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center mb-2"
                  >
                    <a
                      href={res}
                      target="_blank"
                      rel="noreferrer"
                      className="text-green-400 hover:underline"
                    >
                      Resource {index + 1}
                    </a>

                    <button
                      onClick={() =>
                        deleteResource(webinar.id, index)
                      }
                      className="text-red-400 hover:scale-110"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-400">No resources</p>
              )}
            </div>

            {/* Actions */}
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setSelectedWebinar(webinar)}
                className="flex items-center gap-2 bg-blue-600 px-4 py-1 rounded hover:scale-105"
              >
                <Eye size={16} /> Members
              </button>

              <button
                onClick={() => {
                  deleteWebinar(webinar.id);
                  toast.success("Deleted");
                }}
                className="flex items-center gap-2 bg-red-600 px-4 py-1 rounded hover:scale-105"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </motion.div>
        ))}

        {/* 👥 Modal */}
        {selectedWebinar && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 w-96">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Users size={18} /> Registered Members
              </h2>

              {selectedWebinar.registrations.length > 0 ? (
                <ul className="list-disc ml-5">
                  {selectedWebinar.registrations.map((user, index) => (
                    <li key={index}>{user}</li>
                  ))}
                </ul>
              ) : (
                <p>No registrations yet.</p>
              )}

              <button
                onClick={() => setSelectedWebinar(null)}
                className="mt-4 bg-gray-600 px-4 py-1 rounded hover:scale-105"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;