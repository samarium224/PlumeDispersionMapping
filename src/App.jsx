import { useState } from "react";
import MistHeatMap from "./components/heatmap";
import AdminLogin from "./components/AdminLogin";

export default function App() {
  const [activeLayer, setActiveLayer] = useState("temp");
  const [isAdmin, setIsAdmin] = useState(false);

  // Show login first if not authenticated
  if (!isAdmin) {
    return (
      <div className="min-h-screen min-w-screen flex flex-col font-sans bg-gray-50 text-slate-900">
        <div className="h-12 bg-gradient-to-r from-slate-800 to-blue-500 text-white flex items-center justify-center text-lg font-semibold shadow-md z-10">
          Plume Dispersion Mapping
        </div>
        <AdminLogin onSuccess={() => setIsAdmin(true)} onCancel={() => {}} />
      </div>
    );
  }

  return (
    <div className="min-h-screen min-w-screen flex flex-col font-sans bg-gray-50 text-slate-900">
      {/* 🔝 Navbar */}
      <div className="h-12 bg-gradient-to-r from-slate-800 to-blue-500 text-white flex items-center justify-center text-lg font-semibold shadow-md z-10">
        Plume Dispersion Mapping
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* 📊 Sidebar */}
        <div className="w-60 bg-white p-4 shadow-md z-20 border-r border-gray-100 overflow-y-auto">
          {/* <h3>Sensor Data</h3>

          <div className="sensorBox">
            <b>Temperature:</b> 18.4 °C  
          </div>
          <div className="sensorBox">
            <b>Humidity:</b> 52.7 %
          </div>
          <div className="sensorBox">
            <b>Hydrogen:</b> 397 ppm
          </div>

          <hr /> */}

          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mt-2 mb-3">
            Heatmap Layer
          </h3>

          <button
            className={`w-full mb-2 px-3 py-2 rounded-md text-sm font-medium ${
              activeLayer === "temp"
                ? "bg-blue-500 text-white border border-blue-500 shadow-sm"
                : "bg-white text-slate-900 border border-gray-200 hover:bg-gray-50"
            }`}
            onClick={() => setActiveLayer("temp")}
          >
            Temperature
          </button>

          <button
            className={`w-full mb-2 px-3 py-2 rounded-md text-sm font-medium ${
              activeLayer === "hum"
                ? "bg-blue-500 text-white border border-blue-500 shadow-sm"
                : "bg-white text-slate-900 border border-gray-200 hover:bg-gray-50"
            }`}
            onClick={() => setActiveLayer("hum")}
          >
            Humidity
          </button>

          <button
            className={`w-full mb-2 px-3 py-2 rounded-md text-sm font-medium ${
              activeLayer === "h2"
                ? "bg-blue-500 text-white border border-blue-500 shadow-sm"
                : "bg-white text-slate-900 border border-gray-200 hover:bg-gray-50"
            }`}
            onClick={() => setActiveLayer("h2")}
          >
            Hydrogen
          </button>

          <hr className="mt-10 mb-2" />
          {/* Admin controls (when signed in) */}
          <button
            className="w-full mb-3 px-3 py-2 rounded-md bg-red-500 text-white text-sm font-medium"
            onClick={() => {
              setIsAdmin(false);
            }}
          >
            Logout
          </button>
        </div>

        {/* 🗺️ Map area */}
        <div className="flex-1 relative overflow-hidden bg-gray-50">
          <MistHeatMap activeLayer={activeLayer} />
        </div>
      </div>
      {/* logged-in app shown above */}
    </div>
  );
}
