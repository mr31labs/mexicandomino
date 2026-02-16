import React, { useRef, useEffect } from 'react';
import Tile from './Tile';

const Board = ({ playedTiles }) => {
    const scrollRef = useRef(null);

    // Auto-scroll to center or keep view manageable?
    // For now, just a scrollable container.

    return (
        <div
            className="board-container"
            ref={scrollRef}
            style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start', // Start from center?
                // To center the board initially, maybe use margin: auto
                overflowX: 'auto',
                overflowY: 'hidden',
                width: '100%',
                minHeight: '200px',
                padding: '20px',
                backgroundColor: 'rgba(0,0,0,0.2)', // Slight dark overlay on wood
                borderRadius: '8px',
                scrollbarWidth: 'thin',
                gap: '4px' // Small gap between tiles
            }}
        >
            <div style={{ margin: 'auto', display: 'flex', alignItems: 'center', gap: '2px' }}>
                {playedTiles.map((tileData, index) => {
                    const { left, right, isDouble, flipped } = tileData;
                    // If flipped, we swap values visually in the Tile component?
                    // No, Tile takes left and right.
                    // If flipped, we pass right as left, left as right.
                    const checkLeft = flipped ? right : left;
                    const checkRight = flipped ? left : right;

                    return (
                        <Tile
                            key={`${left}-${right}-${index}`}
                            left={checkLeft}
                            right={checkRight}
                            orientation={isDouble ? 'vertical' : 'horizontal'}
                            className="played-tile"
                            disabled
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default Board;
