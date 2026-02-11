import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const firstName = e.target[0].value;
    const email = e.target[2].value;
    const password = e.target[3].value;

    setTimeout(() => {
      // 1. LocalStorage theke purono users niye asa
      const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

      // 2. Check kora ei email age ache kina
      const userExists = existingUsers.find(user => user.email === email);

      if (userExists) {
        setError("E-mail already exists! Please use another one.");
        setLoading(false);
      } else {
        // 3. Notun user save kora
        const newUser = { firstName, email, password };
        existingUsers.push(newUser);
        localStorage.setItem('users', JSON.stringify(existingUsers));
        
        setLoading(false);
        alert("Account Created Successfully!");
        navigate('/signin');
      }
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-2">Join Us</h2>
        <p className="text-center text-gray-500 mb-6 text-sm">Experience the best car care service.</p>
        
        {error && <p className="bg-red-100 text-red-600 p-3 rounded-lg text-xs font-bold mb-4 text-center">{error}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input required type="text" placeholder="First Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500" />
            <input required type="text" placeholder="Last Name" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500" />
          </div>
          <input required type="email" placeholder="Email (e.g. user@gmail.com)" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500" />
          <input required type="password" placeholder="Create Password" className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500" />

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-bold text-white mt-2 transition-all ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'}`}>
            {loading ? 'Processing...' : 'GET STARTED'}
          </button>
        </form>
        <p className="text-center text-sm mt-8 text-gray-600">Already a member? <Link to="/signin" className="text-blue-600 font-bold hover:underline">Sign in</Link></p>
      </div>
    </div>
  );
};

export default SignUp;