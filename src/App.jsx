import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import DiseaseLab from './components/DiseaseLab';
import WeatherMandi from './components/WeatherMandi';

// --- Home Component (Landing Page) ---
const Home = () => {
  const products = [
    { id: 1, name: 'Organic Wheat', price: '₹2,400/Quintal', img: '🌾' },
    { id: 2, name: 'Fresh Potatoes', price: '₹1,200/Quintal', img: '🥔' },
    { id: 3, name: 'Red Onions', price: '₹1,800/Quintal', img: '🧅' },
    { id: 4, name: 'Mustard Seeds', price: '₹5,600/Quintal', img: '🟡' },
  ];

  return (
    <div className="animate-in fade-in duration-1000">
      <header className="py-24 px-4 text-center bg-gradient-to-b from-green-100 to-transparent dark:from-green-900/20">
        <h2 className="text-6xl font-black text-green-900 dark:text-green-400 mb-6">Kisaan ki Pragati!</h2>
        <p className="text-xl text-green-700 dark:text-green-300 mb-10 max-w-2xl mx-auto font-medium">
          India's first AI-powered Mandi for smart farmers. Direct access, better prices.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/disease-lab" className="bg-green-600 text-white px-10 py-4 rounded-full text-lg font-bold shadow-2xl hover:bg-green-800 transition-all hover:-translate-y-1">
            Try AI Disease Lab 🧪
          </Link>
        </div>
      </header>

      <div className="py-8">
        <h3 className="text-center text-2xl font-bold text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-widest">Live Updates</h3>
        <WeatherMandi />
      </div>
      
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-12">
           <h3 className="text-4xl font-bold text-gray-800 dark:text-gray-100">Marketplace Trends</h3>
           <span className="hidden md:block bg-green-100 text-green-700 px-4 py-1 rounded-full font-bold">New Rates Available</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {products.map(p => (
            <div key={p.id} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-green-50 dark:border-gray-700 text-center hover:shadow-2xl transition-all group">
              <div className="text-7xl mb-6 group-hover:scale-110 transition-transform">{p.img}</div>
              <h4 className="text-2xl font-bold dark:text-white">{p.name}</h4>
              <p className="text-green-600 dark:text-green-400 font-black text-xl mt-2">{p.price}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// --- Login Component ---
const Login = () => (
  <div className="min-h-[80vh] flex items-center justify-center p-4">
    <div className="bg-white dark:bg-gray-800 p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-green-100 dark:border-gray-700">
      <h2 className="text-4xl font-extrabold text-green-800 dark:text-green-400 mb-8 text-center">Login</h2>
      <div className="space-y-4">
        <input type="text" placeholder="Mobile / Email" className="w-full p-5 bg-gray-50 dark:bg-gray-700 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" />
        <input type="password" placeholder="Password" className="w-full p-5 bg-gray-50 dark:bg-gray-700 dark:text-white border-none rounded-2xl focus:ring-2 focus:ring-green-500 outline-none" />
        <button className="w-full bg-green-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-green-700 shadow-lg shadow-green-200 dark:shadow-none transition-all">Enter Mandi</button>
      </div>
      <p className="text-center mt-6 text-gray-500">Don't have an account? <span className="text-green-600 font-bold cursor-pointer hover:underline">Register</span></p>
    </div>
  </div>
);

// --- App Wrapper ---
export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-green-50 text-gray-900'}`}>
      <nav className="bg-green-700 dark:bg-green-950 p-5 text-white flex justify-between items-center shadow-xl sticky top-0 z-50">
        <Link to="/" className="text-2xl font-black tracking-tighter">KRISHI-MANDI 2.0</Link>
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/" className="font-bold hover:text-green-300 transition hidden md:block">Home</Link>
          <Link to="/disease-lab" className="font-bold hover:text-green-300 transition hidden md:block">AI Lab</Link>
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="w-12 h-12 flex items-center justify-center bg-green-800 dark:bg-gray-800 rounded-2xl text-2xl shadow-inner"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <Link to="/login" className="bg-white text-green-700 px-8 py-3 rounded-2xl font-black shadow-lg hover:bg-green-50 transition active:scale-95">
            LOGIN
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/disease-lab" element={<DiseaseLab />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <footer className="py-12 text-center opacity-60 font-medium">
        <p>© 2026 Developed by Devendra | PSIT Kanpur 🎓</p>
      </footer>
    </div>
  );
}