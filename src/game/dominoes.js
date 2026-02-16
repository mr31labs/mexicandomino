
export const createDeck = () => {
    const deck = [];
    for (let i = 0; i <= 6; i++) {
        for (let j = i; j <= 6; j++) {
            deck.push({ left: i, right: j, id: `${i}-${j}` });
        }
    }
    return deck;
};

export const shuffleDeck = (deck) => {
    const newDeck = [...deck];
    for (let i = newDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
    }
    return newDeck;
};

export const dealTiles = (deck, numPlayers = 4) => {
    const hands = Array(numPlayers).fill().map(() => []);
    const remainingDeck = [...deck];

    // In 4-player Mexican dominoes, all 28 tiles are dealt (7 each).
    // No boneyard (pozo) for 4 players.
    const tilesPerPlayer = 7;

    for (let i = 0; i < numPlayers; i++) {
        for (let j = 0; j < tilesPerPlayer; j++) {
            if (remainingDeck.length > 0) {
                hands[i].push(remainingDeck.pop());
            }
        }
    }
    return { hands, boneyard: remainingDeck }; // boneyard should be empty in 4p
};

export const getStartingPlayer = (hands) => {
    // Find 6-6
    for (let i = 0; i < hands.length; i++) {
        if (hands[i].some(t => t.left === 6 && t.right === 6)) {
            return { index: i, tile: hands[i].find(t => t.left === 6 && t.right === 6) };
        }
    }
    // If no 6-6 (rare in 4p dealing all tiles? Impossible if all dealt), check 5-5 etc.
    // In standard 4p deal-all, someone HAS to have 6-6.
    return { index: 0, tile: null }; // Fallback
};

export const canPlay = (tile, boardEnds) => {
    if (!boardEnds) return true; // First move
    const { left, right } = boardEnds;
    return tile.left === left || tile.right === left || tile.left === right || tile.right === right;
};

export const getValidMoves = (hand, boardEnds) => {
    if (!boardEnds) return hand.map(t => ({ tile: t, side: 'start' }));

    const moves = [];
    hand.forEach(tile => {
        if (tile.left === boardEnds.left) moves.push({ tile, side: 'left', flipped: true }); // Play [right|left] -> [left|...] needs [x|left]. Tile is [left|right]. Flipped [right|left] matches? No.
        // Wait. Board End Left is the exposed value.
        // If Board is 3...6. Left end 3.
        // Tile 3-0. Matches 3.
        // We want to place it so non-matching side is new end.
        // If we connect 3 to 3. New end is 0.
        // Tile 3-0. Connect 3.
        // Layout: [0|3]-[3|...]

        // Logic:
        // If tile.left == end, play node. New end = tile.right. (Requires flip? No, [left|right] matches [left]... wait. Standard is end matches end.
        // [0|3] connects to [3|...] -> [0|3][3|...]
        // So if tile.left matches, we play with tile.left touching end.

        if (tile.left === boardEnds.left) moves.push({ tile, side: 'left', flipped: true }); // [right|left] - [left|...]
        else if (tile.right === boardEnds.left) moves.push({ tile, side: 'left', flipped: false }); // [left|right] - [left|...]

        if (tile.left === boardEnds.right) moves.push({ tile, side: 'right', flipped: false }); // [...|right] - [left|right]
        else if (tile.right === boardEnds.right) moves.push({ tile, side: 'right', flipped: true }); // [...|right] - [right|left]
    });
    return moves;
};

export const calculateScore = (hands) => {
    const scores = hands.map(hand => hand.reduce((sum, tile) => sum + tile.left + tile.right, 0));
    return scores;
};
