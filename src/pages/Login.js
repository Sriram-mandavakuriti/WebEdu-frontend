import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { Home } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  // ✅ STATES
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ LOGIN FUNCTION
  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      // ✅ Check response status
      if (!response.ok) {
        alert("Invalid Credentials");
        return;
      }

      const data = await response.json();
      console.log(data);

      // ✅ If backend returns null
      if (!data) {
        alert("Invalid Credentials");
        return;
      }

      // ✅ Role check
      if (role.toLowerCase() !== data.role.toLowerCase()) {
        alert("Role mismatch! Please select correct role.");
        return;
      }

      // ✅ ⭐ STORE USER IN LOCAL STORAGE (IMPORTANT STEP)
      localStorage.setItem("user", JSON.stringify({
        id: data.id,
        role: data.role,
        adminId: data.adminId ? data.adminId : data.id
      }));

      alert("Login Successful!");

      // ✅ Navigation
      if (data.role.toUpperCase() === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">

      {/* Home Button */}
      <Link to="/" className="absolute top-6 left-6 z-50 group">
        <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg 
                        hover:shadow-blue-500/50 hover:scale-110 transition duration-300">
          <Home size={22} className="text-white group-hover:text-blue-400 transition" />
        </div>
      </Link>

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 150, -150, 0], y: [0, -100, 100, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-20 w-72 h-72 bg-purple-600 opacity-30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -200, 200, 0], y: [0, 150, -150, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500 opacity-30 rounded-full blur-3xl"
        />
      </div>

      <div className="flex w-full max-w-6xl shadow-2xl rounded-3xl overflow-hidden">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-12 w-1/2">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-bold mb-6"
          >
            Welcome Back!
          </motion.h2>

          <p className="text-lg text-center mb-8">
            Manage your webinars, track registrations,
            and host live sessions effortlessly.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Login Illustration"
            className="w-60"
          />
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 bg-white/10 backdrop-blur-xl p-12 text-white"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            Login to WebEdu
          </h2>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-5 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-6 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          {/* ROLE */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 mb-6 rounded-xl bg-white/20 border border-white/30 text-white"
          >
            <option value="user" className="text-black">User</option>
            <option value="admin" className="text-black">Admin</option>
          </select>

          {/* BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-105 transition shadow-lg"
          >
            Login
          </button>

          <p className="mt-6 text-center text-sm text-gray-300">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-purple-400 cursor-pointer"
            >
              Register
            </span>
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default Login;