import React, { useState } from 'react';

export default function TicTacToe() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);

    // Winning combinations
    const calculateWinner = (squares) => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return { winner: squares[a], line: [a, b, c] };
            }
        }
        return null;
    };

    const result = calculateWinner(board);
    const winner = result?.winner;
    const isDraw = !winner && board.every((square) => square !== null);

    const handleClick = (i) => {
        if (board[i] || winner) return;
        const newBoard = board.slice();
        newBoard[i] = xIsNext ? 'X' : 'O';
        setBoard(newBoard);
        setXIsNext(!xIsNext);
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setXIsNext(true);
    };

    return (
        <div className="flex flex-col items-center w-full max-w-xs">
            {/* Game Status Header */}
            <div className="mb-6 text-center">
                {winner ? (
                    <h2 className="text-2xl font-black text-green-400 animate-bounce">
                        {winner} Wins!
                    </h2>
                ) : isDraw ? (
                    <h2 className="text-2xl font-black text-yellow-400">It's a Draw!</h2>
                ) : (
                    <h2 className="text-xl font-bold text-slate-300">
                        Player: <span className={xIsNext ? "text-blue-400" : "text-pink-500"}>{xIsNext ? 'X' : 'O'}</span>
                    </h2>
                )}
            </div>

            {/* Game Board Grid */}
            <div className="grid grid-cols-3 gap-3 bg-slate-800 p-3 rounded-2xl shadow-inner w-full aspect-square">
                {board.map((square, i) => {
                    const isWinningSquare = result?.line.includes(i);
                    return (
                        <button
                            key={i}
                            onClick={() => handleClick(i)}
                            className={`
                flex items-center justify-center text-4xl font-black rounded-xl transition-all duration-200
                active:scale-90 h-full w-full
                ${!square ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-900'}
                ${square === 'X' ? 'text-blue-400' : 'text-pink-500'}
                ${isWinningSquare ? 'bg-blue-600 text-white scale-105 shadow-lg' : ''}
              `}
                        >
                            {square}
                        </button>
                    );
                })}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 w-full flex flex-col gap-3">
                {(winner || isDraw) && (
                    <button
                        onClick={resetGame}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-lg transition-transform active:scale-95"
                    >
                        Play Again
                    </button>
                )}

                <button
                    onClick={resetGame}
                    className="w-full bg-slate-800 text-slate-400 font-bold py-3 rounded-2xl border border-slate-700 active:scale-95"
                >
                    Reset Board
                </button>
            </div>
        </div>
    );
}