import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

// Import all games from the games folder
import Snake from '../games/Snake';
import TicTacToe from '../games/TicTacToe';
import MemoryMatch from '../games/MemoryMatch';
import Breakout from '../games/Breakout';
import Tetris from '../games/Tetris';
import TiltingMaze from '../games/TiltingMaze';
import ConnectFour from '../games/ConnectFour';

const GameStage = () => {
    const { gameId } = useParams();

    const renderGame = () => {
        switch (gameId) {
            case 'snake': return <Snake />;
            case 'tictactoe': return <TicTacToe />;
            case 'memory': return <MemoryMatch />;
            case 'breakout': return <Breakout />;
            case 'tetris': return <Tetris />;
            case 'maze': return <TiltingMaze />;
            case 'connect4': return <ConnectFour />;
            default:
                return (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-bold text-white">Game Not Found</h2>
                        <Link to="/" className="text-blue-500 underline mt-4 block">Return Home</Link>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-slate-950 p-4 flex flex-col items-center">
            {/* Back Button */}
            <div className="w-full max-w-md mb-4">
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white">
                    <FaArrowLeft size={18} />
                    <span className="font-medium uppercase tracking-wider text-sm">Back to Hub</span>
                </Link>
            </div>

            {/* Game Wrapper */}
            <div className="w-full max-w-md bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden p-6 flex items-center justify-center min-h-[500px]">
                {renderGame()}
            </div>
        </div>
    );
};

export default GameStage;