# Mexican Dominoes

![Game Screenshot](public/screenshot.svg)

A modern, responsive web application for playing Mexican-style Dominoes. Built with React and Vite, featuring a sleek dark aesthetic, intelligent AI opponents, and classic game rules.

## Features

- **Classic Rules**: Implements standard Mexican Dominoes rules, including the 6-6 start and "Mexican Train" style blocking mechanics.
- **Smart AI**: Challenge a computer opponent that calculates moves based on board state and probability.
- **Premium Design**: Enjoy a polished visual experience with:
  - Realistic black tiles with white pips
  - Rich wooden background texture
  - Smooth animations and transitions
  - Responsive layout for various screen sizes
- **Game Modes**:
  - Single Player vs CPU
  - Hotseat Multiplayer (Play with friends on the same device)

## How to Play

1.  **Objective**: Be the first player to empty your hand of domino tiles.
2.  **Starting**: The game begins with the highest double (usually 6-6) placed in the center.
3.  **Turns**:
    - Players take turns matching one of their tiles to the open ends of the domino chains.
    - If you cannot make a move, you must draw from the boneyard.
    - If the boneyard is empty and you cannot move, you pass.
4.  **Winning**: The round ends when a player plays their last tile. If the game is blocked (no moves possible), the player with the lowest total pip count wins.

## Installation

To run this project locally, you'll need [Node.js](https://nodejs.org/) installed.

1.  Clone the repository:
    ```bash
    git clone git@github.com:mr31labs/mexicandomino.git
    cd mexicandomino
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## Running the Game

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` to start playing!

## Technologies Used

- **Frontend**: React, Vite
- **Styling**: Vanilla CSS (Custom properties, Flexbox/Grid)
- **Logic**: Custom JavaScript game engine with Minimax-inspired AI

## License

This project is licensed under the MIT License - see the LICENSE file for details.
