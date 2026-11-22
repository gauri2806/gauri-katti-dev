import type { MemoryCard } from "../types";

const symbols = ["🚀", "🌙", "🎯", "🎨", "⚡", "🌈"];

export const generateCards = (symbols: string[]): MemoryCard[] => {
    const cards = [...symbols, ...symbols];

    const memoryCards = cards.map((card, index) => {
        return {
            id: `card-${index + 1}`,
            value: card
        };
    });

    return memoryCards;
};

export const shuffleCards = (
    cards: MemoryCard[]
): MemoryCard[] => {
    // Implement Fisher-Yates
    const shuffledCards = [...cards];
    let n = cards.length - 1;
    while (n > 0) {
        let m = Math.floor(Math.random() * (n + 1));
        [shuffledCards[m], shuffledCards[n]] = [shuffledCards[n], shuffledCards[m]];
        n--;
    }
    return shuffledCards;
};

