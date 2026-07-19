import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRobot, FaEnvelope, FaLock } from "react-icons/fa";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // Save JWT token
      localStorage.setItem("token", response.data.token);

      alert("Login Successful!");

      navigate("/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-7xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden grid lg:grid-cols-2 shadow-2xl">
        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-center p-14 bg-gradient-to-br from-indigo-700 via-slate-900 to-purple-700">
          <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
            <FaRobot className="text-4xl text-white" />
          </div>

          <h1 className="text-6xl font-bold text-white leading-tight">
            Welcome Back
          </h1>

          <p className="mt-8 text-gray-200 text-lg leading-8">
            Sign in to continue your AI-powered career journey.
            Upload resumes, analyze ATS scores and receive
            personalized learning roadmaps.
          </p>

          <div className="mt-10 space-y-5 text-white text-lg">
            <p>✅ Resume Analysis</p>
            <p>✅ ATS Score</p>
            <p>✅ Career Roadmap</p>
            <p>✅ AI Interview Preparation</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-12">
          <div className="w-full max-w-md">
            <h2 className="text-5xl font-bold text-white">Login</h2>

            <p className="text-gray-400 mt-3">
              Enter your credentials to continue.
            </p>

            <form onSubmit={handleLogin} className="mt-10 space-y-6">
              {/* Email */}
              <div>
                <label className="block text-gray-300 mb-2">
                  Email
                </label>

                <div className="flex items-center bg-slate-800 rounded-xl px-4">
                  <FaEnvelope className="text-gray-400" />

                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent w-full p-4 outline-none text-white"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-300 mb-2">
                  Password
                </label>

                <div className="flex items-center bg-slate-800 rounded-xl px-4">
                  <FaLock className="text-gray-400" />

                  <input
                    type="password"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-transparent w-full p-4 outline-none text-white"
                  />
                </div>
              </div>

              <div className="flex justify-between text-sm text-gray-400">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-indigo-400 hover:text-indigo-300"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-105 transition disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-center text-gray-400 mt-8">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-indigo-400 font-semibold"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;