import { motion } from "framer-motion";
import { FaGoogle } from "react-icons/fa";

const Login = () => {
  const handleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white shadow-2xl rounded-2xl p-10 max-w-4xl w-full flex flex-col md:flex-row items-center gap-10"
      >
        {/* Branding Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-indigo-800 mb-4">
            Welcome to WealthHub 💸
          </h1>
          <p className="text-gray-600 text-lg">
            Your personal finance companion. Track your expenses, visualize your wealth, and stay in control.
          </p>
          <img
            src="https://illustrations.popsy.co/purple/finance-chart.svg"
            alt="Finance Illustration"
            className="mt-8 max-w-xs md:max-w-sm mx-auto md:mx-0"
          />
        </div>

        {/* Login Section */}
        <div className="flex-1 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            className="bg-indigo-700 text-white px-6 py-3 rounded-full flex items-center justify-center gap-3 shadow-lg hover:bg-indigo-800 transition"
          >
            <FaGoogle className="text-xl" />
            Sign in with Google
          </motion.button>

          <p className="text-sm text-gray-500 mt-4">
            Secure authentication powered by Google.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
