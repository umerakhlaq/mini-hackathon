// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { supabase } from "../Supabase";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

// export default function Signup() {

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const { name, email, password, confirmPassword } = form;

//   const navigate = useNavigate();
//   const [showPass, setShowPass] = useState(false);
//   const [error, setError] = useState("");

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     const { error } = await supabase.auth.signUp({ email, password });
//     if (error) setError(error.message);
//     else navigate("/dashboard");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
//         <h1 className="text-3xl font-bold mb-6 text-center">Create Account</h1>
//         {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
//         <form onSubmit={handleSignup} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Name"
//             className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-pink-400"
//             value={name}
//             onChange={(e) => setForm({...form, name: e.target.value})}
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-pink-400"
//             value={email}
//             onChange={(e) => setForm({...form , email : e.target.value})}
//             required
//           />
//           <div className="relative">
//             <input
//               type={showPass ? "text" : "password"}
//               placeholder="Password"
//               className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-pink-400"
//               value={password}
//               onChange={(e) => setForm({...form , password :e.target.value})}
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
//           <div className="relative">
//             <input
//               type={showPass ? "text" : "password"}
//               placeholder="Confirm Password"
//               className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-pink-400"
//               value={confirmPassword}
//               onChange={(e) => setForm({...form , confirmPassword :e.target.value})}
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
//           <button className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition">
//             Sign Up
//           </button>
//         </form>
//         <p className="text-sm text-center mt-4">
//           Already have an account?{" "}
//           <Link to="/login" className="text-pink-600 hover:underline">
//             Login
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
import { faEye, faEyeSlash, faBrain, faUser, faLock, faEnvelope, faShieldAlt } from "@fortawesome/free-solid-svg-icons";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { name, email, password, confirmPassword } = form;

  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const handlePasswordChange = (value) => {
    setForm({...form, password: value});
    setPasswordStrength(checkPasswordStrength(value));
  };

  const getPasswordStrengthColor = () => {
    switch(passwordStrength) {
      case 0: return "bg-gray-300";
      case 1: return "bg-red-500";
      case 2: return "bg-orange-500";
      case 3: return "bg-yellow-500";
      case 4: return "bg-green-500";
      default: return "bg-gray-300";
    }
  };

  const getPasswordStrengthText = () => {
    switch(passwordStrength) {
      case 0: return "Very Weak";
      case 1: return "Weak";
      case 2: return "Fair";
      case 3: return "Good";
      case 4: return "Strong";
      default: return "Very Weak";
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (passwordStrength < 2) {
      setError("Please use a stronger password");
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          data: {
            full_name: name
          }
        }
      });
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
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full mb-4 shadow-lg">
            <FontAwesomeIcon icon={faShieldAlt} className="text-white text-2xl" />
          </div>
          <h1 className="text-3xl font-bold text-white">Join AI Hackathon</h1>
          <p className="text-gray-300 mt-2 text-center">Create your account to start building</p>
        </div>
        
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-6 text-sm flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSignup} className="space-y-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FontAwesomeIcon icon={faUser} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
              value={name}
              onChange={(e) => setForm({...form, name: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FontAwesomeIcon icon={faEnvelope} className="text-gray-400" />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
              value={email}
              onChange={(e) => setForm({...form, email: e.target.value})}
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
              className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 pl-10 pr-12 py-3 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
              value={password}
              onChange={(e) => handlePasswordChange(e.target.value)}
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

          {/* Password Strength Indicator */}
          {password && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300">Password Strength:</span>
                <span className={`font-medium ${
                  passwordStrength === 0 ? "text-gray-400" :
                  passwordStrength === 1 ? "text-red-400" :
                  passwordStrength === 2 ? "text-orange-400" :
                  passwordStrength === 3 ? "text-yellow-400" : "text-green-400"
                }`}>
                  {getPasswordStrengthText()}
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                  style={{ width: `${(passwordStrength / 4) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FontAwesomeIcon icon={faLock} className="text-gray-400" />
            </div>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Confirm Password"
              className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
              value={confirmPassword}
              onChange={(e) => setForm({...form, confirmPassword: e.target.value})}
              required
            />
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start space-x-3">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              className="mt-1 h-4 w-4 text-purple-400 focus:ring-purple-400 border-gray-300 rounded"
              required
            />
            <label htmlFor="terms" className="text-sm text-gray-300">
              I agree to the{" "}
              <a href="#" className="text-purple-300 hover:text-purple-200 transition-colors">
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-purple-300 hover:text-purple-200 transition-colors">
                Privacy Policy
              </a>
            </label>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-xl font-medium hover:from-purple-600 hover:to-pink-700 transition-all duration-300 shadow-lg flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating Account...
              </>
            ) : "Create Account"}
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-gray-300">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-300 font-medium hover:text-purple-200 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
        
        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-gray-400">
            AI Hackathon 2025 • Secure Registration
          </p>
        </div>
      </div>
    </div>
  );
}