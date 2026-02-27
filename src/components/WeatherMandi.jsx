import React from 'react';

export default function WeatherMandi() {
  // Mock data for easy deployment
  const weather = { temp: "28°C", status: "Sunny", humidity: "45%", location: "Kanpur, UP" };
  const rates = [
    { crop: "Wheat", price: "₹2,450", change: "+₹50" },
    { crop: "Potato", price: "₹1,200", change: "-₹20" },
    { crop: "Tomato", price: "₹2,100", change: "+₹150" }
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-6">
      {/* Weather Card */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-xl font-bold opacity-80">{weather.location}</h3>
          <div className="flex items-center gap-4 mt-2">
            <span className="text-6xl font-black">{weather.temp}</span>
            <span className="text-4xl">☀️</span>
          </div>
          <p className="mt-4 font-medium">{weather.status} • Humidity: {weather.humidity}</p>
        </div>
        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-white opacity-10 rounded-full"></div>
      </div>

      {/* Mandi Rates Card */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] shadow-xl border border-green-50 dark:border-gray-700">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex justify-between">
          Live Mandi Rates <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-lg">Ballia Market</span>
        </h3>
        <div className="space-y-4">
          {rates.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center p-3 hover:bg-green-50 dark:hover:bg-gray-700 rounded-xl transition">
              <span className="font-bold text-gray-700 dark:text-gray-300">{item.crop}</span>
              <div className="text-right">
                <p className="font-black text-green-600">{item.price}</p>
                <p className={`text-xs ${item.change.includes('+') ? 'text-green-500' : 'text-red-500'}`}>{item.change}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}