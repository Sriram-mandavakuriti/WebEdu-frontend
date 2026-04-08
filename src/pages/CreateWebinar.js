import { useState, useContext } from "react";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import { WebinarContext } from "../context/WebinarContext";
import {
  Video,
  Calendar,
  Link as LinkIcon,
  PlusCircle
} from "lucide-react";

const CreateWebinar = () => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [link, setLink] = useState("");
  const [success, setSuccess] = useState(false);

  const { webinars, addWebinar } = useContext(WebinarContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ GET LOGGED-IN USER
    const user = JSON.parse(localStorage.getItem("user"));

    // ✅ ADD adminId (MAIN LOGIC)
    const newWebinar = {
      id: Date.now(),
      title,
      date,
      link,
      adminId: user.adminId
    };

    addWebinar(newWebinar);

    setSuccess(true);
    setTitle("");
    setDate("");
    setLink("");

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">

      {/* 🌌 Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
      </div>

      <Sidebar role="admin" />

      <div className="flex-1 p-10">

        {/* 🔥 Heading */}
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
          Create Webinar
        </h1>

        {/* ✅ Success */}
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-green-500/20 border border-green-400 text-green-300 p-3 rounded-xl mb-4"
          >
            Webinar created successfully ✔
          </motion.div>
        )}

        {/* 🧊 Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl mb-8"
        >

          {/* Title */}
          <div className="flex items-center gap-3 mb-4">
            <Video size={18} />
            <input
              type="text"
              placeholder="Webinar Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/20 border border-white/30 outline-none"
              required
            />
          </div>

          {/* Date */}
          <div className="flex items-center gap-3 mb-4">
            <Calendar size={18} />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/20 border border-white/30 outline-none"
              required
            />
          </div>

          {/* Link */}
          <div className="flex items-center gap-3 mb-4">
            <LinkIcon size={18} />
            <input
              type="text"
              placeholder="Live Link (Zoom/YouTube)"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/20 border border-white/30 outline-none"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-blue-500 px-6 py-2 rounded-xl hover:scale-105 transition"
          >
            <PlusCircle size={18} />
            Add Webinar
          </button>
        </motion.form>

        {/* 📋 Webinar List */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Created Webinars
          </h2>

          {webinars.length === 0 ? (
            <p className="text-gray-400">
              No webinars created yet.
            </p>
          ) : (
            webinars.map((webinar) => (
              <motion.div
                key={webinar.id}
                whileHover={{ scale: 1.02 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 mb-4 rounded-2xl shadow-lg"
              >
                <h3 className="font-bold flex items-center gap-2">
                  <Video size={16} /> {webinar.title}
                </h3>

                <p className="flex items-center gap-2 text-gray-300 mt-1">
                  <Calendar size={14} /> {webinar.date}
                </p>

                <a
                  href={webinar.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-blue-400 mt-2 hover:underline"
                >
                  <LinkIcon size={14} />
                  Join Live
                </a>
              </motion.div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default CreateWebinar;