import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { Home, User, Mail, Lock } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  // STATES
  const [role, setRole] = useState("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // REGISTER FUNCTION
  const handleRegister = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
          role: role.toUpperCase()
        })
      });

      const data = await response.json();
      console.log(data);

      alert("Registered Successfully!");
      navigate("/login");

    } catch (error) {
      console.error(error);
      alert("Error registering user");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white">

      {/* Background */}
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 -z-20 bg-gradient-to-br from-indigo-700 via-purple-800 to-blue-700 bg-[length:300%_300%]"
      />

      {/* Glow */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-20 w-72 h-72 bg-blue-500 opacity-20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 opacity-20 rounded-full blur-3xl"
        />
      </div>

      {/* Home Button */}
      <Link to="/" className="absolute top-6 left-6 z-50">
        <div className="p-3 rounded-2xl bg-white/10 border border-white/20">
          <Home size={22} />
        </div>
      </Link>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl bg-white/10 border border-white/20"
      >

        {/* Left */}
        <div className="hidden md:flex flex-col justify-center items-center p-12 w-1/2">
          <h2 className="text-4xl font-extrabold mb-6 text-center">
            Join WebEdu
          </h2>
          <p className="text-lg text-center text-white/80">
            Create your account and start learning.
          </p>
        </div>

        {/* Form */}
        <div className="w-full md:w-1/2 p-12">

          <h2 className="text-3xl font-bold mb-10 text-center">
            Create Account
          </h2>

          {/* NAME */}
          <div className="relative mb-6">
            <User className="absolute left-4 top-3" size={18} />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-12 p-3 rounded-xl bg-white/10 border border-white/20"
            />
          </div>

          {/* EMAIL */}
          <div className="relative mb-6">
            <Mail className="absolute left-4 top-3" size={18} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 p-3 rounded-xl bg-white/10 border border-white/20"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mb-6">
            <Lock className="absolute left-4 top-3" size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 p-3 rounded-xl bg-white/10 border border-white/20"
            />
          </div>

          {/* ROLE */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 mb-8 rounded-xl bg-white/10 border border-white/20"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          {/* BUTTON */}
          <button
            onClick={handleRegister}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700"
          >
            Register
          </button>

          <p className="mt-6 text-center text-sm">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-blue-400 cursor-pointer"
            >
              Login
            </span>
          </p>

        </div>
      </motion.div>
    </div>
  );
};

export default Register;