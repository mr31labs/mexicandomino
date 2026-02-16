import React from 'react';

const Pip = () => (
    <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        backgroundColor: 'white',
        boxShadow: '0 0 2px rgba(0,0,0,0.5)'
    }} />
);

const Face = ({ value }) => {
    // Positioning pips based on value 0-6
    const pips = [];
    const positions = {
        0: [],
        1: [4], // Center
        2: [0, 8], // Top-left, Bottom-right
        3: [0, 4, 8],
        4: [0, 2, 6, 8],
        5: [0, 2, 4, 6, 8],
        6: [0, 2, 3, 5, 6, 8] // Top-L, Top-R, Mid-L, Mid-R, Bot-L, Bot-R (Actually 3 rows of 2 usually?)
        // Standard 6 is 2 columns of 3.
    };

    // Grid 3x3 indexes:
    // 0 1 2
    // 3 4 5
    // 6 7 8

    // Correction for 6: 0, 2, 3, 5, 6, 8 is:
    // * . *
    // * . *
    // * . *

    const grid = Array(9).fill(null);
    (positions[value] || []).forEach(pos => {
        grid[pos] = <Pip key={pos} />;
    });

    return (
        <div style={{
            width: '40px',
            height: '40px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(3, 1fr)',
            placeItems: 'center',
            padding: '4px',
            boxSizing: 'border-box'
        }}>
            {grid}
        </div>
    );
};

const Tile = ({ left, right, orientation = 'vertical', onClick, disabled, className = '', highlight }) => {
    const isVertical = orientation === 'vertical';

    return (
        <div
            onClick={!disabled ? onClick : undefined}
            className={`tile ${className}`}
            style={{
                display: 'flex',
                flexDirection: isVertical ? 'column' : 'row',
                width: isVertical ? '44px' : '88px',
                height: isVertical ? '88px' : '44px',
                backgroundColor: 'black',
                border: highlight ? '2px solid gold' : '1px solid #333',
                borderRadius: '4px',
                boxShadow: '2px 2px 5px rgba(0,0,0,0.5)',
                cursor: disabled ? 'default' : 'pointer',
                opacity: disabled ? 0.6 : 1,
                position: 'relative'
            }}
        >
            <Face value={left} />
            <div style={{
                width: isVertical ? '90%' : '1px',
                height: isVertical ? '1px' : '90%',
                backgroundColor: '#444', // divider
                margin: 'auto'
            }} />
            <Face value={right} />
            {/* Metal spinner mostly decorative */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '6px',
                height: '6px',
                backgroundColor: '#d4af37', // gold/brass
                borderRadius: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1
            }} />
        </div>
    );
};

export default Tile;
