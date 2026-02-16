import React from 'react';

const GameInfo = ({ currentPlayer, scores, turn, winner, isBlocked, onNewGame }) => {
    return (
        <div className="game-info" style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            color: 'white',
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: '10px',
            borderRadius: '8px',
            fontFamily: 'sans-serif'
        }}>
            <h2>Mexican Dominoes</h2>
            <div className="scores">
                <div>Team 1 (You & P3): {scores.team1}</div>
                <div>Team 2 (Bots): {scores.team2}</div>
            </div>
            <div className="status">
                {winner !== null ? (
                    <h3 style={{ color: '#ffd700' }}>
                        {winner === 0 ? 'Team 1 Wins!' : 'Team 2 Wins!'}
                        {isBlocked ? ' (Blocked Game)' : ''}
                    </h3>
                ) : (
                    <h3>Current Turn: Player {turn + 1} {turn === 0 ? '(You)' : ''}</h3>
                )}
            </div>
            {winner !== null && (
                <button onClick={onNewGame} style={{ marginTop: '10px' }}>
                    New Hand
                </button>
            )}
        </div>
    );
};

export default GameInfo;
