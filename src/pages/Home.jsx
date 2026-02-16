import React from 'react';
import { Link } from 'react-router-dom';
import {
    FaGamepad,
    FaBullseye,
    FaTh,
    FaLayerGroup,
    FaClone,
    FaArrowsAlt,
    FaDotCircle,
    FaTrophy
} from 'react-icons/fa';

const GAMES = [
    { id: 'snake', name: 'Snake Retro', icon: <FaBullseye />, color: 'from-green-400 to-emerald-600', desc: 'Classic slither action.' },
    { id: 'tictactoe', name: 'Tic Tac Toe', icon: <FaTh />, color: 'from-blue-400 to-indigo-600', desc: 'Simple, yet strategic.' },
    { id: 'memory', name: 'Memory Match', icon: <FaClone />, color: 'from-purple-400 to-pink-600', desc: 'Test your brain power.' },
    { id: 'breakout', name: 'Breakout', icon: <FaGamepad />, color: 'from-orange-400 to-red-600', desc: 'Smash all the bricks.' },
    { id: 'tetris', name: 'Tetris', icon: <FaLayerGroup />, color: 'from-yellow-400 to-orange-500', desc: 'Stack them perfectly.' },
    { id: 'connect4', name: 'Connect Four', icon: <FaDotCircle />, color: 'from-rose-500 to-red-700', desc: 'Line up four to win.' }
];

export default function Home() {
    return (
        <div className="max-w-md mx-auto px-5 py-8">
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                    <FaTrophy className="text-yellow-500" />
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                        Created  by Raviranjan Kumar
                    </span>
                </div>

            </header>

            <div className="grid grid-cols-1 gap-4">
                {GAMES.map((game) => (
                    <Link
                        key={game.id}
                        to={`/game/${game.id}`}
                        className="group relative flex items-center p-1 rounded-[2rem] bg-slate-900 border border-slate-800 transition-all active:scale-95 active:bg-slate-800"
                    >
                        <div className={`w-16 h-16 m-1 flex items-center justify-center rounded-[1.6rem] bg-gradient-to-br ${game.color} text-white text-3xl shadow-lg`}>
                            {game.icon}
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-white font-bold text-lg leading-tight group-hover:text-blue-400">
                                {game.name}
                            </h3>
                            <p className="text-slate-500 text-sm italic">{game.desc}</p>
                        </div>
                        <div className="mr-4">
                            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                                <div className="border-y-4 border-y-transparent border-l-[8px] border-l-white ml-1" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}