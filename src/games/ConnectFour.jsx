import React, { useState } from 'react';

const ROWS = 6;
const COLS = 7;

export default function ConnectFour() {
    const [grid, setGrid] = useState(Array(ROWS * COLS).fill(null));
    const [redTurn, setRedTurn] = useState(true);
    const [winner, setWinner] = useState(null);
    const [winningLine, setWinningLine] = useState([]);

    const checkWinner = (squares, index) => {
        const player = squares[index];
        const r = Math.floor(index / COLS);
        const c = index % COLS;

        const directions = [
            [0, 1],  // Horizontal
            [1, 0],  // Vertical
            [1, 1],  // Diagonal Down-Right
            [1, -1]  // Diagonal Down-Left
        ];

        for (const [dr, dc] of directions) {
            let line = [index];

            // Check both directions from the click
            for (const factor of [1, -1]) {
                let i = 1;
                while (true) {
                    const nr = r + dr * i * factor;
                    const nc = c + dc * i * factor;
                    const nIndex = nr * COLS + nc;

                    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && squares[nIndex] === player) {
                        line.push(nIndex);
                        i++;
                    } else break;
                }
            }

            if (line.length >= 4) return { player, line };
        }
        return null;
    };

    const handleCellClick = (i) => {
        if (grid[i] || winner) return;

        const newGrid = [...grid];
        newGrid[i] = redTurn ? 'R' : 'Y';

        const result = checkWinner(newGrid, i);
        if (result) {
            setWinner(result.player);
            setWinningLine(result.line);
        }

        setGrid(newGrid);
        setRedTurn(!redTurn);
    };

    const resetGame = () => {
        setGrid(Array(ROWS * COLS).fill(null));
        setWinner(null);
        setWinningLine([]);
        setRedTurn(true);
    };

    return (
        <div className="flex flex-col items-center w-full select-none">
            {/* Turn/Winner Status */}
            <div className="mb-6">
                {winner ? (
                    <div className={`px-6 py-2 rounded-2xl font-black text-xl shadow-lg animate-bounce ${winner === 'R' ? 'bg-red-500 text-white' : 'bg-yellow-400 text-black'}`}>
                        {winner === 'R' ? 'RED' : 'YELLOW'} WINS!
                    </div>
                ) : (
                    <div className="flex items-center gap-3 bg-slate-800 px-5 py-2 rounded-full border border-slate-700 shadow-xl">
                        <div className={`w-4 h-4 rounded-full ${redTurn ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-yellow-400 shadow-[0_0_10px_yellow]'}`} />
                        <span className="text-sm font-bold text-slate-200 uppercase tracking-widest">
                            {redTurn ? "Red's Turn" : "Yellow's Turn"}
                        </span>
                    </div>
                )}
            </div>

            {/* The Board: Full Grid Interaction */}
            <div className="grid grid-cols-7 gap-2 p-3 bg-blue-700 rounded-2xl shadow-2xl border-b-8 border-blue-900 w-full max-w-[360px]">
                {grid.map((cell, i) => {
                    const isWinning = winningLine.includes(i);
                    return (
                        <button
                            key={i}
                            onClick={() => handleCellClick(i)}
                            disabled={!!cell || !!winner}
                            className={`
                aspect-square rounded-full flex items-center justify-center transition-all duration-300
                ${!cell ? 'bg-slate-900 shadow-inner hover:bg-slate-800 active:scale-90' : ''}
                ${isWinning ? 'ring-4 ring-white scale-110 z-10' : ''}
              `}
                        >
                            {cell && (
                                <div className={`
                  w-full h-full rounded-full shadow-lg transform transition-transform duration-300 scale-95
                  ${cell === 'R' ? 'bg-gradient-to-tr from-red-600 to-red-400' : 'bg-gradient-to-tr from-yellow-500 to-yellow-300'}
                  ${isWinning ? 'animate-pulse' : ''}
                `} />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Reset Button */}
            <button
                onClick={resetGame}
                className="mt-8 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-4 px-12 rounded-2xl border-b-4 border-slate-950 active:border-b-0 active:translate-y-1 transition-all"
            >
                {winner ? "PLAY AGAIN" : "RESTART"}
            </button>
        </div>
    );
}