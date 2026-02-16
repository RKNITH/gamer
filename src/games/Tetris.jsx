import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FaRotateRight, FaArrowDown, FaArrowLeft, FaArrowRight } from 'react-icons/fa6';

const COLS = 10;
const ROWS = 20;

const SHAPES = {
    I: { shape: [[1, 1, 1, 1]], color: 'bg-cyan-400' },
    J: { shape: [[1, 0, 0], [1, 1, 1]], color: 'bg-blue-500' },
    L: { shape: [[0, 0, 1], [1, 1, 1]], color: 'bg-orange-500' },
    O: { shape: [[1, 1], [1, 1]], color: 'bg-yellow-400' },
    S: { shape: [[0, 1, 1], [1, 1, 0]], color: 'bg-green-500' },
    T: { shape: [[0, 1, 0], [1, 1, 1]], color: 'bg-purple-500' },
    Z: { shape: [[1, 1, 0], [0, 1, 1]], color: 'bg-red-500' },
};

export default function Tetris() {
    const [grid, setGrid] = useState(Array(ROWS).fill(null).map(() => Array(COLS).fill(0)));
    const [activePiece, setActivePiece] = useState(null);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);

    const checkCollision = useCallback((x, y, shape, currentGrid) => {
        for (let r = 0; r < shape.length; r++) {
            for (let c = 0; c < shape[r].length; c++) {
                if (shape[r][c]) {
                    const newX = x + c;
                    const newY = y + r;
                    if (newX < 0 || newX >= COLS || newY >= ROWS || (newY >= 0 && currentGrid[newY][newX])) {
                        return true;
                    }
                }
            }
        }
        return false;
    }, []);

    const spawnPiece = useCallback(() => {
        const keys = Object.keys(SHAPES);
        const type = keys[Math.floor(Math.random() * keys.length)];
        const piece = {
            ...SHAPES[type],
            pos: { x: Math.floor(COLS / 2) - 1, y: 0 }
        };

        if (checkCollision(piece.pos.x, piece.pos.y, piece.shape, grid)) {
            setGameOver(true);
        }
        setActivePiece(piece);
    }, [grid, checkCollision]);

    const lockPiece = useCallback(() => {
        const newGrid = grid.map(row => [...row]);
        activePiece.shape.forEach((row, r) => {
            row.forEach((cell, c) => {
                if (cell) {
                    const gridY = activePiece.pos.y + r;
                    const gridX = activePiece.pos.x + c;
                    if (gridY >= 0) newGrid[gridY][gridX] = activePiece.color;
                }
            });
        });

        let linesCleared = 0;
        const filteredGrid = newGrid.filter(row => {
            const isFull = row.every(cell => cell !== 0);
            if (isFull) linesCleared++;
            return !isFull;
        });

        while (filteredGrid.length < ROWS) {
            filteredGrid.unshift(Array(COLS).fill(0));
        }

        setGrid(filteredGrid);
        setScore(s => s + (linesCleared * 100));
        setActivePiece(null); // This triggers spawn via useEffect
    }, [activePiece, grid]);

    const move = useCallback((dx, dy) => {
        if (!activePiece || gameOver) return;
        if (!checkCollision(activePiece.pos.x + dx, activePiece.pos.y + dy, activePiece.shape, grid)) {
            setActivePiece(prev => ({ ...prev, pos: { x: prev.pos.x + dx, y: prev.pos.y + dy } }));
        } else if (dy > 0) {
            lockPiece();
        }
    }, [activePiece, gameOver, grid, checkCollision, lockPiece]);

    const rotate = () => {
        if (!activePiece || gameOver) return;
        const rotated = activePiece.shape[0].map((_, i) => activePiece.shape.map(row => row[i]).reverse());
        if (!checkCollision(activePiece.pos.x, activePiece.pos.y, rotated, grid)) {
            setActivePiece(prev => ({ ...prev, shape: rotated }));
        }
    };

    useEffect(() => {
        if (!activePiece && !gameOver) spawnPiece();
    }, [activePiece, gameOver, spawnPiece]);

    useEffect(() => {
        if (gameOver) return;
        const dropInterval = setInterval(() => move(0, 1), 800);
        return () => clearInterval(dropInterval);
    }, [move, gameOver]);

    return (
        <div className="flex flex-col items-center w-full max-w-[280px] mx-auto select-none overflow-hidden">
            <div className="flex justify-between w-full mb-1 px-2">
                <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Score: <span className="text-white font-mono text-sm">{score}</span></span>
            </div>

            {/* Tetris Board - Scaled for mobile heights */}
            <div className="bg-slate-900 border-2 border-slate-800 rounded-md overflow-hidden grid grid-cols-10 w-full h-[55vh] max-h-[420px]">
                {grid.map((row, r) => row.map((cell, c) => {
                    let color = cell || 'bg-transparent';

                    if (activePiece) {
                        const { pos, shape, color: pColor } = activePiece;
                        if (r >= pos.y && r < pos.y + shape.length && c >= pos.x && c < pos.x + shape[0].length) {
                            if (shape[r - pos.y][c - pos.x]) color = pColor;
                        }
                    }

                    return (
                        <div key={`${r}-${c}`} className={`${color} border-[0.2px] border-white/5 shadow-inner`} />
                    );
                }))}

                {gameOver && (
                    <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center z-20">
                        <h2 className="text-red-500 font-black text-xl mb-3">GAME OVER</h2>
                        <button onClick={() => { setGrid(Array(ROWS).fill(null).map(() => Array(COLS).fill(0))); setGameOver(false); setScore(0); }} className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-bold active:scale-95">RESTART</button>
                    </div>
                )}
            </div>

            {/* Compact Mobile Controls */}
            <div className="mt-4 grid grid-cols-3 gap-2 w-full px-2">
                <div />
                <button onPointerDown={() => move(0, 1)} className="h-11 bg-slate-800 rounded-lg flex items-center justify-center text-white active:bg-blue-600"><FaArrowDown size={18} /></button>
                <button onPointerDown={rotate} className="h-11 bg-blue-600 rounded-lg flex items-center justify-center text-white active:scale-90"><FaRotateRight size={18} /></button>

                <button onPointerDown={() => move(-1, 0)} className="h-11 bg-slate-800 rounded-lg flex items-center justify-center text-white active:bg-blue-600"><FaArrowLeft size={18} /></button>
                <div className="flex items-center justify-center text-[8px] text-slate-600 font-bold uppercase tracking-tighter">Move</div>
                <button onPointerDown={() => move(1, 0)} className="h-11 bg-slate-800 rounded-lg flex items-center justify-center text-white active:bg-blue-600"><FaArrowRight size={18} /></button>
            </div>
        </div>
    );
}