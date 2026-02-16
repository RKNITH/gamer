import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 300;
const BALL_R = 8;
const HOLE_R = 12;

export default function TiltingMaze() {
    const canvasRef = useRef(null);
    const [gameState, setGameState] = useState('START');
    const [hasKey, setHasKey] = useState(false);

    const ball = useRef({ x: 30, y: 30, vx: 0, vy: 0 });
    const tilt = useRef({ x: 0, y: 0 });

    const walls = [
        [60, 0, 10, 200], [120, 100, 10, 200], [180, 0, 10, 150], [240, 150, 10, 150],
        [0, 60, 100, 10], [150, 120, 100, 10], [0, 240, 180, 10]
    ];

    const holes = [
        { x: 90, y: 30 }, { x: 30, y: 150 }, { x: 150, y: 210 }, { x: 270, y: 90 }
    ];

    const keyPos = { x: 270, y: 30 };
    const goalPos = { x: 270, y: 270 };

    const resetGame = () => {
        ball.current = { x: 30, y: 30, vx: 0, vy: 0 };
        setHasKey(false);
        setGameState('PLAYING');
    };

    const handleControl = (e) => {
        if (gameState !== 'PLAYING') return;
        const rect = e.currentTarget.getBoundingClientRect();
        const touch = e.touches ? e.touches[0] : e;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        tilt.current = {
            x: (touch.clientX - centerX) / 40,
            y: (touch.clientY - centerY) / 40
        };
    };

    useEffect(() => {
        if (gameState !== 'PLAYING') return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;

        const update = () => {
            ball.current.vx += tilt.current.x * 0.25;
            ball.current.vy += tilt.current.y * 0.25;
            ball.current.vx *= 0.94;
            ball.current.vy *= 0.94;

            let nX = ball.current.x + ball.current.vx;
            let nY = ball.current.y + ball.current.vy;

            walls.forEach(([wx, wy, ww, wh]) => {
                if (nX + BALL_R > wx && nX - BALL_R < wx + ww && nY + BALL_R > wy && nY - BALL_R < wy + wh) {
                    ball.current.vx *= -0.4;
                    ball.current.vy *= -0.4;
                    nX = ball.current.x;
                    nY = ball.current.y;
                }
            });

            if (nX < BALL_R || nX > GRID_SIZE - BALL_R) ball.current.vx *= -0.5;
            if (nY < BALL_R || nY > GRID_SIZE - BALL_R) ball.current.vy *= -0.5;

            ball.current.x = Math.max(BALL_R, Math.min(GRID_SIZE - BALL_R, nX));
            ball.current.y = Math.max(BALL_R, Math.min(GRID_SIZE - BALL_R, nY));

            holes.forEach(h => {
                if (Math.hypot(ball.current.x - h.x, ball.current.y - h.y) < HOLE_R + 2) {
                    setGameState('LOST');
                }
            });

            if (!hasKey && Math.hypot(ball.current.x - keyPos.x, ball.current.y - keyPos.y) < 15) {
                setHasKey(true);
            }

            if (hasKey && Math.hypot(ball.current.x - goalPos.x, ball.current.y - goalPos.y) < 15) {
                setGameState('WON');
            }

            // --- Drawing ---
            ctx.clearRect(0, 0, GRID_SIZE, GRID_SIZE);

            // 1. Draw Grid Lines (Visible Blueprint Style)
            ctx.strokeStyle = '#2d3748'; // Lighter gray-blue
            ctx.lineWidth = 1;
            for (let i = 0; i <= GRID_SIZE; i += 30) {
                ctx.beginPath();
                ctx.moveTo(i, 0); ctx.lineTo(i, GRID_SIZE);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(0, i); ctx.lineTo(GRID_SIZE, i);
                ctx.stroke();
            }

            // 2. Draw Holes
            holes.forEach(h => {
                ctx.beginPath();
                ctx.arc(h.x, h.y, HOLE_R, 0, Math.PI * 2);
                ctx.fillStyle = '#000000';
                ctx.fill();
                ctx.strokeStyle = '#ef4444';
                ctx.lineWidth = 2;
                ctx.stroke();
            });

            // 3. Draw Key
            if (!hasKey) {
                ctx.beginPath();
                ctx.arc(keyPos.x, keyPos.y, 8, 0, Math.PI * 2);
                ctx.fillStyle = '#facc15'; // Yellow Key
                ctx.fill();
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#facc15';
            }

            // 4. Draw Walls
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#3b82f6'; // Bright Blue Walls
            walls.forEach(([wx, wy, ww, wh]) => {
                ctx.fillRect(wx, wy, ww, wh);
            });

            // 5. Draw Goal
            ctx.beginPath();
            ctx.arc(goalPos.x, goalPos.y, 15, 0, Math.PI * 2);
            ctx.lineWidth = 4;
            ctx.strokeStyle = hasKey ? '#34d399' : '#1e293b';
            ctx.stroke();

            // 6. Draw Ball
            ctx.beginPath();
            ctx.arc(ball.current.x, ball.current.y, BALL_R, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ffffff';
            ctx.fill();
            ctx.shadowBlur = 0;

            animationId = requestAnimationFrame(update);
        };

        update();
        return () => cancelAnimationFrame(animationId);
    }, [gameState, hasKey]);

    return (
        <div className="flex flex-col items-center w-full max-w-[300px] select-none touch-none">
            <div className="w-full flex justify-between mb-2 px-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    {hasKey ? "🔓 GATE OPEN" : "🔒 FIND KEY"}
                </span>
            </div>

            <div className="relative bg-slate-950 border-2 border-slate-700 rounded-xl shadow-2xl overflow-hidden">
                <canvas ref={canvasRef} width={GRID_SIZE} height={GRID_SIZE} />

                {gameState !== 'PLAYING' && (
                    <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-4">
                        <h2 className={`font-black text-2xl mb-4 ${gameState === 'LOST' ? 'text-red-500' : 'text-blue-400'}`}>
                            {gameState === 'START' ? 'MAZE MASTER' : gameState === 'LOST' ? 'CRASHED' : 'VICTORY'}
                        </h2>
                        <button onClick={resetGame} className="bg-blue-600 text-white font-bold px-10 py-3 rounded-2xl active:scale-95 transition-all">
                            {gameState === 'START' ? 'PLAY' : 'RETRY'}
                        </button>
                    </div>
                )}
            </div>

            {/* Control Pad Area */}
            <div
                className="mt-6 w-full h-28 bg-slate-900/80 rounded-3xl border-2 border-slate-800 flex items-center justify-center relative shadow-inner"
                onPointerMove={handleControl}
                onPointerUp={() => tilt.current = { x: 0, y: 0 }}
            >
                <div className="text-[8px] text-slate-600 font-bold uppercase absolute top-2 tracking-[0.3em]">Precision Tilt</div>
                <div className="w-12 h-12 rounded-full border border-slate-700 absolute" />
                <div
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 shadow-lg shadow-blue-500/50 transition-transform duration-75"
                    style={{ transform: `translate(${tilt.current.x * 18}px, ${tilt.current.y * 18}px)` }}
                />
            </div>
        </div>
    );
}