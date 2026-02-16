import React from 'react';
import Tile from './Tile';

const PlayerHand = ({ hand, validMoves, onTileClick, isCurrentTurn }) => {
    // validMoves is array of { tile, side, flipped }?
    // Or just list of valid tiles?
    // We need to know which tiles are playable to highlight them.

    const playableTileIds = new Set(validMoves.map(m => m.tile.id));

    return (
        <div className="hand-container" style={{
            display: 'flex',
            gap: '10px',
            padding: '20px',
            backgroundColor: 'rgba(0,0,0,0.5)',
            borderRadius: '8px',
            marginTop: 'auto', // Push to bottom
            justifyContent: 'center',
            alignItems: 'flex-end',
            minHeight: '100px'
        }}>
            {hand.map((tile) => {
                const isPlayable = isCurrentTurn && playableTileIds.has(tile.id);

                return (
                    <div key={tile.id} className={isPlayable ? 'playable-tile-wrapper' : ''}>
                        <Tile
                            left={tile.left}
                            right={tile.right}
                            orientation="vertical"
                            disabled={!isPlayable}
                            highlight={isPlayable}
                            onClick={() => onTileClick(tile)}
                        />
                    </div>
                );
            })}
        </div>
    );
};

export default PlayerHand;
