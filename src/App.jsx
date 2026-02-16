import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { FaGamepad } from 'react-icons/fa';
import Home from './pages/Home';
import GameStage from './pages/GameStage'; // Import it here

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <nav className="h-16 border-b border-slate-900 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600 p-2 rounded-xl group-active:scale-90">
              <FaGamepad className="text-white text-xl" />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic text-white">
              GAME<span className="text-blue-500">HUB</span>
            </span>
          </Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:gameId" element={<GameStage />} />
        </Routes>
      </main>

      <footer className="h-10 border-t border-slate-900/50 mt-10" />
    </div>
  );
}

export default App;