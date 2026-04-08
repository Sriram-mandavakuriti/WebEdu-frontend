import { useState, useContext } from "react";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import { WebinarContext } from "../context/WebinarContext";
import {
  Upload,
  Link as LinkIcon,
  FileText,
  Video
} from "lucide-react";

const UploadResource = () => {
  const { webinars, addResource } = useContext(WebinarContext);
  const [selectedId, setSelectedId] = useState("");
  const [link, setLink] = useState("");
  const [success, setSuccess] = useState(false);

  // ✅ ADD: get logged-in user
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ ADD: filter only this admin webinars
  const adminWebinars = webinars.filter(
    (w) => w.adminId === user.adminId
  );

  const selectedWebinar = webinars.find(
    (w) => w.id === Number(selectedId)
  );

  const resourceCount = selectedWebinar?.resource?.length || 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedId) return;

    // ✅ ADD: SECURITY CHECK
    if (selectedWebinar.adminId !== user.adminId) {
      alert("You cannot upload to this webinar");
      return;
    }

    if (resourceCount >= 3) {
      alert("Maximum 3 resources allowed per webinar.");
      return;
    }

    addResource(Number(selectedId), link);

    setSuccess(true);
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
          Upload Resource
        </h1>

        {/* ✅ Success */}
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-green-500/20 border border-green-400 text-green-300 p-3 rounded-xl mb-4"
          >
            Resource uploaded successfully ✔
          </motion.div>
        )}

        {/* 🧊 Form */}
        {adminWebinars.length === 0 ? (
          <p className="text-gray-400">
            No webinars available.
          </p>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl"
          >

            {/* Select Webinar */}
            <div className="flex items-center gap-3 mb-4">
              <Video size={18} />
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/20 border border-white/30 outline-none"
                required
              >
                <option value="">Select Webinar</option>

                {/* ✅ UPDATED: only admin webinars */}
                {adminWebinars.map((w) => (
                  <option key={w.id} value={w.id} className="text-black">
                    {w.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Resource Count */}
            {selectedId && (
              <p className="text-sm text-gray-300 mb-3 flex items-center gap-2">
                <FileText size={14} />
                Resources Uploaded: {resourceCount} / 3
              </p>
            )}

            {/* Link Input */}
            <div className="flex items-center gap-3 mb-4">
              <LinkIcon size={18} />
              <input
                type="text"
                placeholder="Resource Link (PDF / Recording)"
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
              <Upload size={18} />
              Upload Resource
            </button>

          </motion.form>
        )}
      </div>
    </div>
  );
};

export default UploadResource;