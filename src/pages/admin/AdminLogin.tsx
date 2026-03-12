import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { Lock, ArrowRight, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import logoWhite from "@/assets/logos/tm-logo-white.png";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    if (login(username, password)) {
      navigate("/admin/home");
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-noir flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-10">
          <div className="relative inline-block group">
            <img 
              src={logoWhite} 
              alt="TM Creation" 
              className="h-16 w-16 rounded-full object-cover mx-auto mb-6 transition-all duration-500 group-hover:scale-105 shadow-xl" 
            />
            <div className="absolute inset-0 rounded-full blur-2xl bg-brand-beige opacity-0 group-hover:opacity-20 transition-all duration-500" />
            <div className="absolute inset-0 rounded-full border-2 border-brand-beige/0 group-hover:border-brand-beige/40 transition-all duration-500" />
          </div>
          <h1 className="font-display text-3xl text-ivory tracking-wider">Admin Portal</h1>
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-brand-beige to-transparent mx-auto mt-4" />
          <p className="font-body text-xs tracking-[0.3em] uppercase text-ivory/40 mt-4">TM Creation Management</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="font-body text-[10px] tracking-[0.2em] uppercase text-ivory/50 mb-2 block">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-ivory/5 border border-ivory/10 text-ivory font-body text-sm rounded-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-ivory/20"
              placeholder="Enter username"
              autoFocus
            />
          </div>

          <div>
            <label className="font-body text-[10px] tracking-[0.2em] uppercase text-ivory/50 mb-2 block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-ivory/5 border border-ivory/10 text-ivory font-body text-sm rounded-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-ivory/20"
              placeholder="Enter password"
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 px-3 py-2.5 bg-red-500/10 border border-red-500/20 rounded-sm"
            >
              <AlertCircle size={14} className="text-red-400" />
              <span className="font-body text-xs text-red-400">Invalid credentials</span>
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-gold text-noir font-body text-xs tracking-[0.2em] uppercase hover:bg-gold/90 transition-all duration-300 rounded-sm"
          >
            <Lock size={14} />
            Sign In
            <ArrowRight size={14} />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
