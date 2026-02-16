import React, { useState, useEffect, useCallback } from 'react';
import './index.css';
import Tile from './components/Tile';
import Board from './components/Board';
import PlayerHand from './components/PlayerHand';
import GameInfo from './components/GameInfo';
import { createDeck, shuffleDeck, dealTiles, getStartingPlayer, getValidMoves, calculateScore } from './game/dominoes';

function App() {
  const [gameMode, setGameMode] = useState(null); // 'single', 'hotseat-2', 'hotseat-4'
  const [gameStarted, setGameStarted] = useState(false);
  const [players, setPlayers] = useState([]);
  const [playedTiles, setPlayedTiles] = useState([]);
  const [boardEnds, setBoardEnds] = useState(null);
  const [turn, setTurn] = useState(0);
  const [passCount, setPassCount] = useState(0);
  const [winner, setWinner] = useState(null);
  const [isBlocked, setIsBlocked] = useState(false);
  const [scores, setScores] = useState({ team1: 0, team2: 0 });

  const getHumanPlayers = useCallback(() => {
    if (gameMode === 'single') return [0];
    if (gameMode === 'hotseat-2') return [0, 1];
    if (gameMode === 'hotseat-4') return [0, 1, 2, 3];
    return [0];
  }, [gameMode]);

  const startGame = useCallback(() => {
    if (!gameMode) return;

    const newDeck = shuffleDeck(createDeck());
    const { hands } = dealTiles(newDeck, 4);

    // First hand 6-6 rule
    const isFirstHand = scores.team1 === 0 && scores.team2 === 0;

    let starterIndex = 0;
    const starter = getStartingPlayer(hands);
    starterIndex = starter.index;

    const initialPlayers = hands.map((hand, index) => ({ id: index, hand }));

    setPlayers(initialPlayers);
    setPlayedTiles([]);
    setBoardEnds(null);
    setWinner(null);
    setIsBlocked(false);
    setPassCount(0);
    setGameStarted(true);
    setTurn(starterIndex);
  }, [scores, gameMode]);

  const handleGameEnd = (winningTeam, blocked) => {
    setIsBlocked(blocked);
    setWinner(winningTeam);

    const handScores = calculateScore(players.map(p => p.hand));
    const team1Pips = handScores[0] + handScores[2];
    const team2Pips = handScores[1] + handScores[3];

    const newScores = { ...scores };
    if (winningTeam === 0) {
      newScores.team1 += team2Pips;
    } else {
      newScores.team2 += team1Pips;
    }
    setScores(newScores);
  };

  const playTile = (playerIndex, tile, side, flipped) => {
    const newPlayed = [...playedTiles];
    let newEnds = { ...boardEnds };

    if (playedTiles.length === 0) {
      newPlayed.push({ ...tile, side: 'start', flipped: false, isDouble: tile.left === tile.right });
      newEnds = { left: tile.left, right: tile.right };
    } else {
      if (side === 'left') {
        newPlayed.unshift({ ...tile, side, flipped, isDouble: tile.left === tile.right });
        newEnds.left = flipped ? tile.right : tile.left;
      } else {
        newPlayed.push({ ...tile, side, flipped, isDouble: tile.left === tile.right });
        newEnds.right = flipped ? tile.left : tile.right;
      }
    }

    setPlayedTiles(newPlayed);
    setBoardEnds(newEnds);
    setPassCount(0);

    const newPlayers = [...players];
    newPlayers[playerIndex].hand = newPlayers[playerIndex].hand.filter(t => t.id !== tile.id);
    setPlayers(newPlayers);

    if (newPlayers[playerIndex].hand.length === 0) {
      const winningTeam = (playerIndex === 0 || playerIndex === 2) ? 0 : 1;
      handleGameEnd(winningTeam, false);
      return;
    }

    setTurn((turn + 1) % 4);
  };

  const passTurn = () => {
    const nextPassCount = passCount + 1;
    setPassCount(nextPassCount);

    if (nextPassCount >= 4) {
      const handScores = calculateScore(players.map(p => p.hand));
      const team1Pips = handScores[0] + handScores[2];
      const team2Pips = handScores[1] + handScores[3];

      let winningTeam = null;
      if (team1Pips < team2Pips) winningTeam = 0;
      else if (team2Pips < team1Pips) winningTeam = 1;
      else winningTeam = 0;

      handleGameEnd(winningTeam, true);
    } else {
      setTurn((turn + 1) % 4);
    }
  };

  // Turn Logic
  useEffect(() => {
    if (!gameStarted || winner !== null) return;

    // Check if current player is Human
    const humanPlayers = getHumanPlayers();
    const isHuman = humanPlayers.includes(turn);
    const currentPlayer = players[turn];

    let validMoves = getValidMoves(currentPlayer.hand, boardEnds);

    // First hand 6-6 rule
    if (playedTiles.length === 0 && scores.team1 === 0 && scores.team2 === 0) {
      validMoves = validMoves.filter(m => m.tile.left === 6 && m.tile.right === 6);
    }

    if (validMoves.length === 0) {
      // If human has no moves, we want them to click "Pass".
      // If AI, auto pass.
      if (!isHuman) {
        const timer = setTimeout(() => passTurn(), 1000);
        return () => clearTimeout(timer);
      } else {
        return;
      }
    }

    if (!isHuman) {
      const timer = setTimeout(() => {
        let move = validMoves.find(m => m.tile.left === m.tile.right) || validMoves[0];
        playTile(turn, move.tile, move.side, move.flipped);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [turn, gameStarted, winner, players, boardEnds, passCount, playedTiles, scores, gameMode, getHumanPlayers]);

  const handleHumanPlay = (tile) => {
    const humanPlayers = getHumanPlayers();
    if (!humanPlayers.includes(turn)) return;

    let validMoves = getValidMoves(players[turn].hand, boardEnds);

    if (playedTiles.length === 0 && scores.team1 === 0 && scores.team2 === 0) {
      validMoves = validMoves.filter(m => m.tile.left === 6 && m.tile.right === 6);
      if (tile.left !== 6 || tile.right !== 6) return;
    }

    const movesForTile = validMoves.filter(m => m.tile.id === tile.id);

    if (movesForTile.length === 0) return;

    const move = movesForTile[0];
    playTile(turn, move.tile, move.side, move.flipped);
  };

  // Render Setup Screen
  if (!gameMode) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center', background: 'rgba(0,0,0,0.8)' }}>
        <h1 style={{ color: 'white', textShadow: '2px 2px 4px black', fontSize: '3em', marginBottom: '40px' }}>Mexican Dominoes</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          <button style={{ fontSize: '1.2em', width: '300px' }} onClick={() => { setGameMode('single'); }}>
            Single Player (vs 3 Bots)
          </button>
          <button style={{ fontSize: '1.2em', width: '300px' }} onClick={() => { setGameMode('hotseat-2'); }}>
            2 Players (PvP / Hotseat)
          </button>
          <button style={{ fontSize: '1.2em', width: '300px' }} onClick={() => { setGameMode('hotseat-4'); }}>
            4 Players (Hotseat)
          </button>
        </div>
      </div>
    );
  }

  // Start game if config ready but not started
  if (!gameStarted) {
    startGame();
    return <div className="loading">Starting game...</div>;
  }

  const humanPlayers = getHumanPlayers();
  const isHumanTurn = humanPlayers.includes(turn);

  // Show hand of current player if human. 
  // If Hotseat (more than 1 human), changing turns might show hand abruptly.
  // Ideally interstitial "Next Player" screen.
  // For MVP, just switch.
  const handToShow = isHumanTurn ? players[turn].hand : players[0].hand;

  // Valid moves for current hand
  const currentValidMoves = getValidMoves(handToShow, boardEnds);
  const displayedValidMoves = (playedTiles.length === 0 && scores.team1 === 0 && scores.team2 === 0)
    ? currentValidMoves.filter(m => m.tile.left === 6 && m.tile.right === 6)
    : currentValidMoves;

  return (
    <div className="app-container">
      <GameInfo
        currentPlayer={players[turn]}
        scores={scores}
        turn={turn}
        winner={winner}
        isBlocked={isBlocked}
        onNewGame={() => { setGameStarted(false); setGameMode(null); }} // Return to setup? Or new hand?
      />
      {/* onNewGame above resets to setup. If we want "Next Hand", strictly call startGame? 
          GameInfo "New Hand" buttons usually implies next hand of SAME game. 
          But my GameInfo button says "New Hand". 
          If I reset gameMode, it goes to setup.
          I should probably split logic: "Next Hand" vs "Quit to Menu".
          GameInfo button calls `onNewGame`.
          If I want Start Next Hand keeping scores, I should call `startGame` but NOT reset scores/gameMode.
          But `startGame` dependencies include `scores`.
          My `startGame` func resets `playedTiles`, `gameStarted=true`, `turn=starter`. 
          It DOES NOT reset `scores`.
          So calling `startGame` is correct for Next Hand.
          But `GameInfo` calls `onNewGame`.
          I'll update GameInfo logic or prop.
      */}

      <div className="game-area">
        <div className="opponents-info">
          <div className="opponent p2">Player 2 (Partner): {players[2].hand.length}</div>
          <div className="opponent p1">Player 1 (Right): {players[1].hand.length}</div>
          <div className="opponent p3">Player 3 (Left): {players[3].hand.length}</div>
        </div>

        <Board playedTiles={playedTiles} />

        <div className="player-controls">
          <div style={{ color: '#aaa', marginBottom: '5px', fontWeight: 'bold', textShadow: '1px 1px 2px black' }}>
            {isHumanTurn ? `Player ${turn} ('s) Turn` : `Player ${turn} (AI) Thinking...`}
          </div>

          {isHumanTurn && displayedValidMoves.length === 0 && (
            <div className="pass-container">
              <p style={{ color: 'white', fontWeight: 'bold' }}>No valid moves!</p>
              <button onClick={passTurn} className="pass-btn">
                Pass Turn
              </button>
            </div>
          )}

          <PlayerHand
            hand={handToShow}
            validMoves={isHumanTurn ? displayedValidMoves : []}
            onTileClick={handleHumanPlay}
            isCurrentTurn={isHumanTurn}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
