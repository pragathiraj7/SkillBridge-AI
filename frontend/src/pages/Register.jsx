import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRobot, FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert(res.data.message);

      navigate("/login");

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-7xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden grid lg:grid-cols-2 shadow-2xl">

        <div className="hidden lg:flex flex-col justify-center p-14 bg-gradient-to-br from-purple-700 via-slate-900 to-indigo-700">

          <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
            <FaRobot className="text-4xl text-white" />
          </div>

          <h1 className="text-6xl font-bold text-white">
            Join SkillBridge AI
          </h1>

          <p className="mt-8 text-gray-200 text-lg">
            Create your account and unlock AI-powered resume analysis,
            ATS scoring, personalized learning roadmaps and interview preparation.
          </p>

        </div>

        <div className="flex items-center justify-center p-12">

          <div className="w-full max-w-md">

            <h2 className="text-5xl font-bold text-white">
              Register
            </h2>

            <p className="text-gray-400 mt-3">
              Create your account to get started.
            </p>

            <form onSubmit={handleRegister} className="mt-10 space-y-6">

              <div>
                <label className="block text-gray-300 mb-2">
                  Full Name
                </label>

                <div className="flex items-center bg-slate-800 rounded-xl px-4">

                  <FaUser className="text-gray-400" />

                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-transparent w-full p-4 outline-none text-white"
                  />

                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  Email
                </label>

                <div className="flex items-center bg-slate-800 rounded-xl px-4">

                  <FaEnvelope className="text-gray-400" />

                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent w-full p-4 outline-none text-white"
                  />

                </div>
              </div>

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

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold hover:scale-105 transition disabled:opacity-50"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>

            </form>

            <p className="text-center text-gray-400 mt-8">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-indigo-400 font-semibold"
              >
                Login
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;