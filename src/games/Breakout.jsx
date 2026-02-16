import React, { useEffect, useRef, useState } from 'react';

export default function Breakout() {
    const canvasRef = useRef(null);
    const [score, setScore] = useState(0);
    const [gameState, setGameState] = useState('START'); // START, PLAYING, WON, GAMEOVER

    // Game Constants
    const PADDLE_HEIGHT = 12;
    const PADDLE_WIDTH = 80;
    const BALL_RADIUS = 8;
    const BRICK_ROWS = 4;
    const BRICK_COLS = 6;
    const BRICK_HEIGHT = 20;
    const BRICK_PADDING = 8;
    const BRICK_OFFSET_TOP = 40;
    const BRICK_OFFSET_LEFT = 15;

    // Refs for values that change constantly to avoid re-renders
    const paddleX = useRef(150);
    const ball = useRef({ x: 150, y: 300, dx: 3, dy: -3 });
    const bricks = useRef([]);

    const initBricks = () => {
        let b = [];
        for (let c = 0; c < BRICK_COLS; c++) {
            b[c] = [];
            for (let r = 0; r < BRICK_ROWS; r++) {
                b[c][r] = { x: 0, y: 0, status: 1 };
            }
        }
        bricks.current = b;
    };

    const resetGame = () => {
        initBricks();
        ball.current = { x: 150, y: 300, dx: 3, dy: -3 };
        paddleX.current = (320 - PADDLE_WIDTH) / 2;
        setScore(0);
        setGameState('PLAYING');
    };

    // Touch/Mouse Movement
    const handleMove = (e) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const relativeX = clientX - rect.left;

        if (relativeX > 0 && relativeX < canvas.width) {
            paddleX.current = relativeX - PADDLE_WIDTH / 2;
        }
    };

    useEffect(() => {
        if (gameState !== 'PLAYING') return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw Bricks
            let activeBricks = 0;
            for (let c = 0; c < BRICK_COLS; c++) {
                for (let r = 0; r < BRICK_ROWS; r++) {
                    if (bricks.current[c][r].status === 1) {
                        activeBricks++;
                        const brickX = c * (canvas.width / BRICK_COLS) + BRICK_PADDING / 2;
                        const brickY = r * (BRICK_HEIGHT + BRICK_PADDING) + BRICK_OFFSET_TOP;
                        bricks.current[c][r].x = brickX;
                        bricks.current[c][r].y = brickY;

                        ctx.beginPath();
                        ctx.roundRect(brickX, brickY, (canvas.width / BRICK_COLS) - BRICK_PADDING, BRICK_HEIGHT, 4);
                        ctx.fillStyle = r % 2 === 0 ? "#3b82f6" : "#60a5fa";
                        ctx.fill();
                        ctx.closePath();
                    }
                }
            }

            if (activeBricks === 0) setGameState('WON');

            // Draw Ball
            ctx.beginPath();
            ctx.arc(ball.current.x, ball.current.y, BALL_RADIUS, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
            ctx.closePath();

            // Draw Paddle
            ctx.beginPath();
            ctx.roundRect(paddleX.current, canvas.height - PADDLE_HEIGHT - 10, PADDLE_WIDTH, PADDLE_HEIGHT, 6);
            ctx.fillStyle = "#10b981";
            ctx.fill();
            ctx.closePath();

            // Wall Collision
            if (ball.current.x + ball.current.dx > canvas.width - BALL_RADIUS || ball.current.x + ball.current.dx < BALL_RADIUS) {
                ball.current.dx = -ball.current.dx;
            }
            if (ball.current.y + ball.current.dy < BALL_RADIUS) {
                ball.current.dy = -ball.current.dy;
            } else if (ball.current.y + ball.current.dy > canvas.height - BALL_RADIUS - 10) {
                // Paddle Collision
                if (ball.current.x > paddleX.current && ball.current.x < paddleX.current + PADDLE_WIDTH) {
                    ball.current.dy = -ball.current.dy;
                    // Add spin based on where it hits paddle
                    let deltaX = ball.current.x - (paddleX.current + PADDLE_WIDTH / 2);
                    ball.current.dx = deltaX * 0.15;
                } else {
                    setGameState('GAMEOVER');
                }
            }

            // Brick Collision
            for (let c = 0; c < BRICK_COLS; c++) {
                for (let r = 0; r < BRICK_ROWS; r++) {
                    let b = bricks.current[c][r];
                    if (b.status === 1) {
                        if (ball.current.x > b.x && ball.current.x < b.x + (canvas.width / BRICK_COLS) && ball.current.y > b.y && ball.current.y < b.y + BRICK_HEIGHT) {
                            ball.current.dy = -ball.current.dy;
                            b.status = 0;
                            setScore(s => s + 10);
                        }
                    }
                }
            }

            ball.current.x += ball.current.dx;
            ball.current.y += ball.current.dy;
            animationFrameId = requestAnimationFrame(draw);
        };

        draw();
        return () => cancelAnimationFrame(animationFrameId);
    }, [gameState]);

    return (
        <div className="flex flex-col items-center w-full touch-none">
            <div className="flex justify-between w-full mb-4 px-2">
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Score: <span className="text-white text-lg font-mono">{score}</span></span>
                <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Breakout</span>
            </div>

            <div className="relative overflow-hidden rounded-2xl border-4 border-slate-800 bg-slate-900 shadow-2xl">
                <canvas
                    ref={canvasRef}
                    width={320}
                    height={400}
                    onMouseMove={handleMove}
                    onTouchMove={handleMove}
                    className="cursor-none"
                />

                {gameState !== 'PLAYING' && (
                    <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
                        {gameState === 'START' && <h2 className="text-white text-2xl font-black mb-6">READY TO SMASH?</h2>}
                        {gameState === 'WON' && <h2 className="text-green-400 text-2xl font-black mb-6">LEVEL CLEARED!</h2>}
                        {gameState === 'GAMEOVER' && <h2 className="text-red-500 text-2xl font-black mb-6">GAME OVER</h2>}

                        <button
                            onClick={resetGame}
                            className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black shadow-lg active:scale-95 transition-transform"
                        >
                            {gameState === 'START' ? 'START GAME' : 'PLAY AGAIN'}
                        </button>
                        <p className="mt-4 text-slate-500 text-xs uppercase tracking-tighter">Slide finger to move paddle</p>
                    </div>
                )}
            </div>
        </div>
    );
}