import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignIn = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = e.target[0].value;
    const password = e.target[1].value;

    setTimeout(() => {
      const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
      
      // User khuje ber kora
      const user = existingUsers.find(u => u.email === email && u.password === password);

      if (user) {
        setLoading(false);
        // Login session save kora
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify(user));
        navigate('/');
      } else {
        setLoading(false);
        setError("Invalid email or password!");
      }
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-2">Welcome Back</h2>
        <p className="text-center text-gray-500 mb-6 text-sm">Sign in to manage your car repairs.</p>
        
        {error && <p className="bg-red-100 text-red-600 p-3 rounded-lg text-xs font-bold mb-4 text-center">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-5">
          <input required type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500" placeholder="example@gmail.com" />
          <input required type="password" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500" placeholder="••••••••" />
          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-bold text-white transition-all ${loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'}`}>
            {loading ? 'Verifying...' : 'SIGN IN'}
          </button>
        </form>
        <p className="text-center text-sm mt-8 text-gray-600">New here? <Link to="/signup" className="text-blue-600 font-bold hover:underline">Create an account</Link></p>
      </div>
    </div>
  );
};

export default SignIn;