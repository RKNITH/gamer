import React, { useState, useEffect } from 'react';
import {
    FaGhost,
    FaLeaf,
    FaBolt,
    FaMoon,
    FaStar,
    FaHeart,
    FaFire,
    FaGamepad
} from 'react-icons/fa';

// Array of icon components to use for the cards
const ICON_COMPONENTS = [
    FaGhost, FaLeaf, FaBolt, FaMoon,
    FaStar, FaHeart, FaFire, FaGamepad
];

export default function MemoryMatch() {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [solved, setSolved] = useState([]);
    const [moves, setMoves] = useState(0);

    const initializeGame = () => {
        // Create 8 pairs of icons
        const deck = [...ICON_COMPONENTS, ...ICON_COMPONENTS]
            .map((Icon, index) => ({
                id: index,
                IconComponent: Icon,
                name: Icon.name // Use the component name to check for matches
            }))
            .sort(() => Math.random() - 0.5);

        setCards(deck);
        setSolved([]);
        setFlipped([]);
        setMoves(0);
    };

    useEffect(() => {
        initializeGame();
    }, []);

    const handleFlip = (index) => {
        if (flipped.length === 2 || flipped.includes(index) || solved.includes(index)) return;

        const newFlipped = [...flipped, index];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(prev => prev + 1);
            const [first, second] = newFlipped;

            if (cards[first].name === cards[second].name) {
                setSolved(prev => [...prev, first, second]);
                setFlipped([]);
            } else {
                setTimeout(() => setFlipped([]), 800);
            }
        }
    };

    const isWon = solved.length === cards.length && cards.length > 0;

    return (
        <div className="flex flex-col items-center w-full max-w-sm">
            <div className="flex justify-between w-full mb-6 px-4">
                <div className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                    Moves: <span className="text-white">{moves}</span>
                </div>
                <div className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                    Progress: <span className="text-white">{solved.length / 2}/8</span>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-2 w-full aspect-square">
                {cards.map((card, index) => {
                    const isFlipped = flipped.includes(index) || solved.includes(index);
                    const isMatched = solved.includes(index);
                    const Icon = card.IconComponent;

                    return (
                        <div
                            key={index}
                            onClick={() => handleFlip(index)}
                            className="relative h-full w-full cursor-pointer perspective-1000"
                        >
                            <div className={`
                relative w-full h-full transition-transform duration-500 transform-style-3d
                ${isFlipped ? 'rotate-y-180' : ''}
              `}>
                                {/* Back of Card */}
                                <div className="absolute inset-0 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-blue-500/20 text-xl backface-hidden shadow-lg">
                                    ?
                                </div>

                                {/* Front of Card */}
                                <div className={`
                  absolute inset-0 rounded-xl flex items-center justify-center text-2xl rotate-y-180 backface-hidden
                  ${isMatched ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-blue-600 text-white shadow-xl shadow-blue-900/40'}
                `}>
                                    <Icon />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 w-full px-2">
                {isWon ? (
                    <div className="text-center">
                        <h3 className="text-green-400 font-black text-xl mb-4">🏆 Perfect Match!</h3>
                        <button onClick={initializeGame} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-transform active:scale-95">
                            Play Again
                        </button>
                    </div>
                ) : (
                    <button onClick={initializeGame} className="w-full bg-slate-800 text-slate-400 font-bold py-3 rounded-2xl border border-slate-700 active:scale-95">
                        Reset Game
                    </button>
                )}
            </div>

            {/* Tailwind helper styles for the flip animation */}
            <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
        </div>
    );
}