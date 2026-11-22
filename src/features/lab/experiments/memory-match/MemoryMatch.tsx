
import { useEffect, useRef, useState } from "react";
import type { MemoryCard } from "./types";
import { generateCards, shuffleCards } from "./utils/cardUtils";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Confetti from "../decision-wheel/Confetti";

type Difficulty = "easy" | "medium" | "hard";

const SYMBOLS: Record<Difficulty, string[]> = {
    easy: ["🍎", "🚀", "🎧", "🌙", "⚡", "🎨"],
    medium: ["🍎", "🚀", "🎧", "🌙", "⚡", "🎨", "🪐", "💎"],
    hard: ["🍎", "🚀", "🎧", "🌙", "⚡", "🎨", "🪐", "💎", "🌊", "🔥"],
};

type BestScore = {
    moves: number;
    time: number;
};

type BestScores = Record<Difficulty, BestScore | null>;

const INITIAL_BEST_SCORES: BestScores = {
    easy: null,
    medium: null,
    hard: null,
};

const BEST_SCORES_KEY = "memory-match-best-scores";

const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
        remainingSeconds
    ).padStart(2, "0")}`;
};

const MemoryMatch = () => {
    const [difficulty, setDifficulty] = useState<Difficulty>("easy");

    const [cards, setCards] = useState<MemoryCard[]>(() =>
        shuffleCards(generateCards(SYMBOLS.easy))
    );

    const [flippedCards, setFlippedCards] = useState<string[]>([]);
    const [matchedCards, setMatchedCards] = useState<string[]>([]);
    const [moves, setMoves] = useState(0);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isChecking, setIsChecking] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [mismatchedCards, setMismatchedCards] = useState<string[]>([]);
    const [isPaused, setIsPaused] = useState(false);
    const [showRestartConfirm, setShowRestartConfirm] = useState(false);

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const completedGameRef = useRef(false);

    const isGameComplete =
        cards.length > 0 && matchedCards.length === cards.length;

    const gameStatus = isGameComplete
        ? "Completed"
        : isPaused
            ? "Paused"
            : hasStarted
                ? "Playing"
                : "Ready";

    const [bestScores, setBestScores] = useState<BestScores>(() => {
        try {
            const savedScores = localStorage.getItem(BEST_SCORES_KEY);

            return savedScores
                ? { ...INITIAL_BEST_SCORES, ...JSON.parse(savedScores) }
                : INITIAL_BEST_SCORES;
        } catch {
            return INITIAL_BEST_SCORES;
        }
    });

    const [isNewBest, setIsNewBest] = useState(false);

    // Save best score
    useEffect(() => {
        if (!isGameComplete || completedGameRef.current) return;

        completedGameRef.current = true;

        const currentBest = bestScores[difficulty];

        const isBetterScore =
            !currentBest ||
            moves < currentBest.moves ||
            (moves === currentBest.moves && elapsedTime < currentBest.time);

        setIsNewBest(isBetterScore);

        if (!isBetterScore) return;

        const updatedScores = {
            ...bestScores,
            [difficulty]: {
                moves,
                time: elapsedTime,
            },
        };

        setBestScores(updatedScores);

        try {
            localStorage.setItem(
                BEST_SCORES_KEY,
                JSON.stringify(updatedScores)
            );
        } catch {
            // Storage may be unavailable.
        }
    }, [isGameComplete, difficulty, moves, elapsedTime, bestScores]);

    // Timer
    useEffect(() => {
        if (!hasStarted || isGameComplete || isPaused) return;

        const interval = setInterval(() => {
            setElapsedTime((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [hasStarted, isGameComplete, isPaused]);

    // Clear pending timeout on unmount
    useEffect(() => {
        return () => {
            if (timeoutRef.current !== null) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    // Card click handler
    const handleCardClick = (cardId: string) => {
        if (
            isPaused ||
            isGameComplete ||
            flippedCards.includes(cardId) ||
            matchedCards.includes(cardId) ||
            isChecking ||
            flippedCards.length >= 2
        ) {
            return;
        }

        setHasStarted(true);

        const nextFlippedCards = [...flippedCards, cardId];
        setFlippedCards(nextFlippedCards);

        if (nextFlippedCards.length === 2) {
            setMoves((prev) => prev + 1);

            const selectedCards = cards.filter((card) =>
                nextFlippedCards.includes(card.id)
            );

            if (selectedCards[0].value === selectedCards[1].value) {
                setMatchedCards((prev) => [
                    ...prev,
                    selectedCards[0].id,
                    selectedCards[1].id,
                ]);

                setFlippedCards([]);
            } else {
                setMismatchedCards(nextFlippedCards);
                setIsChecking(true);

                timeoutRef.current = setTimeout(() => {
                    setFlippedCards([]);
                    setMismatchedCards([]);
                    setIsChecking(false);
                    timeoutRef.current = null;
                }, 800);
            }
        }
    };

    // Restart game
    const startGame = (level: Difficulty = difficulty) => {
        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        setDifficulty(level);
        setCards(shuffleCards(generateCards(SYMBOLS[level])));
        setFlippedCards([]);
        setMatchedCards([]);
        setMoves(0);
        setElapsedTime(0);
        setIsChecking(false);
        setHasStarted(false);
        setMismatchedCards([]);
        setIsNewBest(false);
        setIsPaused(false);

        completedGameRef.current = false;
    };

    const totalPairs = cards.length / 2;
    const matchedPairs = matchedCards.length / 2;
    const progress = (matchedCards.length / cards.length) * 100;

    const currentBestScore = bestScores[difficulty];

    return (
        <main className="min-h-screen bg-[#07111d] px-4 py-10 text-slate-100 sm:px-8">
            <div className="mx-auto max-w-5xl">
                <Link
                    to="/lab"
                    className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                >
                    <ArrowLeft size={14} />
                    Back to Lab
                </Link>

                {/* Header */}
                <header className="mb-10 text-center">

                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Memory <span className="text-[#35d6d0]">Match.</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-400">
                        Test your memory. Find matching pairs. Beat your best score.
                    </p>
                </header>

                {/* Game panel */}
                <section className="rounded-2xl border border-[#1c3042] bg-[#0b1624] p-4 shadow-2xl shadow-black/20 sm:p-8">

                    {/* Difficulty and controls */}
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                                Difficulty
                            </p>

                            <div className="mt-3 flex gap-2">
                                {(["easy", "medium", "hard"] as Difficulty[]).map(
                                    (level) => (
                                        <button
                                            key={level}
                                            onClick={() => startGame(level)}
                                            className={`rounded-lg border px-4 py-2 text-xs font-medium capitalize transition-all ${difficulty === level
                                                ? "border-[#35d6d0]/60 bg-[#35d6d0]/10 text-[#35d6d0]"
                                                : "border-[#24384a] text-slate-400 hover:border-[#35d6d0]/40 hover:text-white"
                                                }`}
                                        >
                                            {level}
                                        </button>
                                    )
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {hasStarted && !isGameComplete && (
                                <button
                                    onClick={() => setIsPaused((prev) => !prev)}
                                    disabled={isChecking}
                                    className="rounded-lg border border-[#6ea8fe]/40 px-4 py-2 text-sm text-[#6ea8fe] transition-all hover:bg-[#6ea8fe]/10 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    {isPaused ? "▶ Resume" : "Ⅱ Pause"}
                                </button>
                            )}

                            <button
                                onClick={() => {
                                    if (!hasStarted || isGameComplete) {
                                        startGame();
                                        return;
                                    }

                                    setShowRestartConfirm(true);
                                }}
                                className="rounded-lg border border-[#35d6d0]/40 px-4 py-2 text-sm text-[#35d6d0] transition-all hover:bg-[#35d6d0]/10"
                            >
                                ↻ Restart
                            </button>
                        </div>
                    </div>

                    {/* Game status */}
                    <div className="mb-5 flex items-center justify-between rounded-xl border border-[#24384a] bg-[#0b1624] px-4 py-3">
                        <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                            Game status
                        </span>

                        <span
                            className={`rounded-full px-3 py-1 font-mono text-xs ${gameStatus === "Completed"
                                ? "bg-[#35d6d0]/10 text-[#35d6d0]"
                                : gameStatus === "Playing"
                                    ? "bg-blue-400/10 text-blue-300"
                                    : gameStatus === "Paused"
                                        ? "bg-amber-400/10 text-amber-300"
                                        : "bg-slate-700/40 text-slate-300"
                                }`}
                        >
                            {gameStatus}
                        </span>
                    </div>

                    {/* Stats */}
                    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {[
                            { label: "Moves", value: moves, detail: "Current game" },
                            { label: "Time", value: formatTime(elapsedTime), detail: "Elapsed time" },
                            { label: "Matches", value: `${matchedPairs}/${totalPairs}`, detail: "Pairs found" },
                            {
                                label: "Best Score",
                                value: currentBestScore ? `${currentBestScore.moves} moves` : "--",
                                detail: currentBestScore ? formatTime(currentBestScore.time) : "No record yet",
                            },
                        ].map((stat) => (
                            <div
                                key={stat.label}
                                className="rounded-xl border border-[#1c3042] bg-[#07111d] px-3 py-4 text-center"
                            >
                                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                                    {stat.label}
                                </p>
                                <p className="mt-2 text-xl font-semibold text-[#35d6d0]">
                                    {stat.value}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    {stat.detail}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Progress */}
                    <div className="mb-8">
                        <div className="mb-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            <span>Completion</span>
                            <span>{Math.round(progress)}%</span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-[#1c3042]">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-[#35d6d0] to-[#6ea8fe] transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    {/* Board and overlays share the same positioning container */}
                    <div className="relative">

                        {/* Card grid */}
                        <div
                            className={`mx-auto grid gap-3 sm:gap-4 ${difficulty === "easy"
                                ? "max-w-xl grid-cols-4"
                                : difficulty === "medium"
                                    ? "max-w-2xl grid-cols-4"
                                    : "max-w-3xl grid-cols-5"
                                }`}
                        >
                            {cards.map((card) => {
                                const isFlipped = flippedCards.includes(card.id);
                                const isMatched = matchedCards.includes(card.id);
                                const isVisible = isFlipped || isMatched;
                                const isMismatched = mismatchedCards.includes(card.id);

                                return (
                                    <button
                                        key={card.id}
                                        onClick={() => handleCardClick(card.id)}
                                        disabled={isMatched || isChecking || isPaused || isGameComplete}
                                        aria-label={
                                            isVisible
                                                ? `Card showing ${card.value}`
                                                : "Hidden card"
                                        }
                                        aria-pressed={isVisible}
                                        className={`memory-card group aspect-square w-full rounded-xl ${isMatched ? "opacity-70" : ""
                                            } ${isPaused ? "cursor-not-allowed" : ""}`}
                                    >
                                        <div
                                            className={`memory-card-inner ${isVisible ? "is-flipped" : ""
                                                } ${isMatched ? "is-matched" : ""} ${isMismatched ? "is-mismatched" : ""
                                                }`}
                                        >
                                            <div className="memory-card-face memory-card-front border border-[#24384a] bg-[#101f30] text-3xl text-[#35d6d0] transition-colors group-hover:border-[#35d6d0]/60 sm:text-4xl">
                                                ✳
                                            </div>

                                            <div
                                                className={`memory-card-face memory-card-back border text-3xl sm:text-4xl ${isMatched
                                                    ? "border-[#35d6d0]/50 bg-[#35d6d0]/10 text-[#35d6d0]"
                                                    : "border-[#6ea8fe]/60 bg-[#142b40] text-white"
                                                    }`}
                                            >
                                                {card.value}
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Paused overlay */}
                        {isPaused && (
                            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-[#07111d]/85 p-4 backdrop-blur-sm">
                                <div className="w-full max-w-sm rounded-2xl border border-[#6ea8fe]/40 bg-[#0b1624] p-6 text-center shadow-2xl">
                                    <p className="text-2xl font-bold text-[#6ea8fe]">
                                        Game Paused
                                    </p>
                                    <p className="mt-2 text-sm text-slate-400">
                                        Take your time. Your progress is safe.
                                    </p>
                                    <button
                                        onClick={() => setIsPaused(false)}
                                        className="mt-5 rounded-lg bg-[#6ea8fe] px-6 py-3 text-sm font-semibold text-[#07111d] transition hover:bg-blue-300"
                                    >
                                        Resume Game
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Game complete overlay */}
                        {isGameComplete && (
                            <div className="absolute inset-0 z-20 flex items-center justify-center rounded-xl bg-[#07111d]/85 p-4 backdrop-blur-sm">
                                <div className="win-panel w-full max-w-md rounded-2xl border border-[#35d6d0]/40 bg-[#0b1624] p-6 text-center shadow-2xl shadow-black/40 sm:p-8">

                                    {isNewBest && (
                                        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#35d6d0]/40 bg-[#35d6d0]/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#35d6d0]">
                                            ✨ New Personal Best!
                                        </p>
                                    )}

                                    <div className="mb-4 text-5xl">
                                        🏆
                                    </div>

                                    <p className="font-mono text-xs uppercase tracking-widest text-[#35d6d0]">
                                        Experiment completed
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold">
                                        Excellent memory!
                                    </h2>

                                    <p className="mt-3 text-sm leading-6 text-slate-400">
                                        You found all {totalPairs} pairs in {moves} moves and{" "}
                                        {formatTime(elapsedTime)}.
                                    </p>

                                    <button
                                        onClick={() => startGame()}
                                        className="mt-6 w-full rounded-lg bg-[#35d6d0] px-6 py-3 text-sm font-semibold text-[#07111d] transition hover:bg-[#6ee7e0]"
                                    >
                                        Play again
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* Footer */}
                <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-widest text-slate-600">
                    <span>Built for the curious mind</span>
                    <span>React · TypeScript · State Management</span>
                </footer>
            </div>

            {showRestartConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-sm rounded-2xl border border-[#24384a] bg-[#0b1624] p-6 text-center shadow-2xl">
                        <div className="mb-4 text-4xl">🔄</div>

                        <h3 className="text-xl font-semibold text-white">
                            Restart this game?
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Your current progress will be lost. Are you sure you want to restart?
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                onClick={() => setShowRestartConfirm(false)}
                                className="flex-1 rounded-lg border border-[#24384a] px-4 py-2 text-sm text-slate-300 transition hover:bg-[#162638]"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => {
                                    setShowRestartConfirm(false);
                                    startGame();
                                }}
                                className="flex-1 rounded-lg bg-[#35d6d0] px-4 py-2 text-sm font-semibold text-[#07111d] transition hover:bg-[#6ee7e2]"
                            >
                                Restart game
                            </button>
                        </div>
                    </div>
                </div>
            )}


            {isGameComplete && <Confetti />}
        </main>
    );
};

export default MemoryMatch;
