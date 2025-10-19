  // import { useState } from "react";
  // import { useNavigate, Link } from "react-router-dom";
  // import { supabase } from "../Supabase";
  // import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
  // import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

  // export default function Login() {
  //   const navigate = useNavigate();
  //   const [email, setEmail] = useState("");
  //   const [password, setPassword] = useState("");
  //   const [showPass, setShowPass] = useState(false);
  //   const [error, setError] = useState("");

  //   const handleLogin = async (e) => {
  //     e.preventDefault();
  //     const { error } = await supabase.auth.signInWithPassword({ email, password });
  //     if (error) setError(error.message);
  //     else navigate("/dashboard");
  //   };

  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600">
  //       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
  //         <h1 className="text-3xl font-bold mb-6 text-center">Welcome Back</h1>
  //         {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
  //         <form onSubmit={handleLogin} className="space-y-4">
  //           <input
  //             type="email"
  //             placeholder="Email"
  //             className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
  //             value={email}
  //             onChange={(e) => setEmail(e.target.value)}
  //             required
  //           />
  //           <div className="relative">
  //             <input
  //               type={showPass ? "text" : "password"}
  //               placeholder="Password"
  //               className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400"
  //               value={password}
  //               onChange={(e) => setPassword(e.target.value)}
  //               required
  //             />
  //             <button
  //               type="button"
  //               onClick={() => setShowPass(!showPass)}
  //               className="absolute right-3 top-2.5 text-gray-500"
  //             >
  //               <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} />
  //             </button>
  //           </div>
  //           <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
  //             Login
  //           </button>
  //         </form>
  //         <p className="text-sm text-center mt-4">
  //           Don’t have an account?{" "}
  //           <Link to="/signup" className="text-indigo-600 hover:underline">
  //             Sign up
  //           </Link>
  //         </p>
  //       </div>
  //     </div>
  //   );
  // }


  import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../Supabase";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash, faBrain, faUser, faLock } from "@fortawesome/free-solid-svg-icons";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message);
      else navigate("/dashboard");
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
        {/* Header with AI-themed icon */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-r from-cyan-400 to-blue-500 p-4 rounded-full mb-4 shadow-lg">
            <FontAwesomeIcon icon={faBrain} className="text-white text-2xl" />
          </div>
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-gray-300 mt-2 text-center">Sign in to access your AI dashboard</p>
        </div>
        
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-6 text-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FontAwesomeIcon icon={faUser} className="text-gray-400" />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FontAwesomeIcon icon={faLock} className="text-gray-400" />
            </div>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 pl-10 pr-12 py-3 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-3 text-gray-300 hover:text-white transition-colors"
            >
              <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} />
            </button>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-cyan-400 focus:ring-cyan-400 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
                Remember me
              </label>
            </div>
            <a href="#" className="text-sm text-cyan-300 hover:text-cyan-200 transition-colors">
              Forgot password?
            </a>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl font-medium hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </>
            ) : "Sign In"}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-gray-300">
            Don't have an account?{" "}
            <Link to="/signup" className="text-cyan-300 font-medium hover:text-cyan-200 transition-colors">
              Create account
            </Link>
          </p>
        </div>
        
        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-gray-400">
            AI Hackathon 2025 • Secure Authentication
          </p>
        </div>
      </div>
    </div>
  );
}