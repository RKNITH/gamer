import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FaChevronUp, FaChevronDown, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const GRID_SIZE = 15;
const INITIAL_SNAKE = [{ x: 8, y: 8 }, { x: 8, y: 9 }, { x: 8, y: 10 }];
const INITIAL_DIR = { x: 0, y: -1 };

export default function Snake() {
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [dir, setDir] = useState(INITIAL_DIR);
    const [food, setFood] = useState({ x: 5, y: 5 });
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [highScore, setHighScore] = useState(localStorage.getItem('snakeHS') || 0);

    const dirRef = useRef(INITIAL_DIR);

    const getRandomFood = useCallback(() => {
        return {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
        };
    }, []);

    const resetGame = () => {
        setSnake(INITIAL_SNAKE);
        setDir(INITIAL_DIR);
        dirRef.current = INITIAL_DIR;
        setFood(getRandomFood());
        setScore(0);
        setGameOver(false);
    };

    const moveSnake = useCallback(() => {
        if (gameOver) return;

        setSnake((prevSnake) => {
            // 1. Calculate new head position
            let newHeadX = prevSnake[0].x + dirRef.current.x;
            let newHeadY = prevSnake[0].y + dirRef.current.y;

            // 2. WALL LOGIC: Wrap around instead of Game Over
            if (newHeadX < 0) newHeadX = GRID_SIZE - 1;
            if (newHeadX >= GRID_SIZE) newHeadX = 0;
            if (newHeadY < 0) newHeadY = GRID_SIZE - 1;
            if (newHeadY >= GRID_SIZE) newHeadY = 0;

            const newHead = { x: newHeadX, y: newHeadY };

            // 3. BODY COLLISION: This is now the ONLY way to lose
            if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
                setGameOver(true);
                return prevSnake;
            }

            const newSnake = [newHead, ...prevSnake];

            // 4. Food Collision
            if (newHead.x === food.x && newHead.y === food.y) {
                setScore((s) => {
                    const newScore = s + 10;
                    if (newScore > highScore) {
                        setHighScore(newScore);
                        localStorage.setItem('snakeHS', newScore);
                    }
                    return newScore;
                });
                setFood(getRandomFood());
            } else {
                newSnake.pop();
            }

            return newSnake;
        });
    }, [food, gameOver, highScore, getRandomFood]);

    useEffect(() => {
        const gameLoop = setInterval(moveSnake, 130); // Slightly faster speed for more fun
        return () => clearInterval(gameLoop);
    }, [moveSnake]);

    const changeDirection = (newDir) => {
        if (newDir.x === -dirRef.current.x && newDir.y === -dirRef.current.y) return;
        dirRef.current = newDir;
        setDir(newDir);
    };

    return (
        <div className="flex flex-col items-center w-full max-w-sm select-none">
            <div className="flex justify-between w-full mb-4 px-2">
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                    Score: <span className="text-white text-lg ml-1 font-mono">{score}</span>
                </div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest text-right">
                    Best: <span className="text-slate-300 ml-1 font-mono">{highScore}</span>
                </div>
            </div>

            <div
                className="relative bg-slate-900 border-4 border-slate-800 rounded-xl overflow-hidden shadow-2xl"
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                    width: '100%',
                    aspectRatio: '1/1'
                }}
            >
                {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
                    const x = i % GRID_SIZE;
                    const y = Math.floor(i / GRID_SIZE);
                    const isSnakeHead = snake[0].x === x && snake[0].y === y;
                    const isSnakeBody = snake.slice(1).some(s => s.x === x && s.y === y);
                    const isFood = food.x === x && food.y === y;

                    return (
                        <div key={i} className="relative flex items-center justify-center border-[0.5px] border-white/5">
                            {isSnakeHead && <div className="w-full h-full bg-green-400 rounded-sm z-10 shadow-[0_0_15px_#4ade80]" />}
                            {isSnakeBody && <div className="w-[80%] h-[80%] bg-green-600/80 rounded-sm" />}
                            {isFood && <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_12px_#ef4444]" />}
                        </div>
                    );
                })}

                {gameOver && (
                    <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                        <h2 className="text-red-500 text-3xl font-black mb-1">CRASHED!</h2>
                        <p className="text-slate-400 text-sm mb-6 uppercase tracking-widest">You hit your own tail</p>
                        <button
                            onClick={resetGame}
                            className="bg-white text-black px-10 py-3 rounded-2xl font-black shadow-lg active:scale-95 transition-transform"
                        >
                            REPLAY
                        </button>
                    </div>
                )}
            </div>

            {/* D-PAD Controls */}
            <div className="mt-8 grid grid-cols-3 gap-3 p-4 bg-slate-900/50 rounded-[2rem]">
                <div />
                <button onClick={() => changeDirection({ x: 0, y: -1 })} className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-white active:bg-green-500 transition-colors shadow-xl">
                    <FaChevronUp size={22} />
                </button>
                <div />

                <button onClick={() => changeDirection({ x: -1, y: 0 })} className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-white active:bg-green-500 transition-colors shadow-xl">
                    <FaChevronLeft size={22} />
                </button>
                <button onClick={() => changeDirection({ x: 0, y: 1 })} className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-white active:bg-green-500 transition-colors shadow-xl">
                    <FaChevronDown size={22} />
                </button>
                <button onClick={() => changeDirection({ x: 1, y: 0 })} className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-white active:bg-green-500 transition-colors shadow-xl">
                    <FaChevronRight size={22} />
                </button>
            </div>
        </div>
    );
}