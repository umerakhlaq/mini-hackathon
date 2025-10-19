import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-100 font-sans">
      {/* Header */}
      <header className="py-6 shadow-md bg-[#0b1220]/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-400 flex items-center justify-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 11c0-1.657-1.343-3-3-3S6 9.343 6 11s1.343 3 3 3 3-1.343 3-3zM21 12v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold">AI Solutions</h1>
              <p className="text-sm text-gray-400">
                Innovative and Professional AI Services
              </p>
            </div>
          </Link>

          <nav className="flex gap-6 items-center text-sm text-gray-300">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#about" className="hover:text-white">
              About
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
            <Link
              to="./pages/Login"
              className="px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-400 text-white rounded-lg shadow"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Powerful AI Solutions for Your Business
          </h2>
          <p className="mt-4 text-gray-300">
            We provide conversational agents, custom models, automation, and
            analytics — fast, secure, and tailored to your needs.
          </p>

          <div className="mt-8 flex gap-3">
            <Link
              to="/login"
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-400 text-white shadow"
            >
              Get Started
            </Link>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-sm p-6 bg-white/5 rounded-2xl shadow-lg border border-white/10">
            <h3 className="font-semibold text-lg mb-3">AI Chat Demo</h3>
            <div className="bg-black/40 rounded-lg p-3">
              <p className="text-sm text-gray-300">
                🤖 Assistant: Hello! How can I help you today?
              </p>
            </div>
            <p className="mt-4 text-xs text-gray-400">
              *This is a demo preview. Login to access the full experience.*
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="mt-20 border-t border-white/10 py-8 text-center"
      >
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} AI Solutions. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
